// Published staging example. No actual cabinet or authentication API.
history.replaceState(null,'',location.pathname+'?token=demo');
const fixtureKey='demo685-language';
const supabase={createClient:()=>({
 storage:{from:()=>({getPublicUrl:()=>({data:{publicUrl:'data:,'}})})},
 auth:{onAuthStateChange(){},async getSession(){return {data:{session:null}}}},
 async rpc(name,args){
  const language=sessionStorage.getItem(fixtureKey)||'ru';
  switch(name){
   case 'get_secure_student_cabinet':return {data:{student:{id:'demo',name:'Мария',timezone:'Europe/Warsaw'},lessons:[],payments:[]}};
   case 'get_secure_student_appearance':return {data:{theme:sessionStorage.getItem('demo685-theme')||'light',wallpaper:'none',language}};
   case 'save_secure_student_appearance':sessionStorage.setItem(fixtureKey,window.getLanguage());sessionStorage.setItem('demo685-theme',document.documentElement.dataset.theme);return {data:true};
   case 'get_secure_teacher_intro':return {data:{...await (await fetch('card.json')).json(),slug:'bc6c89a7cb804b65bed3218d3f38ea54'}};
   default:return {data:[]};
  }
 }
})};
