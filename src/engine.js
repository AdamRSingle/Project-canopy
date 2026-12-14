'use strict';
(function(root){
const N=15,L=N*N;
const stage=a=>a>=8?3:a>=4?2:a>=2?1:0;
const dist=(i,j)=>Math.max(Math.abs(i%N-j%N),Math.abs(Math.floor(i/N)-Math.floor(j/N)));const neighbors=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>j).filter(j=>dist(i,j)===1));const influence=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>j).filter(j=>dist(i,j)<=2));
const clone=b=>b.map(t=>t?{...t}:null);function counts(b,i){let c=[0,0,0],m=[0,0,0];for(const j of neighbors[i]){let t=b[j];if(t){c[t.o]++;if(t.a>=4)m[t.o]++}}return {c,m,total:c[1]+c[2]}}function verdict(t,n,r){let [lo,hi]=r.age?[[2,5],[2,6],[1,8],[0,8]][stage(t.a)]:[2,5];if(n.total<lo)return 'Isolation';if(n.total>hi)return 'Overcrowding';if(r.competition&&n.c[3-t.o]>=2&&n.c[3-t.o]>n.c[t.o])return 'Enemy dominance';return 'Survives'}function step(b,r){return b.map((t,i)=>{let n=counts(b,i);if(t)return verdict(t,n,r)==='Survives'?{o:t.o,a:t.a+1}:null;if(n.total!==3&&n.total!==4)return null;let o=n.c[1]>n.c[2]?1:n.c[2]>n.c[1]?2:0;return o&&(!r.repro||n.m[o])?{o,a:0}:null})}function land(b){return b.map((_,i)=>{let s=[0,0,0];for(const j of influence[i]){let t=b[j];if(t)s[t.o]+=(stage(t.a)+1)*(3-dist(i,j))}let g=s[1],a=s[2],o=0;if(g>=6||a>=6){if(g>=6&&(a<6||g-a>=6))o=1;else if(a>=6&&(g<6||a-g>=6))o=2;else o=3}return {o,g,a}})}function scores(l){return [0,1,2,3].map(o=>l.filter(t=>t.o===o).length)}
const defaults={age:true,repro:false,competition:false,thin:false,rounds:25,first:1};
function initial(age=2){const b=Array(L).fill(null);for(let r=3;r<=4;r++)for(let c=3;c<=4;c++){b[r*N+c]={o:1,a:age};b[(N-1-r)*N+N-1-c]={o:2,a:age}}return b}
function legalAction(b,p,a,r){if(p!==1&&p!==2)return false;if(a.type==='pass')return true;const i=a.cell;if(!Number.isInteger(i)||i<0||i>=L)return false;if(a.type==='thin')return !!r.thin&&b[i]?.o===p;return a.type==='plant'&&!b[i]&&neighbors[i].some(j=>b[j]?.o===p)}
function applyAction(b,p,a,r){if(!legalAction(b,p,a,r))throw Error('Illegal action');const next=clone(b);if(a.type==='plant')next[a.cell]={o:p,a:0};if(a.type==='thin')next[a.cell]=null;return next}
function actions(b,p,r){const out=[{type:'pass'}];for(let i=0;i<L;i++){for(const type of ['plant','thin']){const a={type,cell:i};if(legalAction(b,p,a,r))out.push(a)}}return out}
const api={N,L,stage,dist,neighbors,influence,clone,counts,verdict,step,land,scores,defaults,initial,legalAction,applyAction,actions};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LushEngine=api;
})(globalThis);
