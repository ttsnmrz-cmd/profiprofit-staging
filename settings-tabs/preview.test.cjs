// Run from settings-tabs with node --test preview.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=path=>fs.readFileSync(path,'utf8');

test('settings preview cannot boot a shared backend',()=>{
 for(const route of ['','settings/','dashboard/','students/','admin/','materials/','system-health/','calendar/']){
  const html=read(route+'index.html');
  assert.match(html,/connect-src 'none'/);
  assert.match(html,/settings-tabs\/preview-api.js/);
  assert.doesNotMatch(html,/supabase-js|turnstile\/v0|pp-classroom-script/);
 }
 for(const ext of ['','.p0-20261214']){
  assert.doesNotMatch(read('legacy/js/config'+ext+'.js'),/supabase\.co|sb_publishable/);
  const app=read('legacy/js/app'+ext+'.js');
  assert.match(app,/const initApp = settingsPreview.start/);
  assert.doesNotMatch(app,/profiles\?id=|createClient\(/);
 }
});

test('test API needs no optional profile columns and resets after reload',async()=>{
 const load=()=>vm.runInNewContext(read('preview-api.js')+'\nsettingsPreview',{window:{}});
 const {db}=load();
 const [row]=await db('/profiles');
 assert.deepEqual(Object.keys(row),['id','name','timezone']);
 await db('/profiles',{method:'POST',body:JSON.stringify({id:row.id,name:'Test'})});
 assert.equal((await db('/profiles'))[0].name,'Test');
 assert.equal((await load().db('/profiles'))[0].name,row.name);
 await assert.rejects(db('/students'));
});
