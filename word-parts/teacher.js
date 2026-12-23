const teacher='preview629';
const shared={stage:'practice',role:'practice',scope:'lesson',minutes:5,objectives:[],instructions:''};
const text={...shared,id:'reading',type:'text',title:'Reading',items:[],content:'We attend classes on Monday.'};
const content='Jest pan profesor____.\nWe attend____ the class.';
const gaps={...shared,id:'typed',type:'gaps',choiceMode:'typed',title:'Word parts',joinPrevious:true,content,
 editorFormatting:{content:{plain:content,html:content.replace('profesor','<strong>profesor</strong>').replace('attend','<em>attend</em>')}},
 items:['em','ed'].map(expected=>({prompt:expected,expected,gapSize:'short'}))};
const body={schemaVersion:1,title:'Word parts',cefr:'B2',age:'Adults',duration:60,framework:'PPP',vocabulary:'',grammar:'',outcomes:'',objectives:[],stages:[{id:'practice',name:'Practice',purpose:'',minutes:0,notes:'',reflection:false,homework:false}],blocks:[text,gaps]};
const row={id:'word-parts',teacher_id:teacher,body,section_id:null,revision:1,updated_at:'2026-12-23'};
const client={
 auth:{getUser:async()=>({data:{user:{id:teacher}},error:null})},
 from(name){return {select(){return this},eq(){return this},order(){return this},range(){return this},async maybeSingle(){return {data:name==='teaching_lesson_plans'?row:null,error:null}},then(resolve){resolve({data:name==='teaching_lesson_plans'?[{...row,...body,id:row.id}]:[],error:null})}}},
 rpc:async()=>({data:[],error:null})
};
const exampleUrl=location.href;
const preferences=['profiprofit-language','mec:language'].map(key=>[key,localStorage.getItem(key)]);
localStorage.setItem('profiprofit-language','en');
const restoreUrl=new MutationObserver(()=>{
 if(!document.querySelector('.mb-typed-gap-text'))return;
 restoreUrl.disconnect();
 history.replaceState(null,'',exampleUrl);
});
restoreUrl.observe(document.getElementById('classroom-materials-root'),{childList:true,subtree:true});
history.replaceState({tab:'materials'},'','/materials?lesson=word-parts&exercise=reading&preview=1');
try{
 window.mountProfiProfitMaterials(document.getElementById('classroom-materials-root'),teacher,client);
}finally{
 for(const [key,value] of preferences){
  if(value===null)localStorage.removeItem(key);
  else localStorage.setItem(key,value);
 }
}
