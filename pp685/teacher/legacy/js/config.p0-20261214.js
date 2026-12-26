const SUPABASE_URL=location.origin, SUPABASE_KEY='fixture',API='/fixture',AUTH_SITE_URL=location.origin+'/profiprofit-staging/pp685/teacher/';

function authSetError(id,message){
  const el=document.getElementById(id);
  if(el)el.textContent=message||'';
}

function authFocusLogin(){
  document.getElementById('landing-page')?.classList.remove('hidden');
  document.getElementById('teacher-header')?.classList.add('hidden');
  document.getElementById('teacher-main')?.classList.add('hidden');
  document.getElementById('auth')?.scrollIntoView({behavior:'smooth',block:'center'});
  document.getElementById('teacher-email-input')?.focus();
}

function authStartSignup(){
  document.getElementById('auth')?.scrollIntoView({behavior:'smooth',block:'center'});
  showAuthMode?.('register');
  document.getElementById('teacher-register-email')?.focus();
}

document.addEventListener('DOMContentLoaded',()=>{
  const yearEl=document.getElementById('current-year');
  if(yearEl)yearEl.textContent=String(new Date().getFullYear());
});