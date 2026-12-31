// node tools/render.js out.mp4 [scale] [crf] [from] [to]     Renders the loop to video, 30 fps. scale 2 is 4K, 1 is 1080p. from and to are seconds.
// Draws in one-minute parts, POOL at a time (default 4), and joins them. Finished parts are kept in out.mp4.parts, so an interrupted render continues where it was.
// If the scene has changed since, everything is drawn again. Delete the folder when the video is approved. Needs ffmpeg.
const {open,image,loop,version}=require('./browser'),fs=require('fs'),path=require('path'),{spawn,spawnSync}=require('child_process');
const [,,out,S='2',CRF='17',A='0',B=String(loop())]=process.argv;if(!out||!out.endsWith('.mp4')){console.log('node tools/render.js out.mp4 [scale] [crf] [from] [to]');process.exit(1)}
const dir=out+'.parts',a0=Math.round(A*30),b0=Math.round(B*30),STEP=1800,parts=[],t0=Date.now();fs.mkdirSync(dir,{recursive:true});for(let i=a0;i<b0;i+=STEP)parts.push([i,Math.min(b0,i+STEP)]);
const file=([a,b])=>path.join(dir,[String(a).padStart(6,'0'),b,version(),'s'+S,'q'+CRF].join('-')+'.mp4'),queue=parts.filter(p=>!fs.existsSync(file(p)));const total=queue.reduce((s,p)=>s+p[1]-p[0],0);let done=0,failed=0;
console.log(parts.length+' parts, '+(parts.length-queue.length)+' already there, '+total+' frames to draw');
const log=setInterval(()=>console.log(done+'/'+total+' frames, '+(done/((Date.now()-t0)/1000)).toFixed(1)+' per second'),60000);
async function part(p){const [a,b]=p,tmp=file(p)+'.tmp.mp4';let n=a,err='';
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf',CRF,'-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','6','-video_track_timescale','15360',tmp],{stdio:['pipe','inherit','inherit']}),closed=new Promise(r=>{ff.on('close',r);ff.on('error',e=>{err=e.message;r(1)})});ff.stdin.on('error',()=>{});
 try{await open({scale:+S,quiet:90,script:`for(let i=${a};i<${b};i++){X.draw(i/30);await send('f'+i,X.cv.toDataURL('image/jpeg',.95))}`,on:(k,d)=>{if(k!=='f'+n)throw Error('wrong order');if(ff.exitCode!==null)throw Error('ffmpeg stopped');n++;done++;if(!ff.stdin.write(image(d)))return new Promise(r=>ff.stdin.once('drain',r))}})}catch(e){err=err||e.message}
 ff.stdin.end();const code=await closed;if(err||code||n!==b){failed++;console.log('FAILED part '+a+'-'+b+' '+err)}else fs.renameSync(tmp,file(p))}
const worker=async()=>{while(queue.length)await part(queue.shift())};
Promise.all(Array.from({length:+process.env.POOL||4},worker)).then(()=>{clearInterval(log);if(failed){console.log(failed+' parts failed, run the same command again');process.exit(1)}
 const list=path.join(dir,'list.txt');fs.writeFileSync(list,parts.map(p=>"file '"+path.basename(file(p))+"'").join('\n'));const j=spawnSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',list,'-c','copy','-movflags','+faststart',out],{stdio:'inherit'});
 const c=spawnSync('ffprobe',['-v','error','-select_streams','v','-count_packets','-show_entries','stream=nb_read_packets,width,height','-of','csv=p=0',out]).stdout+'';const ok=!j.status&&+c.trim().split(',')[2]===b0-a0;console.log((ok?'ok ':'FAILED, wrong number of frames ')+out+' '+c.trim()+' in '+((Date.now()-t0)/1000).toFixed(0)+' s');process.exit(ok?0:1)});
