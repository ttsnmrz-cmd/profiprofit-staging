// #685: no remote authentication, API, or publication. Namespace all demo state.
(() => {
 const prefix='pp685:teacher:mock:v1:';
 for(const key of ['localStorage','sessionStorage']){
  const store=window[key];
  const scoped={
   getItem:k=>store.getItem(prefix+k),setItem:(k,v)=>store.setItem(prefix+k,v),
   removeItem:k=>store.removeItem(prefix+k)
  };
  Object.defineProperty(window,key,{value:scoped});
 }
 const anchor=/^#settings-[a-z-]+$/.test(location.hash)?location.hash:'';
 history.replaceState(null,'',location.pathname+(location.search.includes('rev=')?'?rev=fa1f75a':'')+anchor);
 const slug='5ff89a1fe9bd44c68706d1773a00ae18';
 const teacher={id:'teacher-demo',name:'Анна',timezone:'Europe/Warsaw',homework_telegram:'auto'};
 const session={user:{id:teacher.id,user_metadata:{full_name:teacher.name}},access_token:'local-fixture'};
 const read=k=>JSON.parse(localStorage.getItem(k)||'null');
 const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const project=({name,bio,education,links,photo})=>({name,bio,education,links:links.map(({label,url})=>({label,url})),photo});
 if(!read('draft'))write('draft',{name:'Анна',bio:'Помогаю заговорить по-английски.',education:'Варшавский университет',links:[{label:'Словарь',url:'https://dictionary.cambridge.org/'}],photo:''});
 function manage({p_action:action,p_profile:profile}){
  if(action==='update_public'&&(!read('published')||read('published').withdrawn))throw Error('Profile hidden');
  if(['save','publish_public','update_public'].includes(action))write('draft',project(profile));
  if(['publish_public','update_public'].includes(action))write('published',project(profile));
  if(action==='hide'&&read('published'))write('published',{withdrawn:true});
  const data=read('published'),withdrawn=!!data?.withdrawn;
  return {draft:read('draft'),published:withdrawn?null:data,slug:data&&!withdrawn?slug:null,withdrawn};
 }
 const appearance=()=>read('appearance')||{theme:'light',language:'ru',wallpaper:'none',sidebar_collapsed:false};
 window.fetch=async (input,options={})=>{
  const path=new URL(input.url||input,location.origin).pathname;
  if(path==='/fixture/profiles'){
   if(options.method==='PATCH')Object.assign(teacher,JSON.parse(options.body));
   return Response.json([teacher]);
  }
  return Response.json([]);
 };
 window.supabase={createClient:()=>({
  storage:{from:()=>({getPublicUrl:()=>({data:{publicUrl:'data:,'}})})},
  auth:{onAuthStateChange(){},async getSession(){return {data:{session}}},async signOut(){location.reload();return {}}},
  from(table){
   return {select(){return this},eq(){return this},update(data){if(table==='teacher_appearance')write('appearance',{...appearance(),...data});return this},
     async maybeSingle(){return {data:table==='teacher_appearance'?appearance():null}}};
  },
  async rpc(name,args){
    if(name==='get_platform_access_state')return {data:{is_admin:false,access_status:'active'}};
    if(name==='manage_teacher_intro')return {data:manage(args)};
    if(name==='get_public_teacher_intro')return {data:args.p_slug===slug?read('published'):null};
    return {data:[]};
  }
 })};
})();
