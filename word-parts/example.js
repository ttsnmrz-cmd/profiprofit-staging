const params=new URLSearchParams(location.search);
const homework=params.has('homework');
const theme=document.documentElement.dataset;
theme.theme=params.get('theme')==='dark'?'dark':'light';
document.querySelector('#theme').onclick=()=>{theme.theme=theme.theme==='light'?'dark':'light'};
document.querySelector(homework?'#assignment':'#lesson').setAttribute('aria-current','page');
const content='On jest profesor____, a ona to student____.\nTo jest po____ka książka.\nZrobił____, idą____, rę____ka, ____ódź.\nOna ____ w Warszawie.';
const block={
 id:'polish',type:'gaps',choiceMode:'typed',stage:'practice',role:'practice',scope:'lesson',title:'Polski',minutes:5,objectives:[],
 instructions:'Впишите пропущенные части слов и целое слово.',content,
 editorFormatting:{content:{plain:content,html:content.replace('profesor','<strong>profesor</strong>').replace('ka książka','<em>ka</em> książka')}},
 items:['em','ka','ls','em','cy','kawicz','Ł','mieszka'].map(expected=>({expected,prompt:expected,gapSize:'short'}))
};
const plan={schemaVersion:1,title:'Польские окончания',stages:[{id:'practice',name:'Polski',homework:false}],blocks:[block]};
const host=document.querySelector('#exercise');
if(homework){
 host.className='pp-homework-review';
 const key='pp-staging-word-parts:homework:v1';
 window.mountProfiProfitHomework(host,plan,{},{
  id:'example',answers:JSON.parse(sessionStorage.getItem(key)||'{}'),readOnly:false,
  onChange:answers=>sessionStorage.setItem(key,JSON.stringify(answers))
 });
}else{
 host.id='student-live-material';
 window.mountProfiProfitStudentLesson(host,plan,{});
}
