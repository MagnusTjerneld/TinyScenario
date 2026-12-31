// node tools/check.js     Looks for the mistakes that are easy to make and hard to see. Ends with "all good" or a list of problems.
const {open}=require('./browser');let r;
open({query:process.env.QUERY||'',on:(n,d)=>{r=JSON.parse(d)},script:`
const {SEG,LATE,LOOP,DAY=LOOP,draw,where,blocked,hour,cv}=X,bad=[...LATE],clock=t=>{const h=hour(((t%DAY)+DAY)%DAY);return String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60)).padStart(2,'0')},name=w=>w.name||w.kind;
const by=new Map();for(const s of SEG)(by.get(s.w)||by.set(s.w,[]).get(s.w)).push(s);
for(const [w,L] of by){L.sort((a,b)=>a.t0-b.t0);L.forEach((a,i)=>{const b=L[i+1]||{...L[0],t0:L[0].t0+DAY},wrap=!L[i+1];if(b.t0<a.t1-.05)bad.push(name(w)+' is in two places at '+clock(b.t0));else if(b.t0-a.t1<.1){const p=where(a,a.t1-a.t0),q=where(wrap?L[0]:b,0),d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d>6)bad.push(name(w)+' jumps '+d.toFixed(0)+' at '+clock(a.t1))}});
 const told=new Set();for(const s of L)for(let t=0;t<s.t1-s.t0;t+=.1){const p=where(s,t),b=blocked(p[0],p[1],w);if(b&&!told.has(b)){told.add(b);bad.push(name(w)+' walks into the '+b+' at '+clock(s.t0+t)+' ('+p[0].toFixed(0)+','+p[1].toFixed(0)+')')}}}
for(const s of SEG)if(s.k==='walk'&&s.speed>95)bad.push(name(s.w)+' runs very fast at '+clock(s.t0));
const c=document.createElement('canvas');c.width=480;c.height=270;const x=c.getContext('2d',{willReadFrequently:true}),px=t=>{draw(t);x.drawImage(cv,0,0,480,270);return x.getImageData(0,0,480,270).data},df=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=Math.abs(a[i]-b[i]);return s/a.length};
const loop=df(px(LOOP-1/30),px(0)),next=Math.max(df(px(0),px(1/30)),df(px(LOOP-2/30),px(LOOP-1/30)));if(loop>next*1.6+.02)bad.push('the loop does not close: step '+loop.toFixed(3)+' at the loop point, '+next.toFixed(3)+' beside it');
for(const t of [LOOP*.13,LOOP*.61]){const a=px(t);px(t+LOOP*.3);if(df(a,px(t))>.001)bad.push('the picture at '+clock(t)+' depends on what was drawn before it')}
let empty=0,longest=0,when=0,still=9,stillAt=0;for(let t=0;t<LOOP;t++){const n=SEG.some(s=>((t-s.t0)%DAY+DAY)%DAY<s.t1-s.t0);empty=n?0:empty+1;if(empty>longest&&empty<=LOOP){longest=empty;when=t-empty+1}}
for(let i=0;i<48;i++){const t=(i+.5)*LOOP/48,d=df(px(t),px(t+.5));if(d<still){still=d;stillAt=t}}
let n=0;const t0=performance.now();for(;n<90;n++)draw(LOOP*n/90);px(0);const ms=(performance.now()-t0)/n;
await send('r',JSON.stringify({problems:bad,info:{loopSeconds:LOOP,people:by.size,segments:SEG.length,longestWithoutPeople:longest+' s from '+clock(when),calmestMoment:clock(stillAt)+' (movement '+still.toFixed(2)+')',loopPoint:+loop.toFixed(3),besideIt:+next.toFixed(3),msPerFrame:+ms.toFixed(1)}}))`})
.then(()=>{console.log(r.info);for(const b of r.problems)console.log('PROBLEM '+b);console.log(r.problems.length?r.problems.length+' problems':'all good');process.exit(r.problems.length?1:0)},e=>{console.log('FAILED '+e.message);process.exit(1)});
