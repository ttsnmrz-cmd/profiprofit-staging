window.settingsPreviewPlan={used:920*1024**2,limit:1024**3,expires:'2030-12-31'};
// #677 only. This document never reads the shared origin's preferences or auth session.
for (const name of ['localStorage','sessionStorage']) {
  const values = new Map();
  Object.defineProperty(window, name, {value:{
    getItem:key=>values.get(String(key))??null,
    setItem:(key,value)=>values.set(String(key),String(value)),
    removeItem:key=>values.delete(String(key)),
    clear:()=>values.clear(),
    key:index=>[...values.keys()][index]??null,
    get length(){return values.size}
  }});
}

const settingsPreview = (() => {
  const user = {id:'settings-demo',email:'teacher@example.invalid'};
  const profile = {id:user.id,name:'Анна',timezone:'Europe/Warsaw'};
  let rules = '';
  const client = {
    auth:{getUser:async()=>({data:{user}})},
    from(table){
      if(table!=='teacher_ai_rules')throw Error('Unsupported preview table');
      return {
        select(){return this},
        eq(){return this},
        async maybeSingle(){return {data:{rules}}},
        upsert(row){rules=row.rules;return this},
        async single(){return {data:{rules}}}
      };
    }
  };
  async function db(path,options={}){
    if(path.split('?')[0]!=='/profiles')throw Error('Unsupported preview route');
    if(options.method==='POST'){
      const change=JSON.parse(options.body);
      if(change.id!==user.id)throw Error('Invalid preview owner');
      Object.assign(profile,change);
    }
    return [{...profile}];
  }
  async function start(){
    window.currentUser=user;
    document.getElementById('landing-page').classList.add('hidden');
    for(const id of ['teacher-app','teacher-header','teacher-main'])document.getElementById(id).classList.remove('hidden');
    document.querySelectorAll('[data-native-tab],.teacher-nav,.profile-logout,.profile-menu-divider,#settings-notifications a').forEach(el=>el.remove());
    await loadTeacherTimezone(user.id);
    switchTab('settings',{history:false});
  }
  return {client,db,start};
})();
