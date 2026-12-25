const $=s=>document.querySelector(s),root=$('#catalog'),theme=$('#theme'),tabs=[...document.querySelectorAll('#tabs button')]
const storage='pp-ui-kit-v1'
let refs=new Set(),dark=false,page=0
try{const saved=JSON.parse(localStorage.getItem(storage));refs=new Set(saved?.refs);dark=!!saved?.dark}catch{}
function save(){try{localStorage.setItem(storage,JSON.stringify({refs:[...refs],dark}))}catch{$('.hero p').textContent='Хранилище недоступно. Выбор действует до обновления страницы.'}}
// Mirror the app's pseudo states in place, retaining cascade order and specificity.
function mirror(sheet){
 for(const rule of Array.from(sheet.cssRules).reverse()){
  if(rule instanceof CSSMediaRule&&rule.conditionText==='(hover: hover)'&&!matchMedia(rule.conditionText).matches){
   const hoverRules=Array.from(rule.cssRules).filter(r=>r.selectorText?.includes(':hover'))
   for(const r of hoverRules)sheet.insertRule(r.selectorText.split(':hover').join('.k-over')+'{'+r.style.cssText+'}',Array.from(sheet.cssRules).indexOf(rule)+1)
   continue
  }
  if(rule instanceof CSSMediaRule||rule.constructor.name==='CSSLayerBlockRule'){mirror(rule);continue}
  if(!rule.selectorText||!/:hover|:focus/.test(rule.selectorText))continue
  const selector=rule.selectorText.replace(/:hover\b/g,'.k-over').replace(/:focus-within\b/g,'.k-within').replace(/:focus-visible\b|:focus\b/g,'.k-focus')
  const pos=Array.from(sheet.cssRules).indexOf(rule)
  sheet.insertRule(selector+'{'+rule.style.cssText+'}',pos+1)
 }
}
for(const sheet of document.styleSheets)if(sheet.href?.includes('/ui-kit/css/'))mirror(sheet)
const buttons=[
 ['preview-mb-start-lesson','Начать занятие','Preview · шапка'],
 ['preview-mb-teacher-prompts-button','Prompts','Preview · Prompts'],
 ['builder-mb-start-lesson','Начать занятие','Builder · шапка'],
 ['builder-mb-manual-save','Сохранить','Builder · шапка'],
 ['validate','Проверить JSON','Builder · импорт'],
 ['check','Проверить ответ','Preview · упражнение'],
 ['builder-mb-builder-exit','Выйти','Builder · нижняя панель'],
 ['builder-mb-save-add-exercise','Сохранить и добавить','Builder · нижняя панель'],
 ['builder-mb-import-action','Импорт','Builder · упражнение'],
 ['preview-mb-fillers-toggle','Игры','Preview · инструменты']]
const fields=[
 ['text','Название раздела','Builder · новый раздел'],
 ['search','Поиск','Builder · перенос упражнения'],
 ['select','Выбор раздела','Builder · перенос упражнения'],
 ['audio','Ссылка на аудио','Builder · импорт'],
 ['preview-mb-teacher-hints-toggle','Подсказки','Preview · шапка'],
 ['builder-mb-join-previous','Вместе с предыдущим','Builder · упражнение']]
const extra=[['date','Дата оплаты','CRM · платежи'],['follow','За учителем','Classroom · навигация']]
const states=['Обычное','Наведение','Фокус','Отключено']
const inputs=['Пустое','Заполнено','Фокус','Отключено']
const checks=['Выключено','Включено','Фокус','Отключено']
const kind=id=>buttons.some(x=>x[0]===id)?states:/previous|hints|follow/.test(id)?checks:inputs
function sample(id,i){
 const box=document.createElement('div')
 box.className='k-cell'
 const labels=kind(id)
 if(i>=0)box.innerHTML='<span class="k-mobile">'+labels[i]+'</span>'
 let head=box
 function nest(tag,cls,inner){
  const n=document.createElement(tag);n.className='k-wrap '+cls
  if(inner)n.dataset.lessonInnerScroll='true'
  if(n.classList.contains('mb-builder'))n.dataset.builderSurface=n.classList.contains('mb-authoring')?'editor':'preview'
  head.append(n);head=n
 }
 if(id!=='date'&&id!=='follow')nest('section','ml-preview local-materials-preview ml-builder-host')
 if(samples[id]){  const [path,html]=samples[id]
  path.forEach(a=>nest(...a));head.innerHTML=html
 }else if(id==='follow'){
  nest('section','live-shell');nest('div','live-top')
  head.innerHTML='<button class="live-navigation-control" role="switch" aria-checked="'+(i===1)+'">За учителем '+(i===1?'ON':'OFF')+'</button>'
 }else if(id==='date'){
  nest('div','')
  head.innerHTML='<input type="date" class="soft-input mt-1 w-full rounded-xl px-3 py-2" value="'+(i===1?'2026-12-25':'')+'">'
 }else{
  nest('section','mb-builder mb-authoring')
  nest('dialog','mb-dialog '+(['audio','validate'].includes(id)?'pp-exchange-dialog':'mb-transfer-dialog'));head.open=true
  if(id==='validate')head.innerHTML='<button type="button" class="pp-import-validate">Проверить</button>'
  else if(id==='audio'){
   nest('div','pp-exchange-request');nest('label','pp-exchange-audio-link')
   head.innerHTML='<input type="url" placeholder="https://" value="'+(i===1?'https://example.test/a.mp3':i===3?'http://example.test/a.mp3':'')+'">'
  }else if(id==='search'){
   nest('div','pp-material-dropdown')
   head.innerHTML='<input type="search" placeholder="Поиск материалов…" value="'+(i===1?'Winter':'')+'">'
  }else{
   nest('label','mb-field')
   head.innerHTML=id==='select'?'<select><option>Выберите раздел</option><option>Practice</option><option>Warm-up</option></select>':'<input required maxlength="160" placeholder="Введите название раздела" value="'+(i===1?'Winter gifts':'')+'">'
  }
 }
 const el=head.querySelector('input,button,select')
 el.setAttribute(el.textContent.trim()||el.hasAttribute('aria-label')?'aria-description':'aria-label',[...buttons,...fields,...extra].find(x=>x[0]===id)[1]+' · '+labels[Math.max(i,0)])
 if(el.type==='checkbox')el.checked=i===1
 if(el.type==='select-one'&&i===1)el.selectedIndex=1
 if(i===3&&id==='audio'){
  el.setAttribute('aria-invalid','true');el.readOnly=true
  head.insertAdjacentHTML('beforeend','<small class="pp-exchange-link-error">Используйте прямую HTTPS-ссылку на аудио или ссылку на файл Google Диска, доступный ученикам. Временные подписанные ссылки не поддерживаются.</small>')
 }else if(i===3)el.disabled=true
 if(id==='follow')el.onclick=()=>{
  const next=el.getAttribute('aria-checked')!=='true'
  el.setAttribute('aria-checked',next)
  el.textContent='За учителем '+(next?'ON':'OFF')
 }
 if(i===1&&labels===states)el.classList.add('k-over')
 if(i===2){
  el.classList.add('k-focus','k-within')
  for(let n=el.parentElement;n!==box;n=n.parentElement)n.classList.add('k-within')
 }
 return box
}
function star([id,name,where],compact=false){
 const wrap=document.createElement('div')
 wrap.className='k-source'
 wrap.innerHTML='<div>'+(compact?where:name+'<div class="k-small">'+where+'</div>')+'</div><button class="kt k-star" data-ref="'+id+'" aria-label="Эталон · '+name+' · '+where+'"></button>'
 wrap.lastChild.onclick=()=>{
  if(refs.has(id))refs.delete(id);else refs.add(id)
  save();if(page===2)render();else refresh()
 }
 return wrap
}
function refresh(){
 tabs[2].querySelector('span').textContent=refs.size
 for(const btn of root.querySelectorAll('[data-ref]')){
  const on=refs.has(btn.dataset.ref)
  btn.textContent=on?'★':'☆';btn.setAttribute('aria-pressed',on);btn.title=on?'Убрать из эталонов':'Отметить как эталон'
 }
}
function section(title,detail=''){
 const s=document.createElement('div');s.className='k-box'
 s.innerHTML='<div class="k-title">'+title+'<span class="k-small">'+detail+'</span></div>'
 root.append(s);return s
}
function metrics(){
 const data=[]
 for(const tile of root.querySelectorAll('.k-tile')){
  const el=tile.querySelector('.k-cell button'),css=getComputedStyle(el)
  const h=Math.round(el.getBoundingClientRect().height),f=css.fontSize,shadow=css.boxShadow!=='none'
  data.push([h,f,shadow,css.fontWeight])
  tile.lastChild.textContent='Радиус '+css.borderRadius+' · '+h+' px · '+f+' · '+(shadow?'с тенью':'без тени')
  tile.lastChild.title='Насыщенность '+css.fontWeight+' · '+css.boxShadow
 }
 if(!data.length)return
 const details=['высота','размер текста','тень','насыщенность'].filter((_,j)=>new Set(data.map(row=>row[j])).size>1)
 $('.k-note').textContent='Эталон — белая «Проверить» в импорте. '+(details.length?'Сохранены различия в оформлении ('+details.join(', ')+').':'')

}
function group(title,items,labels,detail){
 if(!items.length)return
 const s=section(title,detail)
 s.insertAdjacentHTML('beforeend','<div class="k-head k-row"><span>Вариант</span>'+labels.map(x=>'<span>'+x+'</span>').join('')+'</div>')
 for(const item of items){
  const row=document.createElement('div')
  row.className='k-row'+(labels===states?'':' k-field')+(item[0].includes('save-add')?' k-wide':'')
  row.append(star(item))
  labels.forEach((label,i)=>{
   const cell=sample(item[0],i)
   cell.querySelector('.k-mobile').textContent=label
   row.append(cell)
  })
  s.append(row)
 }
}
function render(){
 root.replaceChildren()
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===page))
 if(page===0){
  const s=section('Сравнение кнопок','Радиус · высота · кегль · тень')
  const grid=document.createElement('div');grid.className='k-grid'
  for(const item of buttons.slice(0,6)){
   const tile=document.createElement('div');tile.className='k-tile'
   const meta=document.createElement('div');meta.className='k-meta'
   tile.append(star(item,true),sample(item[0],-1),meta);grid.append(tile)
  }
  s.append(grid);s.insertAdjacentHTML('beforeend','<div class="k-note"></div>')
 }
 const shown=items=>page===2?items.filter(([id])=>refs.has(id)):items
 if(page!==1)group('Кнопки',shown(buttons),states,'Действия урока не запускаются')
 if(page!==0){
  group('Поля и выбор',shown(fields.slice(0,3)),inputs,'Попробуйте ввести текст или выбрать раздел')
  group('Медиа',shown(fields.slice(3,4)),[...inputs.slice(0,3),'Ошибка'],'Прямая HTTPS-ссылка или файл Google Диска')
  group('Флажки',shown(fields.slice(4)),checks)
  group('Дата',shown(extra.slice(0,1)),inputs,'Пример из CRM · вне Builder и Preview')
  group('Переключатель',shown(extra.slice(1)),checks,'Пример из Classroom · вне Builder и Preview')
 }
 if(!root.children.length)section('Эталонов пока нет','Нажмите ☆ рядом с нужным вариантом')
 refresh();metrics()
}
function apply(){
 document.documentElement.dataset.theme=dark?'dark':'light'
 document.querySelectorAll('[data-screen]').forEach(a=>a.href='screens/?theme='+document.documentElement.dataset.theme+(a.dataset.screen==='preview'?'&preview':''))
 theme.textContent=dark?'☀︎ Светлая':'☾ Тёмная'
 metrics()
}
theme.onclick=()=>{dark=!dark;apply();save()}
tabs.forEach((b,i)=>b.onclick=()=>{page=i;render()})
apply();render();document.fonts.ready.then(metrics);window.addEventListener('resize',metrics)
