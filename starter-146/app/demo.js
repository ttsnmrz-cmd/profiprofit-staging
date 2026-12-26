const params=new URLSearchParams(location.search), keys=['lesson','vocabulary','filler','diagnostic'], k=keys.find(key=>params.has(key))||'lesson';
const [lesson,vocab,game,diagnostic]=await Promise.all(keys.map(n=>fetch('../'+n+'.json').then(r=>r.json())));
const user='demo-146',id=i=>'00000000-0000-4000-8000-00000000000'+i,base={teacher_id:user,revision:1,section_id:null,created_at:'2026-12-26T12:00:00Z',updated_at:'2026-12-26T12:00:00Z'};
const tables={teaching_lesson_plans:[{...base,...lesson.plan,id:id(1),body:lesson.plan}],teacher_material_numbers:[{material_id:id(1),number:1}],vocabulary_sets:[{...base,...vocab,id:id(2)}],filler_question_banks:[{...base,...game,id:id(3)}]};
const client={auth:{getUser:async()=>({data:{user:{id:user}}}),getSession:async()=>({data:{session:{user:{id:user}}}})},from(table){
 let rows=tables[table]||[],one=false;
 const q={select(){return q},eq(key,v){rows=rows.filter(x=>x[key]===v);return q},is(){return q},order(){return q},range(){return q},limit(){return q},in(){return q},maybeSingle(){one=true;return q},single(){one=true;return q},then(resolve){resolve({data:one?rows[0]||null:rows,error:null,status:200})}};return q
},async rpc(name,args){
 if(name==='diagnostic_catalog')return {data:{materials:[{...base,...diagnostic.test,id:id(4)}],nodes:[],editable:true}};
 if(name==='diagnostic_teacher'&&args.p_action==='get')return {data:{id:id(4),revision:1,package:diagnostic}};
 if(['history','list'].includes(args?.p_action))return {data:[]};
 return {error:{message:'Демо без сохранения'}};
}};
function theme(v){document.documentElement.dataset.theme=v;localStorage.setItem('146theme',v)}
theme(localStorage.getItem('146theme')||'light');document.querySelector('#theme').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');
localStorage.setItem('profiprofit-language','ru');
localStorage.setItem('materials.nav:'+user+':section',JSON.stringify(['lessons','vocabulary','fillers','diagnostics'][keys.indexOf(k)]));
for(const method of ['pushState','replaceState']){
 const original=history[method].bind(history);
 history[method]=(s,t,url)=>original(s,t,location.href);
}
sessionStorage.removeItem("profiprofit:classroom:location:"+user);
window.mountProfiProfitMaterials(document.querySelector('#materials-library'),user,client);
// Follow the normal UI path to the example requested in the staging link.
async function openItem(find){
 for(let tries=0;tries<120;tries++){
  const el=find();
  if(el){el.click();return}
  await new Promise(resolve=>setTimeout(resolve,50));
 }
 throw Error('Example unavailable');
}
const byText=s=>openItem(()=>[...document.querySelectorAll('#materials-library *')].find(e=>e.getClientRects().length&&e.textContent.trim()===s&&e.children.length===0));
if(k==='filler'){
 await openItem(()=>document.querySelector('[title^="Выберите игру"]'));
 await byText('Что бы ты выбрал?');
 await openItem(()=>document.querySelector('[title="Настройки"]'));
 await openItem(()=>document.querySelector('[title^="Уровень ·"]'));
 await new Promise(r=>setTimeout(r,230));await openItem(()=>document.querySelector('button[data-type="A2"]'));
}else{
 await byText(k==='lesson'?lesson.plan.title:k==='vocabulary'?vocab.name:diagnostic.test.title);
 if(k==='lesson'||k==='diagnostic')await byText('Предпросмотр');
}
