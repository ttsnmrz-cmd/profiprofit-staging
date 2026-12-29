const params = new URLSearchParams(location.search);
const lang = ['ru','en','pl'].includes(params.get('lang')) ? params.get('lang') : 'ru';
const account = 'onboarding-stage-v1';
const read = async (name) => {
 const asset=new URL(name,import.meta.url);
 asset.searchParams.set('v',document.querySelector('meta[name=pp-source-sha]').content.slice(0,8));
 const response=await fetch(asset);
 if(!response.ok) throw Error('Could not load staging asset '+name);
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
};
const lesson=await fetch(new URL('lesson.json',import.meta.url)).then(r=>r.json());
if(params.has('reset')){
 for(const part of ['welcome','import'])localStorage.removeItem('pp:teacher-tour:v1:'+account+':'+part);
 for(const key of ['profiprofit:onboarding:demo:'+account,'profiprofit:material-tips:'+account])localStorage.removeItem(key);
 sessionStorage.removeItem('profiprofit:classroom:location:'+account);
 sessionStorage.removeItem('profiprofit:classroom:exercise:profiprofit:builder:recovery:'+account+':266e70bd-7fde-4305-bdab-f374170b7753');
 const clean=new URL(location.href);clean.searchParams.delete('reset');history.replaceState(null,'',clean);
}
document.documentElement.lang=lang;
document.documentElement.dataset.theme=localStorage.getItem('onboarding-stage-theme')||'light';
localStorage.setItem('profiprofit-language',lang);
const note=document.querySelector('#staging-note');
const hints=document.createElement('a');hints.textContent='Показать подсказки заново';hints.style.marginInlineStart='12px';
hints.href='?lang='+lang+'&reset=1';note.append(hints);
document.querySelector('#qa-theme').onclick=()=>{
 const html=document.documentElement;
 html.dataset.theme=html.dataset.theme==='dark'?'light':'dark';
 localStorage.setItem('onboarding-stage-theme',html.dataset.theme);
};
window.closeHelp=()=>{};
window.currentUser={id:account,user_metadata:{}};
const user=window.currentUser;
const auth={getUser:async()=>({data:{user}}),getSession:async()=>({data:{session:{user}}}),updateUser:async({data})=>{Object.assign(user.user_metadata,data);return {data:{user}}}};
const meta={id:'266e70bd-7fde-4305-bdab-f374170b7753',teacher_id:account,section_id:null,revision:1,updated_at:'2026-12-29T15:00:00Z'};
const rows={teaching_lesson_plans:[{...lesson,...meta,body:lesson}],teacher_material_numbers:[{material_id:meta.id,number:1}]};
const files=new Map();
const answer=data=>({data,error:null,status:200});
const client={auth,from(table){
 let result=rows[table]||[],one=false;
 const query={select(){return query},eq(key,v){result=result.filter(x=>x[key]===v);return query},order(){return query},range(a,b){result=result.slice(a,b+1);return query},maybeSingle(){one=true;return query},
 insert(){return query},update(){return query},single(){one=true;return query},then(resolve){resolve(answer(one?result[0]||null:result))}};
 return query;
},rpc:async()=>answer([]),storage:{from:()=>({
 upload:async(path,file)=>{files.set(path,URL.createObjectURL(file));return answer({path})},
 createSignedUrl:async(path)=>answer({signedUrl:files.get(path)||''}),
 remove:async(paths)=>{for(const path of paths){if(files.has(path))URL.revokeObjectURL(files.get(path));files.delete(path)}return answer([]);}
})}};
const [css,js,legacy]=await Promise.all([read('classroom.css.gzip'),read('classroom.js.gzip'),read('onboarding.gzip')]);
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const code=document.createElement('script');code.textContent=legacy+'\n;\n'+js;document.head.append(code);
window.ppSetupMaterialTips(document.getElementById('settings-plan'),auth);
const target=document.getElementById('classroom-materials-root');
window.mountProfiProfitMaterials(target,account,client);
const section=location.pathname.split('/materials-onboarding')[0]+'/materials-onboarding/';
for(const method of ['pushState','replaceState']){
 const original=history[method].bind(history);
 history[method]=(state,title,url)=>{
  if(!url)return original(state,title);
  const next=new URL(url,location.href);
  if(!next.pathname.startsWith(section))next.pathname=section;
  if(!next.searchParams.has('lang'))next.searchParams.set('lang',lang);
  original(state,title,next);
 };
}
document.addEventListener('click',event=>{
 const button=event.target.closest('#pp-mobile-menu');
 if(button){const menu=document.querySelector('.native-layout');button.setAttribute('aria-expanded',String(menu.classList.toggle('pp-mobile-open')));}
});
