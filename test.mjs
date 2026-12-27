import {test} from 'node:test';
import assert from 'node:assert/strict';
import handler from './api/lead.js';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const base='https://demo.example';
const env={TELEGRAM_BOT_TOKEN:'123:mock', TELEGRAM_CHAT_ID:'1234'};
Object.assign(process.env,env);
const body={form:'contact',name:'Test',course:'math',phone:'+998000000000',comment:'',website:''};
let ipCounter=0;
const post=(data,origin=base,ip='192.0.2.'+(++ipCounter))=>handler.fetch(new Request(base+'/api/lead',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','x-vercel-forwarded-for':ip},body:JSON.stringify(data)}));
let calls=[];
let success=true;
globalThis.fetch=async (url,options)=>{
  assert.equal(url,'https://api.telegram.org/bot123:mock/sendMessage');
  const msg=JSON.parse(options.body);
  calls.push(msg);
  return Response.json(success?{ok:true,result:{message_id:42,chat:{type:'private',id:1234}}}:{ok:false});
};
test('Проверка данных и источника',async()=>{
 for(const bad of [{phone:'11'},{course:'fake'},{name:'  '},{website:'spam'},{comment:'a'.repeat(601)}])
  assert.equal((await post({...body,...bad})).status,400);
 assert.equal((await post(body,'https://other.example')).status,403);
 delete process.env.TELEGRAM_BOT_TOKEN;
 assert.equal((await post(body)).status,503);
 Object.assign(process.env,env);
 assert.equal((await handler.fetch(new Request(base+'/api/lead'))).status,405);
 assert.equal(calls.length,0);
});
test('Обе формы, шесть вариантов выбора, повторное нажатие и ошибка Telegram',async()=>{
 const elements={},forms={},toasts=[];
 function form(id,prefix,course){
   const label={},alert={},submit={querySelector:()=>label};
   elements[prefix+'-name']={value:'Test'};
   elements[prefix+'-phone']={value:'+998 (00) 000-00-00'};
   elements[course]={value:'math'};
   elements[id]=forms[id]={alert,submit,label,reset(){this.done=true},setAttribute(){},removeAttribute(){},querySelectorAll:()=>[],querySelector:q=>q.includes('submit')?submit:q.includes('alert')?alert:{value:''},addEventListener(k,f){this.send=()=>f({preventDefault(){}})}};
 }
 form('quick-contact-form','contact','contact-course');form('enroll-form','enroll','enroll-course-select');
 elements['enroll-comment-input']={value:'Sulaymonov Bobur'};
 elements['enroll-modal']={classList:{contains:()=>true}};
 const context={window:{},currentLang:'ru',location:{protocol:'https:'},setTimeout,clearTimeout,AbortController,
   showToast:s=>toasts.push(s),closeEnrollModal(){},document:{getElementById:id=>elements[id],addEventListener:(k,fn)=>fn()},
   fetch:(url,opts)=>{assert.equal(url,'/api/lead');return post(JSON.parse(opts.body))}};
 for(const file of ['translations','forms'])vm.runInNewContext(readFileSync('public/js/'+file+'.js','utf8'),context);
 for(const [i,course] of ['math','biochem','history','english','general','consult'].entries()){
  const modal=i%2===0;
  const f=forms[modal?'enroll-form':'quick-contact-form'];
  elements[modal?'enroll-course-select':'contact-course'].value=course;
  context.currentLang=['ru','uz','en'][i%3];
  await Promise.all([f.send(),f.send()]);
  assert.equal(calls.length,i+1);assert.equal(calls.at(-1).chat_id,'1234');
  assert.equal(calls.at(-1).text.includes('Sulaymonov Bobur'),modal);
  assert.ok(f.done && toasts.at(-1));
 }
 success=false;
 for(const f of Object.values(forms)){
  f.done=false;await f.send();assert.ok(!f.done && f.alert.textContent && !f.submit.disabled);
 }
 assert.equal(toasts.length,6);
});

test('Ограничение частоты и проверка получателя',async()=>{
 success=true;
 const ip='192.0.2.200';
 for(let i=0;i<5;i++) assert.equal((await post(body,base,ip)).status,200);
 assert.equal((await post(body,base,ip)).status,429);
 process.env.TELEGRAM_CHAT_ID='9999';
 assert.equal((await post(body)).status,502);
 Object.assign(process.env,env);
});
