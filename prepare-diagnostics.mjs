import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync} from 'node:fs';
import {dirname, join, relative, resolve, sep} from 'node:path';
import assert from 'node:assert/strict';

const [sourcePath, requestedSha]=process.argv.slice(2);
const staging=realpathSync(process.cwd());
const source=realpathSync(sourcePath);
const key=process.env.PP_ACCEPTANCE_STAGE_KEY;
assert.match(requestedSha??'', /^[a-f0-9]{40}$/, 'Use the full source commit SHA');
assert.match(key??'', /^sb_publishable_/, 'Supply the staging publishable key through PP_ACCEPTANCE_STAGE_KEY');

const git=(cwd,args,encoding='utf8')=>execFileSync('git',['-C',cwd,...args],{encoding,maxBuffer:16*1024*1024});
assert.match(git(staging,['remote','get-url','origin']).trim(), /github\.com[:/]ttsnmrz-cmd\/profiprofit-staging(?:\.git)?$/i);
assert.match(git(source,['remote','get-url','origin']).trim(), /github\.com[:/]ttsnmrz-cmd\/tutor-finance(?:\.git)?$/i);
assert.equal(git(source,['rev-parse',requestedSha+'^{commit}']).trim(),requestedSha);

const outputRoot=join(staging,'diagnostics');
const prefix='/profiprofit-staging/diagnostics';
const appUrl='https://ttsnmrz-cmd.github.io'+prefix+'/';
const productionUrl='https://dmasuczggcxzrxasgoov.supabase.co';
const project='ffwhgvhdrsbyqcxtwris';
const stagingUrl='https://'+project+'.supabase.co';
const routes=['dashboard','calendar','students','materials','admin','system-health','settings'];
const rootFiles=new Set(['index.html','404.html','privacy.html','terms.html']);
const images=new Set(['ProfiProfit-logo-dark.svg','ProfoProfit_logo svg.svg','ProfoProfit_logo.svg',
  'favicon-contrast.svg','logo-dark.svg','logo-silver-light.svg','logo.png']);

function target(name){
 const file=resolve(outputRoot,name);
 assert.ok(file.startsWith(outputRoot+sep),'File outside diagnostics');
 let entry=outputRoot;
 for(const part of relative(outputRoot,file).split(sep)){
  assert.ok(!lstatSync(entry,{throwIfNoEntry:false})?.isSymbolicLink(),'Unexpected symlink in diagnostics');
  entry=join(entry,part);
 }
 const existing=lstatSync(file,{throwIfNoEntry:false});
 if(existing)assert.ok(existing.isFile(),'Expected a regular staging file');
 return file;
}
function write(name,bytes){
 const file=target(name);
 if(existsSync(file)&&readFileSync(file).equals(bytes))return;
 mkdirSync(dirname(file),{recursive:true});
 writeFileSync(file,bytes);
}

const prior=target('staging-build.json');
if(existsSync(prior)){
 const installed=JSON.parse(readFileSync(prior,'utf8'));
 assert.equal(installed.sourceRepository,'ttsnmrz-cmd/tutor-finance');
 assert.equal(installed.supabaseProject,project);
}

const config=git(source,['show',requestedSha+':legacy/js/config.js']);
const productionKey=config.match(/const SUPABASE_KEY = '([^']+)'/)[1];
assert.notEqual(key,productionKey);
const files=new Map();
for(const name of git(source,['ls-tree','-r','--name-only','-z',requestedSha]).split('\0')){
 if(!rootFiles.has(name)&&!/^legacy\/(?:js|css|fonts|classroom-assets)\//.test(name)&&!(name.startsWith('legacy/')&&images.has(name.slice(7))))continue;
 let bytes=git(source,['show',requestedSha+':'+name],null);
 if(/\.(js|css|html)$/.test(name)){
  let text=bytes.toString('utf8').replaceAll('/legacy/',prefix+'/legacy/')
    .replaceAll(productionUrl,stagingUrl).replaceAll(productionKey,key)
    .replaceAll('https://ttsnmrz-cmd.github.io/tutor-finance/',appUrl)
    .replaceAll('"/privacy.html"','"'+prefix+'/privacy.html"').replaceAll('"/terms.html"','"'+prefix+'/terms.html"');
  if(/^legacy\/js\/app(?:\.p0-\d+)?\.js$/.test(name)){
   text=text.replace(/const TAB_PATHS=\{([^\n]+)\};/,(_,paths)=>'const TAB_PATHS={'+paths.replaceAll(":'/",":'"+prefix+"/")+'};')
     .replace("!=='/materials'", "!==TAB_PATHS.materials");
   assert.ok(text.includes("dashboard:'"+prefix+"/dashboard'"));
  }
  if(/^legacy\/js\/students(?:\.p0-\d+)?\.js$/.test(name)){
   text=text.replace("new URL('/',location.origin)","new URL('"+prefix+"/',location.origin)");
  }
  if(/^legacy\/classroom-assets\/classroom(?:\.p0-\d+)?\.js$/.test(name)){
   text=text.replaceAll('"/materials"','"'+prefix+'/materials"').replaceAll('"/dashboard"','"'+prefix+'/dashboard"');
  }
  assert.ok(!text.includes(productionUrl)&&!text.includes(productionKey));
  bytes=Buffer.from(text);
 }
 files.set(name,bytes);
}
const html=files.get('index.html').toString('utf8')
 .replace(/((?:src|href)=")([^"?]+\.(?:js|css))\?v=[^"]+"/g,(whole,start,url)=>{
  if(!url.startsWith(prefix+'/'))return whole;
  const bytes=files.get(decodeURIComponent(url.slice(prefix.length+1)));
  assert.ok(bytes,'Missing asset '+url);
  return start+url+'?v='+createHash('sha256').update(bytes).digest('hex').slice(0,16)+'"';
 })
 .replace(/<head>/i,'<head><meta name="pp-source-sha" content="'+requestedSha+'"><meta name="referrer" content="no-referrer">');
assert.ok(html.includes('id="student-public-view"')&&html.includes('id="teacher-app"'));
for(const name of ['index.html','404.html',...routes.map(route=>route+'/index.html')])files.set(name,Buffer.from(html));
files.set('staging-build.json',Buffer.from(JSON.stringify({
 sourceRepository:'ttsnmrz-cmd/tutor-finance',sourceSha:requestedSha,supabaseProject:project,
},null,2)+'\n'));

// Validate every destination before modifying any files. Keep unrelated files under diagnostics.
for(const name of files.keys())target(name);
for(const [name,bytes] of files)write(name,bytes);
console.log('Prepared '+files.size+' staging files for '+requestedSha);
