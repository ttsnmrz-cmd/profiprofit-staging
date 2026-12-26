// Design sandbox only. Ephemeral demo state, no account, storage or remote APIs.
(()=>{
'use strict';
const $=s=>document.querySelector(s),root=document.documentElement,top=$('#top'),demo=$('#examples'),main=$('#canvas'),popup=$('#studentCard'),notice=$('#notice');
const codes=['ru','en','pl'],query=new URLSearchParams(location.search);
const visitor=location.pathname.endsWith('visit.html');
let lang=codes.includes(query.get('lang'))?query.get('lang'):'ru';
const t=k=>labels[k][codes.indexOf(lang)];
root.dataset.theme=query.get('theme')==='dark'?'dark':'light';
const glyphs={
editor:'M13 6 18 11 M20 9 10 19 4 20 5 14 15 4 Q17 2 19 4 L20 5 Q22 7 20 9',
student:'M2 9 12 4 22 9 12 14Z M6 11V16Q12 21 18 16V11 M22 9V16',
preview:'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
public:'M4 4H20Q22 4 22 6V18Q22 20 20 20H4Q2 20 2 18V6Q2 4 4 4 M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M5 16Q8 11 11 16 M14 10H18M14 14H17',
dark:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',
light:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5',
reset:'M3 4v6h6 M3 10a9 9 0 1 1 2 8',
photo:'M4 7H7L9 4H15L17 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18V9Q2 7 4 7 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
share:'M8 11 16 6 M8 13 16 18 M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
copy:'M9 8H19Q21 8 21 10V19Q21 21 19 21H10Q8 21 8 19V10Q8 8 9 8 M15 5V4Q15 3 13 3H5Q3 3 3 5V13Q3 15 5 15',
back:'M20 12H4M11 5L4 12 11 19',close:'M6 6 18 18 M6 18 18 6',
contact:'M2 10 22 3 15 21 11 13Z M11 13 22 3',
menu:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21q0-7 8-7t8 7',
down:'M6 9 12 15 18 9'
};
function icon(k){return '<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>'}
function button(key,cls='neutral',glyph='',only=false){
 return '<button type="button" class="action '+cls+(only?' square':'')+'" data-act="'+key+'" title="'+t(key)+'" aria-label="'+t(key)+'">'+(glyph?icon(glyph):'')+(only?'':t(key))+'</button>'
}
const modes=['editor','preview','student','public'];
let mode=modes.includes(location.hash.slice(1))?location.hash.slice(1):'editor';
const clone=structuredClone;
function sample(){return {name:t('exampleName'),bio:t('exampleBio'),education:t('exampleEdu'),telegram:'@anna_english_demo',photo:'',docs:sampleDocs(lang)}}
let draft=sample(),saved=clone(draft),state=query.get('state')==='draft'?'draft':query.get('state')==='hidden'?'hidden':'live',withDocs=query.get('docs')!=='0',fields,clock;
function published(){
 if(state!=='live')return {state};
 return {state,profile:{...saved,docs:withDocs?saved.docs:[]}}
}
// The separate viewer receives only the explicitly published snapshot, on demand.
const id=visitor?location.hash.slice(1):crypto.randomUUID();
const url=new URL('visit.html#'+id,location.href).href;
const bus=typeof BroadcastChannel==='function'?new BroadcastChannel('pp245-mock-'+id):null;
let guestData={state:'loading'};
if(bus)bus.onmessage=({data})=>{
 if(!visitor&&data==='read')bus.postMessage(published());
 if(visitor&&data&&typeof data==='object'&&['live','draft','hidden'].includes(data.state)){
  guestData=data;renderGuest();
 }
};
function sendChanges(){bus?.postMessage(published())}
function notify(text){
 clearTimeout(clock);
 (popup.open?popup:document.body).append(notice);
 notice.hidden=false;notice.textContent=text;
 clock=setTimeout(()=>notice.hidden=true,2800)
}
function header(){
 root.lang=lang;
 document.title='ProfiProfit · '+t(visitor?'public':mode);
 const theme=root.dataset.theme==='light'?'dark':'light';
 top.innerHTML='<div class="head"><div class="wordmark"><img src="../../ui-kit/rings.svg" alt=""><b>ProfiProfit</b></div>'+
 (!visitor?'<nav class="modes">'+modes.map(k=>'<a href="#'+k+'" data-go="'+k+'" '+(mode===k?'aria-current="page"':'')+'>'+icon(k)+t(k)+'</a>').join('')+'</nav>':'')+
 '<div class="row"><select id="lang" aria-label="'+t('language')+'"><option value="ru">Русский</option><option value="en">English</option><option value="pl">Polski</option></select>'+button(theme,'plain',theme,true)+'</div></div>';
 $('#lang').value=lang;
 $('#lang').onchange=e=>{
  read();
  const old=sample();
  lang=e.target.value;
  const next=sample();
  // Only translate untouched placeholder copy, never text typed by the reviewer.
  for(const item of [draft,saved])for(const key of ['name','bio','education']){
   if(item[key]===old[key])item[key]=next[key]
  }
  if(!visitor)sendChanges();
  if(visitor){header();renderGuest()}else render(popup.open)
 };
 if(visitor)return;
 demo.innerHTML='<div class="line"><div class="row"><span class="mock">'+t('design')+'</span><span class="sample">'+t('sample')+'</span></div><div class="row"><label class="demo-switch"><input type="checkbox" role="switch" id="toggle" '+(withDocs?'checked':'')+'>'+t('withDocs')+'</label>'+button('reset','plain','reset',true)+'</div></div>';
 $('#toggle').onchange=e=>{
   read();withDocs=e.target.checked;sendChanges();render(popup.open)
 };
}
function initials(el,p){
 el.replaceChildren();
 if(p.photo&&p.photo.startsWith('blob:')){
  const img=new Image();img.className='avatarPic';img.alt='';img.src=p.photo;el.append(img)
 }else el.textContent=p.name.trim().split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join('').toUpperCase()||'–'
}
function graphemes(text){return Array.from(new Intl.Segmenter(lang).segment(text)).length}
function read(){
 if(!fields)return;
 draft.name=$('#name').value;draft.telegram=$('#telegram').value.trim();
 draft.bio=fields.bio.html();draft.education=fields.education.html()
}
function valid(){
 read();
 const badName=!draft.name.trim()||graphemes(draft.name)>100;
 const badTg=draft.telegram&&!/^@?[a-zA-Z0-9_]{5,32}$/.test(draft.telegram);
 if(badName||!fields.bio.valid()||!fields.education.valid()||badTg){
  const node=badName?$('#name'):!fields.bio.valid()?$('#bio .rich-editor'):!fields.education.valid()?$('#education .rich-editor'):$('#telegram');
  node.focus();node.setAttribute('aria-invalid','true');notify(t(node.id==='telegram'?'invalidTg':'invalid'));return false
 }
 return true
}
function edit(){
 const live=state==='live';
 main.innerHTML='<section class="page"><h1>'+t('settings')+'</h1><div class="tabs">'+['general','notifications','plan','forStudents'].map(k=>'<span class="'+(k==='forStudents'?'current':'')+'">'+t(k)+'</span>').join('')+'</div>'+
 '<section id="edit" class="app-card sheet"><div id="publishing"><div class="line"><h2>'+t('profile')+'</h2><span class="badge '+(live?'live balance-green':state==='hidden'?'withdrawn':'')+'">'+t(state)+'</span></div><p class="hint">'+t(state+'Hint')+'</p>'+
 (live?'<div class="row addr"><input readonly class="textbox soft-input" aria-label="'+t('public')+'" id="address">'+button('copy','neutral','copy',true)+'</div><p class="hint">'+t('mockLink')+'</p>':'')+'</div>'+
 '<div class="identity"><div id="photoBlock"><div class="avatarPic"></div><div><div class="row">'+button('photo','neutral','photo')+(draft.photo?button('remove','plain'):'')+'</div><input hidden type="file" id="portrait" accept="image/jpeg,image/png,image/webp"><p class="hint">'+t('formats')+'</p></div></div>'+
 '<label class="field nameBlock">'+t('name')+'<input autocomplete="off" class="textbox soft-input" id="name"></label></div>'+
 '<div id="bio"></div><div id="education"></div><div id="certs"></div>'+
 '<div id="contact"><label class="field">'+t('telegram')+' <span>· '+t('optional')+'</span><input id="telegram" class="textbox soft-input" placeholder="@username" autocomplete="off"></label><p class="hint">'+t('tgHint')+'</p></div>'+
 '<div class="line foot">'+button('preview','plain','preview')+'<div class="row">'+(live?button('hide')+button('save','primary-btn'):button('saveDraft')+button('publish','primary-btn'))+'</div></div></section></section>';
 const tabs=$('.tabs');tabs.scrollLeft=tabs.scrollWidth;
 if(live){$('#address').value=url;$('#address').onclick=e=>e.target.select()}
 $('#name').value=draft.name;$('#telegram').value=draft.telegram;
 initials($('.avatarPic'),draft);
 $('#name').oninput=e=>{draft.name=e.target.value;initials($('.avatarPic'),draft);e.target.setAttribute('aria-invalid',!draft.name.trim()||graphemes(draft.name)>100)};
 $('#telegram').oninput=e=>e.target.removeAttribute('aria-invalid');
 fields={};
 for(const k of ['bio','education'])fields[k]=richField($('#'+k),{label:t(k),html:draft[k],max:k==='bio'?1500:1000,lang});
 const visibleDocs=withDocs?draft.docs:[];
 showDocs($('#certs'),visibleDocs,{lang,edit:true,onChange:()=>{
  if(!withDocs){draft.docs=visibleDocs;withDocs=true;$('#toggle').checked=true}
 }});
 $('#portrait').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  if(file.size>5*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))return notify(t('formats'));
  const image=new Image();image.src=URL.createObjectURL(file);
  try{await image.decode();if(mode==='editor'){read();draft.photo=image.src;render()}}catch{notify(t('formats'))}
 }
}
function card(host,p){
 if(!p){
  host.innerHTML='<div><h2>'+t(state==='hidden'?'unpublished':state==='loading'?'loading':'unavailable')+'</h2>'+(state==='hidden'?'<p class="hint">'+t('explain')+'</p>':'')+'</div>';return
 }
 host.innerHTML='<div class="person"><div class="avatarPic"></div><h2></h2></div>';
 host.querySelector('h2').textContent=p.name;
 initials(host.querySelector('.avatarPic'),p);
 function section(label){
  const block=document.createElement('section');block.className='section';
  const heading=document.createElement('h3');heading.textContent=t(label);block.append(heading);host.append(block);return block
 }
 for(const k of ['bio','education']){
  const content=safeCardText(p[k]);content.className='rich-output';
  if(content.textContent.trim())(k==='bio'?host:section(k)).append(content)
 }
 if(p.docs.length){
  const grid=document.createElement('div');section('docs').append(grid);showDocs(grid,p.docs,{lang,edit:false})
 }
 const foot=document.createElement('div');foot.className='line foot';
 if(p.telegram){
  if(p.telegram.replace(/^@/,'')==='anna_english_demo')foot.innerHTML=button('contact','plain tg','contact');
  else if(/^@?[a-zA-Z0-9_]{5,32}$/.test(p.telegram))foot.innerHTML='<a class="action plain tg" rel="noopener noreferrer" target="_blank" href="https://t.me/'+p.telegram.replace(/^@/,'')+'">'+icon('contact')+t('contact')+'</a>'
 }
 foot.insertAdjacentHTML('beforeend',button('share','primary-btn','share'));
 host.append(foot)
}
function student(open){
 main.innerHTML='<section class="page"><div class="line"><h1>'+t('cabinet')+'</h1><div class="drop">'+button('menu','neutral','menu')+'<div class="menu" hidden>'+button('about','plain','public')+'</div></div></div><div class="studentGrid"><div class="sheet app-card"><h3>'+t('next')+'</h3><b>'+t('lesson')+'</b><p>'+t('monday')+'</p></div><div class="sheet app-card"><h3>'+t('homework')+'</h3><b>Present Perfect</b><p>Travel vocabulary</p></div></div></section>';
 $('.drop>button').insertAdjacentHTML('beforeend',icon('down'));
 if(open)openStudent();else if(query.has('menu'))$('.menu').hidden=false
}
function openStudent(){
 $('.menu').hidden=true;
 popup.innerHTML='<div class="line"><h2>'+t('about')+'</h2>'+button('close','plain','close',true)+'</div><article class="visit"></article>';
 card(popup.querySelector('article'),published().profile);
 if(!popup.open)popup.showModal();
 popup.scrollTop=0
}
function renderGuest(){
 document.querySelectorAll('dialog.dc-view[open]').forEach(node=>node.close());
 state=guestData.state;
 main.innerHTML='<section class="page cardPage"><article class="sheet app-card visit"></article></section>';
 card($('.visit'),guestData.profile)
}
function render(open=false){
 fields=null;
 document.body.append(notice);notice.hidden=true;
 if(popup.open&&!open)popup.close();
 header();
 if(mode==='editor')edit();
 else if(mode==='student')student(open);
 else{
  const preview=mode==='preview';
  main.innerHTML='<section class="page cardPage">'+(preview?'<div class="line"><h2>'+t('preview')+'</h2>'+button('back','plain','back')+'</div>':'')+'<article class="sheet app-card visit"></article></section>';
  card($('.visit'),preview?{...draft,docs:withDocs?draft.docs:[]}:published().profile)
 }
}
function route(next){
 if(mode==='editor'&&next==='preview'&&!valid())return;
 read();mode=next;
 history.replaceState(null,'','#'+mode);render(mode==='student');scrollTo(0,0)
}
async function share(copy){
 if(state!=='live')return notify(t('publishedOnly'));
 try{
  if(!copy&&navigator.share&&(!navigator.canShare||navigator.canShare({url})))return await navigator.share({url})
 }catch(err){if(err.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);notify(t('copied'))}catch{prompt(t('copy'),url)}
}
document.addEventListener('click',e=>{
 const go=e.target.closest('[data-go]'),act=e.target.closest('[data-act]')?.dataset.act;
 if(go){e.preventDefault();route(go.dataset.go);return}
 if($('.menu')&&!e.target.closest('.drop'))$('.menu').hidden=true;
 if(!act)return;
 if(act==='light'||act==='dark'){root.dataset.theme=act;header();return}
 if(act==='copy'||act==='share'){share(act==='copy');return}
 if(act==='contact'){notify(t('demoContact'));return}
 if(visitor)return;
 switch(act){
 case 'menu':$('.menu').hidden=!$('.menu').hidden;break;
 case 'about':openStudent();break;
 case 'close':popup.close();break;
 case 'preview':route('preview');break;
 case 'back':route('editor');break;
 case 'photo':$('#portrait').click();break;
 case 'remove':read();draft.photo='';render();break;
 case 'reset':draft=sample();saved=clone(draft);state='draft';withDocs=true;sendChanges();routeAfterSave();break;
 case 'hide':read();state='hidden';sendChanges();routeAfterSave();break;
 case 'publish':case 'saveDraft':case 'save':
  if(!valid())return;
  saved=clone(draft);
  if(act==='publish')state='live';
  sendChanges();routeAfterSave();notify(t('saved'));break
 }
});
function routeAfterSave(){mode='editor';history.replaceState(null,'','#editor');render();scrollTo(0,0)}
popup.addEventListener('click',e=>{
 const rect=popup.getBoundingClientRect();
 if(e.target===popup&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))popup.close()
});
popup.addEventListener('close',()=>{document.body.append(notice);notice.hidden=true;popup.replaceChildren();$('.drop>button')?.focus()});
if(visitor){
 document.body.classList.add('guest');header();renderGuest();
 bus?.postMessage('read');
 setTimeout(()=>{if(guestData.state==='loading'){guestData={state:'unavailable'};renderGuest()}},1600)
}else render(mode==='student'&&!query.has('menu'));
})();
