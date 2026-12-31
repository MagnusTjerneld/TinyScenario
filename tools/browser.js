// Opens a scene in a hidden browser with an extra script, and hands over what the page sends back. Local only. Used by the other tools.
const http=require('http'),fs=require('fs'),os=require('os'),path=require('path'),{spawn}=require('child_process');
const BROWSER=[process.env.BROWSER,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p=>p&&fs.existsSync(p));
// SCENE is the scene's folder in this repo, such as new-year, or the path of an html file
const ROOT=path.join(__dirname,'..'),SCENE=(n=>{const p=n&&path.resolve(ROOT,n),f=p&&fs.existsSync(p)&&fs.statSync(p).isDirectory()?path.join(p,'index.html'):p;
 if(!f||!fs.existsSync(f)){console.log('Say which scene, for example: SCENE=new-year node tools/check.js');process.exit(1)}return f})(process.env.SCENE);
// script runs after the scene and can use X (see start() in the scene) and send(name, data). Ends when it is done, or after `quiet` seconds without a word.
exports.open=({script,scale=1,query='',quiet=50,on=()=>{}})=>new Promise((res,rej)=>{if(!BROWSER)return rej(Error('No Edge or Chrome found. Set BROWSER to its path.'));
 const head=`<body><script>const send=(n,d)=>fetch('/'+n,{method:'POST',body:d||''}).then(r=>{if(!r.ok)throw Error('stopped')});onerror=(m,s,l,c)=>{send('err',m+' at line '+l+':'+c)}</script>`,tail=`<script>(async()=>{${script}\nawait send('done')})().catch(e=>send('err',String(e.stack||e)))</script></body>`;
 const html=fs.readFileSync(SCENE,'utf8').replace('<body>',()=>head).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>tail),dir=fs.mkdtempSync(path.join(os.tmpdir(),'wallpaper-'));let br,over=0,alive=Date.now();
 const end=e=>{if(over)return;over=1;clearInterval(watch);br&&br.kill();s.close();s.closeAllConnections&&s.closeAllConnections();setTimeout(()=>{try{fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200})}catch(x){}e?rej(Error(e)):res()},400)};
 const watch=setInterval(()=>{if(Date.now()-alive>quiet*1000)end('No answer from the page for '+quiet+' s')},1000);
 const s=http.createServer((q,r)=>{if(q.method==='GET'){const a=/^\/assets\/[\w-]+\.js$/.exec(q.url);if(a&&fs.existsSync(ROOT+a[0])){r.writeHead(200,{'content-type':'text/javascript; charset=utf-8'});return r.end(fs.readFileSync(ROOT+a[0]))}r.writeHead(200,{'content-type':'text/html; charset=utf-8'});return r.end(q.url.startsWith('/?')?html:'')}
  const b=[];q.on('data',d=>b.push(d));q.on('end',async()=>{alive=Date.now();const n=q.url.slice(1),d=Buffer.concat(b);try{if(n==='err'){r.end();return end(d.toString())}if(n==='done'){r.end();return end()}await on(n,d);r.end()}catch(e){r.writeHead(500);r.end();end(String(e.message||e))}})});
 s.listen(0,'127.0.0.1',()=>{br=spawn(BROWSER,['--headless=new','--no-first-run','--disable-background-timer-throttling','--user-data-dir='+dir,`http://127.0.0.1:${s.address().port}/?scale=${scale}${query}`],{stdio:'ignore'})})});
// picture sent as a data URL
exports.image=d=>{const s=d.toString('latin1');return Buffer.from(s.slice(s.indexOf(',')+1),'base64')};
// short fingerprint of the scene, so parts of an older version are never mixed in
exports.version=()=>require('crypto').createHash('sha1').update(fs.readFileSync(SCENE)).digest('hex').slice(0,8);
exports.loop=()=>{const m=fs.readFileSync(SCENE,'utf8').match(/const LOOP=(\d+)/);if(!m)throw Error('const LOOP=... not found in the scene');return+m[1]};
