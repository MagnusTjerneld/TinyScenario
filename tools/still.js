// node tools/still.js outPrefix [scale] time [time ...]     time is a second (85) or a clock time (14:30). Example: node tools/still.js out/a 1 7:00 12:00 21:00
const {open,image}=require('./browser'),fs=require('fs'),path=require('path');const [,,out,S,...ts]=process.argv;
if(!ts.length){console.log('node tools/still.js outPrefix scale time [time ...]');process.exit(1)}fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});
open({scale:+S,query:process.env.QUERY||'',script:`for(const a of ${JSON.stringify(ts)}){const [h,m]=a.split(':');X.draw(m===undefined?+a:X.hr(+h+m/60));await send(a.replace(':','.'),X.cv.toDataURL('image/png'))}`,
 on:(n,d)=>fs.writeFileSync(out+n+'.png',image(d))}).then(()=>console.log('ok'),e=>{console.log('FAILED '+e.message);process.exit(1)});
