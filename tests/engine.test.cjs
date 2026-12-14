const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const E=require('../src/engine.js');
const old=fs.readFileSync(require('node:path').join(__dirname,'../prototypes/v0.1.html'),'utf8');
const part=(a,b)=>old.slice(old.indexOf(a),old.indexOf(b,old.indexOf(a)));
const legacy=vm.runInNewContext('const N=15,L=N*N;'+part('const stage=',', names=')+';'+part('const dist=','let board,')+part('const clone=','const name=')+';({step,land,scores})');
const eq=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
let seed=12345;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let cases=0;
for(let mask=0;mask<8;mask++){
 const r={...E.defaults,age:!!(mask&1),repro:!!(mask&2),competition:!!(mask&4)};
 for(let n=0;n<40;n++){
  const b=Array.from({length:E.L},()=>rand()<.5?null:{o:rand()<.5?1:2,a:Math.floor(rand()*15)});
  eq(E.step(b,r),legacy.step(b,r));eq(E.land(b),legacy.land(b));eq(E.scores(E.land(b)),legacy.scores(legacy.land(b)));cases++;
 }
}
const b=E.initial();assert.equal(b.filter(Boolean).length,8);
assert.equal(E.actions(b,1,E.defaults).length,13);
assert.equal(E.legalAction(b,1,{type:'plant',cell:0},E.defaults),false);
assert.equal(E.legalAction(b,1,{type:'thin',cell:48},E.defaults),false);
const a=E.actions(b,1,E.defaults)[1];const copy=E.applyAction(b,1,a,E.defaults);assert.equal(b[a.cell],null);assert.equal(copy[a.cell].o,1);
console.log(cases+' legacy parity positions plus action checks passed');
