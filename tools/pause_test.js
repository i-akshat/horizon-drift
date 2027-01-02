// Runs the real pause code from js/05 against DOM stubs: node tools/pause_test.js
const src=require('fs').readFileSync(__dirname+'/../js/05-driving-race.js','utf8').split('\n');
const pick=t=>src.find(l=>l.startsWith(t));
const code=[pick("function canPause"),pick("function setPause"),pick("document.addEventListener('visibilitychange'"),src.find(l=>l.startsWith("addEventListener('keydown'")&&l.includes('canPause'))].join('\n');
let fail=0;
function run(name,st,ev,want){const h={},el={},$=i=>el[i]||(el[i]={hidden:!(st.open||[]).includes(i),style:{}});
const window={HD_RACE_ACTIVE:st.active,HD_PRESENTATION_ACTIVE:()=>!!st.menu};
const document={hidden:true,body:{classList:{contains:()=>false}},getElementById:$,addEventListener:(t,f)=>h[t]=f};
const got=new Function('window','document','$','addEventListener','done','paused','msg','au','hideGhost',code+`;return f=>{f();return paused}`)(window,document,$,(t,f)=>h[t]=f,st.done||'',!!st.paused,{textContent:''},null,()=>{})(()=>h[ev.type||'keydown']({key:'p',repeat:false,...ev}));
if(got!==want)fail++;console.log(got===want?'PASS':'FAIL',name)}
run('P pauses a live race',{active:true},{},true);
run('Escape resumes',{active:true,paused:true},{key:'Escape'},false);
run('pause works before any race flag is set',{},{},true);
run('held key does not flicker',{active:true},{repeat:true},false);
run('results stay paused',{active:false,paused:true,done:'DONE'},{},true);
run('no resume behind menu',{active:true,paused:true,menu:true},{},true);
run('no resume before launch',{active:false,paused:true},{},true);
run('Escape on settings does not resume',{active:true,paused:true,open:['hd-modal-panel']},{key:'Escape'},true);
run('no toggle under garage',{paused:true,open:['garage']},{},true);
run('hiding the tab pauses',{active:true},{type:'visibilitychange'},true);
run('hiding results changes nothing',{active:false,done:'DONE'},{type:'visibilitychange'},false);
process.exit(fail?1:0);
