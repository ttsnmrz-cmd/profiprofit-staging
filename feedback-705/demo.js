
const homeworkText=(en,ru)=>document.documentElement.lang==='ru'?ru:en;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const students=[{id:'student',name:'Алексей'}],lessons=[{id:1,student_id:'student',date:'2026-12-01',time:'12:00',status:'conducted'},{id:2,student_id:'student',date:'2026-12-02',time:'12:00',status:'conducted'}];
const studentStats=()=>({ls:lessons}),historyDateLabel=v=>v,historyMaterialTitle=v=>String(v||'');
const lessonTitle=l=>l.group_id?'Алексей group':'Алексей',lessonPriceTotal=()=>20,money=v=>String(v),getTeacherTimezone=()=> 'UTC',lessonDateTimeInTimezone=l=>l,dateAtLocalNoon=d=>new Date(d+'T12:00:00'),statusLabels={conducted:'Conducted'},statusClass={conducted:'green'},studentsForLesson=l=>l.group_id?students:[];
function renderSharedLessonNotes(richNotes,value){
   richNotes.classList.add('pp-shared-notes');
   const html=String(value?.html||'');
   if(!html){richNotes.textContent=value?.plain||homeworkText('No teacher notes yet.','Заметок преподавателя пока нет.');return;}
   // Parse in an inert template; recreate only the same safe text-formatting
   // subset used by the classroom. Never attach stored nodes or arbitrary attributes.
   const template=document.createElement('template');template.innerHTML=html;
   const allowed=new Set(['B','STRONG','U','I','EM','UL','OL','LI','P','DIV','BR','SPAN','S','STRIKE','H1','H2','H3','TABLE','THEAD','TBODY','TR','TH','TD','BLOCKQUOTE','CODE','PRE','SUP','SUB','HR','A','FONT']);
   const blocked=new Set(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','SVG','MATH','IMG','VIDEO','AUDIO','FORM','INPUT','BUTTON','TEXTAREA','SELECT','LINK','META','TEMPLATE']);
   const color=/^(#[0-9a-f]{3,8}|rgba?\([\d.,%\s]+\))$/i;
   function copy(node,parent,insideSpoiler=false){
     if(node.nodeType===3){parent.append(document.createTextNode(node.textContent));return;}
     if(node.nodeType!==1||blocked.has(node.tagName)||!(node instanceof HTMLElement))return;
     if(node.dataset.mecImage){parent.append(document.createTextNode(node.dataset.alt||''));return;}
     if(node.dataset.answerField){parent.append(document.createTextNode('□'));return;}
     const target=allowed.has(node.tagName)?document.createElement(node.tagName==='FONT'?'span':node.tagName.toLowerCase()):parent;
     const spoiler=node.tagName==='SPAN'&&node.dataset.spoiler==='true'&&!insideSpoiler;
     if(target!==parent){
       if(node.tagName==='UL'||node.tagName==='OL'){
         target.style.setProperty('list-style-type',node.tagName==='UL'?'disc':'decimal','important');
         target.style.setProperty('padding-inline-start','1.5em','important');
       }
       if(node.tagName==='LI'){
         target.style.setProperty('display','list-item','important');
         target.style.setProperty('list-style-type','inherit','important');
       }
       for(const property of ['color','background-color','text-align']){
         const val=property==='color'&&node.tagName==='FONT'?node.getAttribute('color')||'':node.style.getPropertyValue(property);
         if(property==='text-align'?/^(left|center|right|justify)$/.test(val):color.test(val))target.style.setProperty(property,val);
       }
       if(node.tagName==='TABLE'){
         target.dataset.tableBorders=node.dataset.tableBorders==='hidden'?'hidden':'visible';
         const width=Number(node.dataset.tableWidth);
         const outer=Number(node.dataset.tableOuterWidth);
         target.style.width=(Number.isFinite(outer)&&outer>=15&&outer<=100?Math.round(outer):Number.isFinite(width)&&width>=15&&width<=85?Math.round(width):50)+'%';
         const widths=(node.dataset.columnWidths||'').split(',').map(Number),cols=node.rows?.[0]?.cells.length||0;
         if(cols>1&&widths.length===cols&&widths.every(v=>Number.isFinite(v)&&v>0)&&Math.abs(widths.reduce((x,y)=>x+y,0)-100)<0.2)target.dataset.columnWidths=widths.join(',');
       }
       if(['TD','TH'].includes(node.tagName)){
         const widths=(parent.closest?.('table')?.dataset.columnWidths||'').split(',').map(Number);
         const width=widths[node.cellIndex];if(Number.isFinite(width)&&width>0&&width<=100)target.style.width=width+'%';
       }
       if(node.tagName==='DIV'&&['information','attention','tip','remember','mistake','example'].includes(node.dataset.callout))target.dataset.callout=node.dataset.callout;
       if(node.tagName==='A'&&!insideSpoiler){
         const href=node.getAttribute('href')||'';
         if(/^(https?:\/\/|mailto:)/i.test(href)){target.setAttribute('href',href);target.setAttribute('rel','noopener noreferrer');target.setAttribute('target','_blank');}
       }
       if(spoiler){
         target.className='pp-notes-spoiler';target.dataset.spoiler='true';
         target.setAttribute('role','button');target.tabIndex=0;
         const update=open=>{target.setAttribute('aria-pressed',String(open));target.setAttribute('aria-label',homeworkText(open?'Hide spoiler':'Reveal spoiler',open?'Скрыть спойлер':'Показать спойлер'));};
         const toggle=()=>update(target.getAttribute('aria-pressed')!=='true');
         update(false);target.addEventListener('click',toggle);
         target.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();toggle();}});
       }
       parent.append(target);
     }
     for(const child of node.childNodes)copy(child,target,insideSpoiler||spoiler);
   }
   const fragment=document.createDocumentFragment();
   for(const child of template.content.childNodes)copy(child,fragment);
   richNotes.replaceChildren(fragment);
 }

let returnedToCalendar=0;
function switchTab(tab){if(tab==='calendar')returnedToCalendar++;}
async function loadData(){}
function renderDashboard(){}function renderWeek(){}function renderDay(){}function renderStudents(){}
let nativeSelectedStudentId='student',saved=null,eligible=true,notesFailure=false,saveFailure=false,notesPlain='queue [kjuː]',copied='',richWrites=0,writes=0,summary=null;
window.getLanguage=()=>document.documentElement.lang;
function openEditLesson(){}
let contextReads=0,contextData={title:'At the Airport — Finding Your Way',cefr:'A2',objectives:[{id:'o1',text:'Ask for directions'}],blocks:[{title:'Airport vocabulary'},{scope:'reserve',title:'Review'}],id:'uuid',contact:'teacher@example.org',url:'https://example.org'};
const supabaseClient={
 auth:{getUser:async()=>({data:{user:{id:'teacher'}}})},
 rpc:async(name,p)=>name==='get_lesson_feedback_context'?(contextReads++,{data:contextData}):name==='get_lesson_feedback_eligible_ids'?{data:eligible?p.p_lesson_ids.filter(x=>x==='1'):[]}:{data:'At the Airport — Finding Your Way'},
 from(table){
  const q={select(columns){if(table==='lessons'&&columns.split(',').includes('student'))throw Error('Unknown lessons.student column');return q},eq(){return q},async single(){return {data:table==='live_sessions'?{calendar_lesson_id:1,status:'completed'}:table==='lessons'?lessons[0]:null}},in(){return Promise.resolve({data:saved?[{lesson_id:1}]:[]})},
   async maybeSingle(){if(table==='calendar_live_notes'){return notesFailure?{error:{message:'Offline'}}:{data:JSON.parse(localStorage.getItem('pp-demo-705:notes'))};}return {data:saved}},
   async upsert(values){writes++;if(table!=='lesson_feedback')throw Error('unexpected write');if(saveFailure)return {error:{message:'Offline'}};saved={...values};return {error:null}}
  };return q;
 }
};

const labels={"feedback.context.student": "Ученик", "feedback.context.group": "Группа", "feedback.context.date": "Дата занятия", "feedback.context.topic": "Тема занятия", "feedback.context.save": "Сохранить", "feedback.context.about": "Зачем нужен отзыв", "feedback.context.help": "Зафиксируйте, что прошли и к чему стоит вернуться. В предпросмотре сначала идут результат занятия, заметки и ваш комментарий, затем сохранённый урок в JSON, включая резерв и домашнее задание. Скопируйте всё одним текстом и вставьте в ИИ-чат для подготовки следующего урока.", "feedback.context.open": "Скопировать контекст для следующего урока", "feedback.context.preview": "Следующий урок · Предпросмотр", "feedback.context.hint": "Проверьте текст и JSON на личные данные. Правки здесь не меняют отзыв и урок.", "feedback.context.copy": "Скопировать всё", "feedback.context.back": "Вернуться к отзыву", "feedback.context.status": "Результат занятия", "feedback.context.snapshot": "Сохранённый снимок урока (JSON)", "feedback.context.missing": "Снимка урока нет. Можно скопировать только отзыв и заметки.", "feedback.context.notes": "Live Notes", "feedback.context.comment": "Комментарий преподавателя", "feedback.context.error": "Не удалось загрузить план урока. Попробуйте ещё раз.", "feedback.context.fallback": "Выделите и скопируйте текст вручную.", "feedback.context.success": "Контекст скопирован.", "feedback.context.completedAsPlanned": "Проведён по плану", "feedback.context.partiallyCompleted": "Частично выполнен", "feedback.context.changedLessonPlan": "План урока изменён", "feedback.outcomeRequired": "Выберите результат занятия.", "feedback.notesRequiredForCopy": "Заметки урока недоступны. Повторите загрузку заметок, затем копирование."};window.ppSharedMessage=k=>labels[k];
const sample=`boarding pass — посадочный талон
departure gate — выход на посадку
luggage [ˈlʌɡɪdʒ] — багаж
aisle seat — место у прохода
window seat — место у окна
Where can I check in?
Is the flight on time?
security check — досмотр
delayed — задержан
cancelled — отменён
a connecting flight — стыковочный рейс
How do I get to Terminal 2?
passport control — паспортный контроль
baggage claim — выдача багажа
arrivals — прилёт
departures — вылет
Could you show me the way?
I’m looking for the transfer desk.
Is it within walking distance?
How long does it take to get there?`;
if(!localStorage.getItem('pp-demo-705:notes'))localStorage.setItem('pp-demo-705:notes',JSON.stringify({plain:sample,html:sample.replaceAll('\n','<br>')}));
const reviewButton=document.getElementById('review');
window.showReview=()=>openLessonFeedback(1,'student',reviewButton);
reviewButton.onclick=showReview;
document.getElementById('theme').onclick=e=>{const h=document.documentElement;const dark=h.dataset.theme!=='dark';h.dataset.theme=dark?'dark':'light';e.target.textContent=dark?'Светлая тема':'Тёмная тема'};
function displayTime(v){return v.slice(0,5)}
