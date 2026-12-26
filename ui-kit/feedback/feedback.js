// UI Kit only. All data below is synthetic. Simulated responses only. Never connect this public demo to a bot.
const address = 'profiprofit.com@gmail.com'
const copy = {
 RU: {
  menu:'Меню аватара', profile:'Мой профиль', dark:'Тёмная тема', light:'Светлая тема', logout:'Выйти',
  popup:'Попап', title:'Помощь и обратная связь', close:'Закрыть', back:'Назад',
  items:[
   ['Инструкция по работе с ProfiProfit','Как пользоваться платформой'],
   ['Частые вопросы','Ответы на популярные вопросы'],
   ['Сообщить о проблеме','Что-то не работает или работает неправильно?'],
   ['Предложить идею','Расскажите, чего вам не хватает']
  ],
  problem:'Сообщение о проблеме', idea:'Предложение по улучшению',
  describe: "Опишите проблему",
  propose: "Опишите идею",
  optional: "Необязательно",
  replyEmail: "Email для ответа",
  info: "Добавить техническую информацию",
  inspect: "Состав данных",
  notice: "Обращение отправляется в поддержку через Telegram. Если вы указали email или включили техническую информацию, они будут отправлены вместе с обращением. Не указывайте данные учеников.",
  text: "Копировать",
  send: "Отправить в поддержку",
  sending: "Отправляем…",
  sent: "Отправлено",
  failed: "Не удалось подтвердить отправку. Попробуйте ещё раз или скопируйте обращение.",
  demo: "Демо · без отправки",
  failureDemo: "Демо · первая попытка с ошибкой",
  note: "Макет на тестовых данных. Ответ Telegram имитируется. Обращения никуда не отправляются.",
  questions: [["Что произошло?", "Что вы ожидали увидеть?", "Как воспроизвести проблему?"], ["Что вы хотели бы улучшить или добавить?", "Как это помогло бы вам в работе?"]],
  tech: "Техническая информация:\nВерсия приложения: 1.0.0 (демо)\nРаздел: Материалы\nБраузер и устройство: Chrome, компьютер\nЯзык интерфейса: русский",
  email: "Скопировать адрес",
  done: "Скопировано",
  manual: "Выделите и скопируйте вручную"
 },
 EN: {
  menu:'Avatar menu', profile:'My profile', dark:'Dark theme', light:'Light theme', logout:'Sign out',
  popup:'Dialog', title:'Help and feedback', close:'Close', back:'Back',
  items:[
   ['ProfiProfit user guide','How to use the platform'],
   ['Frequently asked questions','Find answers to common questions'],
   ['Report a problem','Is something not working as expected?'],
   ['Suggest an idea','Tell us what you’d like to see']
  ],
  problem:'Problem report', idea:'Suggestion for improvement',
  describe: "Describe the problem",
  propose: "Describe your idea",
  optional: "Optional",
  replyEmail: "Reply email",
  info: "Include technical information",
  inspect: "View details",
  notice: "Your message is sent to support via Telegram. If you enter an email address or choose to include technical information, these details will be sent with your message. Do not include student data.",
  text: "Copy",
  send: "Send to support",
  sending: "Sending…",
  sent: "Sent",
  failed: "Delivery could not be confirmed. Try again or copy your message.",
  demo: "Demo · no delivery",
  failureDemo: "Demo · first attempt fails",
  note: "Sample data. Telegram responses are simulated. No messages are sent.",
  questions: [["What happened?", "What did you expect to see?", "How can we reproduce the problem?"], ["What would you like to improve or add?", "How would it help you in your work?"]],
  tech: "Technical information:\nApp version: 1.0.0 (demo)\nSection: Materials\nBrowser and device: Chrome, desktop\nInterface language: English",
  email: "Copy email address",
  done: "Copied",
  manual: "Select and copy manually"
 },
 PL: {
  menu:'Menu profilowe', profile:'Mój profil', dark:'Ciemny motyw', light:'Jasny motyw', logout:'Wyloguj się',
  popup:'Okno dialogowe', title:'Pomoc i opinie', close:'Zamknij', back:'Wstecz',
  items:[
   ['Instrukcja obsługi ProfiProfit','Jak korzystać z platformy'],
   ['Najczęściej zadawane pytania','Odpowiedzi na popularne pytania'],
   ['Zgłoś problem','Coś nie działa tak, jak powinno?'],
   ['Zaproponuj pomysł','Powiedz nam, czego Ci brakuje']
  ],
  problem:'Zgłoszenie problemu', idea:'Propozycja ulepszenia',
  describe: "Opisz problem",
  propose: "Opisz swój pomysł",
  optional: "Opcjonalnie",
  replyEmail: "Adres e-mail do odpowiedzi",
  info: "Dołącz informacje techniczne",
  inspect: "Pokaż dane",
  notice: "Zgłoszenie trafia do zespołu pomocy przez Telegram. Jeśli podasz adres e-mail lub zaznaczysz opcję dołączenia informacji technicznych, te dane zostaną wysłane razem ze zgłoszeniem. Nie podawaj danych uczniów.",
  text: "Kopiuj",
  send: "Wyślij do pomocy technicznej",
  sending: "Wysyłanie…",
  sent: "Wysłano",
  failed: "Nie udało się potwierdzić wysyłki. Spróbuj ponownie lub skopiuj wiadomość.",
  demo: "Demo · bez wysyłki",
  failureDemo: "Demo · pierwsza próba nieudana",
  note: "Dane przykładowe. Odpowiedzi Telegrama są symulowane. Wiadomości nie są wysyłane.",
  questions: [["Co się stało?", "Jaki był oczekiwany rezultat?", "Jak odtworzyć problem?"], ["Co warto poprawić lub dodać?", "Jak pomogłoby Ci to w pracy?"]],
  tech: "Informacje techniczne:\nWersja aplikacji: 1.0.0 (demo)\nSekcja: Materiały\nPrzeglądarka i urządzenie: Chrome, komputer\nJęzyk interfejsu: polski",
  email: "Kopiuj adres e-mail",
  done: "Skopiowano",
  manual: "Zaznacz i skopiuj ręcznie"
 }
}
const excerpts = {
  "EN": [
    "1. Getting started\n\nIn Students, click “+” and select Student.\n\nEnter the student's name and price per lesson. You can add their email and Telegram later.",
    "9. What notifications does Telegram send?\n\nLesson reminders:\n\nyou can enable messages for the student 1 hour and 10 minutes before a lesson.\n\nRescheduling and cancellations:\n\nthe student receives a notification when a lesson is changed or deleted if the corresponding option is enabled."
  ],
  "RU": [
    "1. С чего начать\n\nВ разделе «Ученики» нажмите «+» и выберите «Ученик».\n\nУкажите имя и стоимость одного занятия. Электронную почту и Telegram можно добавить позже.",
    "9. Какие уведомления отправляет Telegram?\n\nНапоминания о занятиях:\n\nученику можно включить сообщения за 1 час и за 10 минут до урока.\n\nПереносы и отмены:\n\nученик получает уведомление об изменении или удалении занятия, если включён соответствующий переключатель."
  ],
  "PL": [
    "1. Pierwsze kroki\n\nW sekcji „Uczniowie” kliknij „+” i wybierz „Uczeń”.\n\nPodaj imię ucznia i cenę jednej lekcji. Adres e-mail i Telegram możesz dodać później.",
    "9. Jakie powiadomienia wysyła Telegram?\n\nPrzypomnienia o zajęciach:\n\nmożna włączyć powiadomienia dla ucznia na godzinę i 10 minut przed zajęciami.\n\nPrzełożenie i odwołanie zajęć:\n\nuczeń otrzymuje powiadomienie o zmianie lub usunięciu zajęć, jeśli odpowiednia opcja jest włączona."
  ]
}
const shapes = {
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5m0-9v.4',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4 M12 17h.01',
 bug:'M6 13a6 6 0 0 1 12 0v2a6 6 0 0 1-12 0z M9 7V6a3 3 0 0 1 6 0v1M8 3l2 2m6-2-2 2M3 9l3 2m12 0 3-2M3 14h3m12 0h3M3 20l4-3m10 0 4 3M12 13v8',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M9 20h6m-5 2h4',
 next:'m9 6 6 6-6 6', close:'M6 6l12 12M6 18 18 6',
 copy:'M9 9h12v12H9z M5 15H3V3h12v2',
 profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12',
 logout:'M10 17l5-5-5-5 M15 12H3 M21 19V5a2 2 0 0 0-2-2h-6'
}
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[name]}"/></svg>`
const $ = s=>document.querySelector(s)
const modal = $('dialog')
const lang = $('#lang')
const root = document.documentElement
const params = new URLSearchParams(location.search)
if(['EN','PL'].includes(params.get('lang'))) lang.value=params.get('lang')
root.dataset.theme=params.get('theme')==='dark'?'dark':'light'
let t
function panel(el, index=-1){
 const home=index===-1, mail=index>=2
 const title=home?t.title:t.items[index][0]

 const rows=t.items.map(([label,sub],i)=>`
  <button class="choice" data-row="${i}">${icon(['book','help','bug','bulb'][i])}
   <span><strong>${label}</strong><small>${sub}</small></span>${icon('next')}
  </button>`).join('')
 el.innerHTML=`
 <div class="top"><h3 id="${el===modal?'heading':'example'}">${title}</h3>
 <button class="dismiss" aria-label="${t.close}">${icon('close')}</button></div>
 ${home?rows:mail?draftMarkup(index):'<pre></pre>'}
 ${!home&&!mail?`<button class="contact back">← ${t.back}</button>`:''}
 ${home||mail?`<button class="contact email" title="${t.email}" aria-label="${t.email} · ${address}"><span>${address}</span>${icon('copy')}</button>`:''}
 <div role="status"></div>`
 if(mail) bindDraft(el,index)
 else if(!home) el.querySelector('pre').textContent=excerpts[lang.value][index]
 el.querySelector('.dismiss').onclick=()=>{
  if(el===modal) modal.close()
  else {el.hidden=true; $('#modalLabel').hidden=true; $('#trigger').focus()}
 }
 el.querySelectorAll('.choice').forEach(b=>b.onclick=()=>openPanel(Number(b.dataset.row)))
 const back=el.querySelector('.back')
 if(back) back.onclick=()=>{openPanel(); modal.querySelectorAll('.choice')[index].focus()}
 const contact=el.querySelector('.email')
 if(contact) contact.onclick=()=>copyText(el,address)
}
async function copyText(el,value){
 const status=el.querySelector('[role=status]')
 try {
  await navigator.clipboard.writeText(value)
  status.textContent=t.done
 } catch {
  status.textContent=t.manual
  const fallback=document.createElement('textarea')
  fallback.readOnly=true
  fallback.value=value
  fallback.setAttribute('aria-label',t.manual)
  status.append(fallback)
  fallback.focus()
  fallback.select()
 }
}
const simulateFailure=params.get('result')==='error'
function demoReply(fail,message){
 if(!message) return Promise.resolve({ok:false})
 return new Promise(resolve=>setTimeout(()=>resolve(fail
  ? {ok:false}
  : {ok:true,result:{message_id:1}}),900))
}
function draftMarkup(index){
 const placeholder=index===2?t.describe:t.propose
 return `<form autocomplete="off">
  <small class="simulation">${simulateFailure?t.failureDemo:t.demo}</small>
  ${t.questions[index-2].map((q,i)=>`<label>${q}${i?'':' *'}
    <textarea class="pp-inset-scroll" rows="${i?2:3}" ${i?'':'required'} placeholder="${i?t.optional:placeholder}"></textarea>
   </label>`).join('')}
  <label>${t.replyEmail}
   <input type="email" placeholder="${t.optional}" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="254">
  </label>
  <label class="optin"><input type="checkbox"> ${t.info}</label>
  <details><summary>${icon('info')}${t.inspect}${icon('next')}</summary><pre>${t.tech}</pre></details>
  <small id="privacy">${t.notice}</small>
  <div class="delivery" aria-live="polite"></div>
  <div class="actions">
   <button type="button" class="back">← ${t.back}</button>
   <button type="button" class="copy" disabled>${icon('copy')}${t.text}</button>
   <button type="submit" aria-describedby="privacy" class="compose" disabled>${t.send}</button>
  </div>
 </form>`
}
function bindDraft(el,index){
 const form=el.querySelector('form')
 const fields=[...form.querySelectorAll('textarea')]
 const subject='ProfiProfit — '+(index===2?t.problem:t.idea)
 const copyButton=form.querySelector('.copy')
 const sendButton=form.querySelector('.compose')
 const email=form.querySelector('input[type=email]')
 const tech=form.querySelector('input[type=checkbox]')
 function body(){
  const answers=fields.map((field,i)=>{
   const value=field.value.trim()
   return value?t.questions[index-2][i]+'\n'+value:''
  }).filter(Boolean)
  if(email.value.trim()) answers.push(t.replyEmail+': '+email.value.trim())
  if(tech.checked) answers.push('---\n'+t.tech)
  return answers.join('\n\n')
 }
 const delivery=form.querySelector('.delivery')
 let pending=false, sent=false, failNext=simulateFailure
 function refresh(){
  const empty=!fields[0].value.trim()
  copyButton.disabled=empty
  sendButton.disabled=empty||pending||sent
  sendButton.textContent=pending?t.sending:sent?'✓ '+t.sent:t.send
  sendButton.classList.toggle('success',sent)
  email.readOnly=pending
  tech.disabled=pending
  fields.forEach(field=>field.readOnly=pending)
  form.querySelector('.back').disabled=pending
 }
 form.oninput=()=>{
  sent=false
  delivery.textContent=''
  el.querySelector('[role=status]').replaceChildren()
  refresh()
 }
 copyButton.onclick=()=>copyText(el,subject+'\n\n'+body())
 form.onsubmit=async e=>{
  e.preventDefault()
  if(pending||sent||!fields[0].value.trim()) return
  pending=true
  delivery.classList.remove('error')
  delivery.textContent=t.sending
  el.querySelector('[role=status]').replaceChildren()
  refresh()
  const reply=await demoReply(failNext,subject+'\n\n'+body())
  if(!form.isConnected) return
  failNext=false
  pending=false
  sent=reply.ok===true && Number.isInteger(reply.result?.message_id)
  delivery.textContent=sent?t.sent:t.failed
  delivery.classList.toggle('error',!sent)
  refresh()
 }
}
modal.onclose=()=>modal.replaceChildren()
function openPanel(i){
 panel(modal,i)
 if(!modal.open)modal.showModal()
 modal.querySelector('.dismiss').focus()
}
modal.onclick=e=>{
 const b=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)) modal.close()
}
function render(){
 t=copy[lang.value]
 root.lang=lang.value.toLowerCase()
 const theme=root.dataset.theme==='dark'?t.light:t.dark
 $('#mode').textContent=theme
 $('#menuLabel').textContent=t.menu
 $('#modalLabel').textContent=t.popup
 $('#note').textContent=t.note
 $('#menu').innerHTML=`
  <div class="profile-menu-item">${icon('profile')}${t.profile}</div>
  <button id="switchTheme" class="profile-menu-item">${icon('moon')}${theme}</button>
  <button class="profile-menu-item selected" id="trigger">${icon('help')}${t.title}</button>
  <div class="profile-menu-divider"></div>
  <div class="profile-menu-item profile-logout">${icon('logout')}${t.logout}</div>`
 $('#trigger').onclick=()=>openPanel()
 $('#switchTheme').onclick=()=>{toggle(); $('#switchTheme').focus()}
 panel($('#preview'))
}
function toggle(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'; render()}
$('#mode').onclick=toggle
lang.onchange=render
render()
if(params.get('form')==='problem') openPanel(2)
if(params.get('form')==='idea') openPanel(3)
