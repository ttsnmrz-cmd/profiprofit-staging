const $=s=>document.querySelector(s), root=document.documentElement;
const tabs=['general','notifications','plan','editor'];
const pictures=['Soft Lavender Wave Ribbons','Cinematic Multiplanet Nebula Panorama-2','Luminous Indigo Wave Ribbons'];
const label=k=>labels[root.lang][k];
window.ppSharedMessage=k=>label(k.slice(13));
const panel=$('#panel'),title=document.createElement('h1');
panel.append(title);
const fields=['bio','education'].map((key,i)=>{
 const host=document.createElement('div');
 panel.append(host);
 return ppIntroRich(host,{label:label(key),max:i?1000:1500,onChange(){}});
});
const buttons=tabs.map((key,i)=>{
 const b=document.createElement('button');
 b.id='tab-'+key;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel');
 b.onclick=()=>select(i);
 b.onkeydown=e=>{
  const index={ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[e.key];
  if(index!==undefined){e.preventDefault();buttons[index].focus();select(index)}
 };
 $('.pp-settings-tabs').append(b);
 return b;
});
let current=3;
function select(index){
 current=index;
 buttons.forEach((b,i)=>{
  b.classList.toggle('is-active',i===index);
  b.tabIndex=i===index?0:-1;
  b.setAttribute('aria-selected',i===index);
  b.textContent=label(tabs[i]);
 });
 panel.setAttribute('aria-labelledby',buttons[index].id);
 title.textContent=label(index===3?'panel':tabs[index]);
 for(const el of panel.querySelectorAll(':scope > div'))el.hidden=index!==3;
 buttons[index].scrollIntoView({block:'nearest',inline:'nearest'});
}
$('#lang').onchange=e=>{
 root.lang=e.target.value.toLowerCase();
 fields.forEach((field,i)=>field.translate(label(i?'education':'bio')));
 select(current);
};
$('#theme').onclick=e=>{
 const dark=root.dataset.theme!=='dark';
 root.dataset.theme=dark?'dark':'light';
 e.target.textContent=dark?'Светлая тема':'Тёмная тема';
};
$('#attention').onchange=e=>{
 if(e.target.value)buttons[2].dataset.planAttention=e.target.value;
 else delete buttons[2].dataset.planAttention;
};
$('#wall').onchange=()=>{
 const enabled=$('#wall').selectedIndex<pictures.length;
 root.toggleAttribute('data-pp-teacher-wallpaper',enabled);
 if(!enabled){$('#teacher-app').style.setProperty('background-image','none','important');return}
 $('#teacher-app').style.setProperty('background-image','url("../../pp416/wallpapers/'+pictures[$('#wall').selectedIndex]+'.png")','important');
};
$('#wall').onchange();select(current);
