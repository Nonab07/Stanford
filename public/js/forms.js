// Same-origin Vercel Function. No Telegram secrets in browser code.
const leadEndpoint = '/api/lead';

function connectForm(formId, prefix, courseId) {
  const form = document.getElementById(formId);
  const submit = form.querySelector('button[type="submit"]');
  const label = submit.querySelector('span');
  const status = form.querySelector('[role="alert"]');
  const field = id => document.getElementById(id);
  const strings = () => window.translations[currentLang] || window.translations.ru;
  const modal = prefix === 'enroll';
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const digits = field(prefix + '-phone').value.replace(/\D/g,'');
    const values = {
      form: prefix, name: field(prefix + '-name').value.trim(),
      phone: '+' + digits, course: field(courseId).value,
      comment: modal ? field('enroll-comment-input').value.trim() : '',
      website: form.querySelector('[name="website"]').value
    };
    if (!/\p{L}/u.test(values.name) || !/^998\d{9}$/.test(digits)) {
      status.textContent = strings().leadInvalid;
      return;
    }
    status.textContent = '';
    submit.disabled = true;
    form.setAttribute('aria-busy','true');
    const fields = form.querySelectorAll('input,select');
    fields.forEach(el=>el.disabled=true);
    label.textContent = strings().formSubmitting;
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),15000);
    try {
      if (location.protocol === 'file:') throw Error();
      const res = await fetch(leadEndpoint, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify(values), signal:controller.signal, redirect:'error', credentials:'omit'
      });
      if (res.status === 429) { status.textContent = strings().leadLimit; return; }
      if (!res.ok || (await res.json()).ok !== true) throw Error();
      form.reset();
      if (modal && field('enroll-modal').classList.contains('active')) closeEnrollModal();
      showToast(strings().formSuccessToast);
    } catch {
      status.textContent = strings().leadError;
    } finally {
      clearTimeout(timeout);
      fields.forEach(el=>el.disabled=false);
      submit.disabled = false;
      form.removeAttribute('aria-busy');
      label.textContent = strings()[modal ? 'enrollModalSubmit' : 'formSubmitBtn'];
    }
  });
}
document.addEventListener('DOMContentLoaded', () => {
  connectForm('enroll-form','enroll','enroll-course-select');
  connectForm('quick-contact-form','contact','contact-course');
});
