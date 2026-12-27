import { randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
async function tokenPrompt(){
  if (!stdin.isTTY) throw Error('Запустите в обычном терминале.');
  stdout.write('Токен Telegram-бота (ввод скрыт): ');
  stdin.setRawMode(true);
  stdin.resume();
  try {
    return await new Promise((resolve,reject)=>{
      let value='';
      function onData(chunk){
        for (const char of chunk.toString()){
          if (char==='\x03' || char==='\r' || char==='\n'){
            stdin.off('data',onData);
            if(char==='\x03') reject(Error('Отменено.'));
            else resolve(value.trim());
            return;
          }
          if(char==='\x7f') value=value.slice(0,-1);
          else value+=char;
        }
      }
      stdin.on('data',onData);
    });
  } finally { stdin.setRawMode(false);stdin.pause();stdout.write('\n'); }
}
async function setup(){
  const token=await tokenPrompt();
  if (!/^\d+:[\w-]+$/.test(token)) throw Error('Проверьте формат токена.');
  async function api(method) {
    try {
      const response=await fetch('https://api.telegram.org/bot'+token+'/'+method,{
        method:'POST',redirect:'error',signal:AbortSignal.timeout(12000)
      });
      const data=await response.json();
      if (response.ok && data.ok) return data.result;
    } catch {}
    throw Error('Проверьте токен, соединение и отсутствие активного webhook у этого бота.');
  }
  const bot=await api('getMe');
  const code='stanford_'+randomBytes(10).toString('hex');
  const rl=createInterface({input:stdin,output:stdout});
  try {
    await rl.question('Откройте с аккаунта @stanford_admin1 ссылку https://t.me/'+bot.username+'?start='+code+' и нажмите Start. Затем нажмите Enter здесь. ');
  } finally {rl.close();}
  const list=await api('getUpdates');
  const chat=list.map(v=>v.message).find(m=>m?.chat.type==='private' && m.from?.username?.toLowerCase()==='ST_admin111' && m.from.id===m.chat.id && m.text==='/start '+code)?.chat;
  if(!chat) throw Error('Не найдено подтверждение от @stanford_admin1. Запустите настройку заново и нажмите Start по новой ссылке.');
  console.log('Личный чат @stanford_admin1 подтверждён.');
  console.log('TELEGRAM_CHAT_ID=' + chat.id);
  console.log('Добавьте этот ID и токен в Vercel → Settings → Environment Variables.');
}
setup().catch(err=>{console.error(err.message);process.exitCode=1;});
