// Paste into the browser tool (javascript_exec) after loading http://127.0.0.1:8765/
// Starts the game, runs 60 frames, returns errors + key state. One call, small output.
await new Promise(r=>{const c=()=>document.getElementById('go')&&!document.getElementById('go').disabled?r():setTimeout(c,300);c()});
const errs=[];addEventListener('error',e=>errs.push(String(e.message).slice(0,200)));
document.getElementById('go').click();await new Promise(r=>setTimeout(r,8000));const p=window.__pattz;
try{for(let i=0;i<60;i++){p.step();p.frameRender()}}catch(e){errs.push('step: '+e.message)}
({errs,err:document.getElementById('err').textContent.slice(0,200),lvl:document.getElementById('lvl').textContent,money:p.P.money,spots:p.GSPOT.length})
