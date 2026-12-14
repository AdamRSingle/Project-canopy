'use strict';
(function(root){
const E=typeof module!=='undefined'&&module.exports?require('./engine.js'):root.LushEngine;
function compare(b,p,r){
 const baseline=E.step(b,r),baseLand=E.land(baseline),baseScore=E.scores(baseLand);
 const basePop=[0,1,2].map(o=>baseline.filter(t=>t?.o===o).length);
 const key=x=>JSON.stringify(x);
 const rows=E.actions(b,p,r).filter(a=>a.type!=='pass').map(action=>{
  const next=E.step(E.applyAction(b,p,action,r),r),land=E.land(next),score=E.scores(land);
  const changed=next.reduce((n,t,i)=>n+(t?.o!==baseline[i]?.o||t?.a!==baseline[i]?.a?1:0),0);
  const enemyRemoved=baseline.filter((t,i)=>t?.o===3-p&&next[i]?.o!==3-p).length;
  const ownDelta=next.filter(t=>t?.o===p).length-basePop[p],enemyDelta=next.filter(t=>t?.o===3-p).length-basePop[3-p];
  const territoryDelta=score[p]-baseScore[p],enemyTerritoryDelta=score[3-p]-baseScore[3-p];
  const territoryChanged=land.filter((t,i)=>t.o!==baseLand[i].o).length;
  let future=next,pass=baseline;for(let i=0;i<2;i++){future=E.step(future,r);pass=E.step(pass,r)}
  const lasting=future.filter((t,i)=>t?.o!==pass[i]?.o||t?.a!==pass[i]?.a).length;
  return {action,changed,enemyRemoved,ownDelta,enemyDelta,territoryDelta,enemyTerritoryDelta,territoryChanged,lasting,key:key(next)};
 });
 return {legal:rows.length,noEffect:rows.filter(x=>!x.changed).length,territoryMoves:rows.filter(x=>x.territoryChanged).length,offensive:rows.filter(x=>x.enemyRemoved).length,lastingMoves:rows.filter(x=>x.lasting).length,uniqueOutcomes:new Set([key(baseline),...rows.map(x=>x.key)]).size,rows:rows.map(({key,...x})=>x)};
}
function evaluate(b,p){const s=E.scores(E.land(b));return s[p]-s[3-p]}
function tactical(b,p,r,depth=2){
 if(!Number.isInteger(depth)||depth<1||depth>2)throw Error('Depth must be 1 or 2');
 let nodes=0,best=-Infinity,choices=[];
 for(const a of E.actions(b,p,r)){
  const next=E.step(E.applyAction(b,p,a,r),r);nodes++;let value=evaluate(next,p);
  if(depth===2){value=Infinity;for(const reply of E.actions(next,3-p,r)){const after=E.step(E.applyAction(next,3-p,reply,r),r);nodes++;value=Math.min(value,evaluate(after,p));if(value<best)break}}
  if(value>best){best=value;choices=[a]}else if(value===best)choices.push(a);
 }
 return {value:best,choices,nodes,depth};
}
const api={compare,evaluate,tactical};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LushAnalysis=api;
})(globalThis);
