const courses = {
  english: 'Английский язык', math: 'Математика и SAT',
  history: 'История', biochem: 'Биология и химия',
  consult: 'Консультация', general: 'Подбор программы'
};

function clean(s, limit) {
  if (typeof s !== 'string' || s.length > limit) return null;
  return s.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/gu, ' ').replace(/\s+/gu,' ').trim();
}

function message(data) {
  if (!data || !['contact','enroll'].includes(data.form) ||
      typeof data.course !== 'string' || !Object.hasOwn(courses,data.course) ||
      typeof data.phone !== 'string' || !/^\+998[0-9]{9}$/.test(data.phone) ||
      data.website !== '') return null;
  const name = clean(data.name, 100);
  const comment = clean(data.comment, 600);
  if (!name || !/\p{L}/u.test(name) || comment === null) return null;
  return [
    '📩 STANFORD · Новая заявка',
    data.form === 'enroll' ? 'Запись на курс' : 'Быстрая заявка',
    '', 'Имя: ' + name, 'Телефон: ' + data.phone,
    'Курс: ' + courses[data.course],
    ...(comment ? ['Комментарий: ' + comment] : [])
  ].join('\n');
}

// A bounded, per-instance fallback. Configure Vercel WAF for distributed rate limiting.
const buckets = new Map();
function allow(key) {
  const now = Date.now();
  for (const [ip, entry] of buckets) if (entry.expires <= now) buckets.delete(ip);
  const entry = buckets.get(key);
  if (entry) {
    if (entry.count >= 5) return false;
    entry.count++;
  } else {
    if (buckets.size >= 4096) return false;
    buckets.set(key, {count:1, expires:now+60000});
  }
  return true;
}

export default {
  async fetch(request) {
    const env = process.env;
    const url = new URL(request.url);
    if (url.pathname !== '/api/lead') return new Response(null,{status:404});
    const allowed = url.origin;
    const reply = status => Response.json({ok:status===200},{status,headers:{
      'Cache-Control':'no-store',
      ...(status===405 ? {'Allow':'POST'} : {}),
      ...(status===429 ? {'Retry-After':'60'} : {})
    }});
    if (request.method !== 'POST') return reply(405);
    if (request.headers.get('Origin') !== allowed) return reply(403);
    if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') return reply(415);
    if (!env.TELEGRAM_BOT_TOKEN || !/^[1-9]\d{0,15}$/.test(env.TELEGRAM_CHAT_ID || '')) return reply(503);
    if (Number(request.headers.get('Content-Length')) > 8192) return reply(413);
    let text;
    try {
      const reader = request.body?.getReader();
      if (!reader) return reply(400);
      const decoder = new TextDecoder();
      let raw = '', length = 0;
      while (true) {
        const {value,done} = await reader.read();
        if (done) break;
        length += value.length;
        if (length > 8192) { await reader.cancel(); return reply(413); }
        raw += decoder.decode(value,{stream:true});
      }
      text = message(JSON.parse(raw + decoder.decode()));
    } catch { return reply(400); }
    if (!text) return reply(400);
    try {
      const key = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'local';
      if (!allow(key)) return reply(429);
      const response = await fetch('https://api.telegram.org/bot' + env.TELEGRAM_BOT_TOKEN + '/sendMessage', {
        method:'POST', redirect:'error', signal:AbortSignal.timeout(9000),
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({chat_id:env.TELEGRAM_CHAT_ID, text, protect_content:true,
          link_preview_options:{is_disabled:true}})
      });
      const data = await response.json();
      return reply(response.ok && data.ok === true && data.result?.chat?.type === 'private' &&
        String(data.result.chat.id) === env.TELEGRAM_CHAT_ID && data.result.message_id ? 200 : 502);
    } catch { return reply(502); }
  }
};
