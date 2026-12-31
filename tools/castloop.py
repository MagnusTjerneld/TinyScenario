# python castloop.py <video> <device name> : serves one file on the home network and plays it on repeat until stopped.
import sys,os,re,socket,threading,time,http.server,pychromecast
from pychromecast.controllers.media import MediaController
F,NAME=sys.argv[1:3];SIZE=os.path.getsize(F);KEY='/video.mp4'
class H(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(self,*a):pass
    def do_HEAD(self):self.do_GET(False)
    def do_GET(self,body=True):
        if self.path!=KEY:return self.send_error(404)
        R=self.headers.get('Range');a,b=0,SIZE-1
        if R:
            m=re.match(r'bytes=(\d+)-(\d*)$',R)
            if not m or int(m[1])>=SIZE:return self.send_error(416)
            a=int(m[1]);b=min(int(m[2] or b),SIZE-1)
        print(time.strftime('%H:%M:%S'),self.command,R,flush=True)
        self.send_response(206 if R else 200)
        if R:self.send_header('Content-Range',f'bytes {a}-{b}/{SIZE}')
        for k,v in(('Accept-Ranges','bytes'),('Content-Type','video/mp4'),('Content-Length',b-a+1),('Access-Control-Allow-Origin','*')):self.send_header(k,str(v))
        self.end_headers()
        if not body:return
        try:
            with open(F,'rb') as f:
                f.seek(a);n=b-a+1
                while n>0:
                    d=f.read(min(n,1<<20))
                    if not d:break
                    self.wfile.write(d);n-=len(d)
        except OSError:self.close_connection=True
casts,br=pychromecast.get_listed_chromecasts(friendly_names=[NAME]);
if not casts:sys.exit('device not found')
c=casts[0];c.wait(20)
s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.connect((c.cast_info.host,8009));ip=s.getsockname()[0];s.close()
srv=http.server.ThreadingHTTPServer((ip,0),H);srv.daemon_threads=True;threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://{ip}:{srv.server_address[1]}{KEY}';print('serving',url,flush=True)
mc=c.media_controller
def load(*a):
    mc.send_message({'type':'QUEUE_LOAD','repeatMode':'REPEAT_SINGLE','startIndex':0,'items':[{'autoplay':True,'preloadTime':20,'media':{'contentId':url,'contentType':'video/mp4','streamType':'BUFFERED','metadata':{'metadataType':0,'title':'A day at the ski resort'}}}]},inc_session_id=True)
for i in range(3):
    try:c.start_app('CC1AD845',timeout=20);break
    except Exception as e:print('launch failed, trying again:',e,flush=True);time.sleep(4)
time.sleep(2);load();last=None;t0=time.time()
while True:
    time.sleep(5)
    try:mc.update_status()
    except Exception as e:print('status:',e,flush=True);continue
    st=(c.app_display_name,mc.status.player_state,mc.status.idle_reason)
    if st!=last or time.time()-t0<40:print(time.strftime('%H:%M:%S'),*st,'at',mc.status.current_time,'of',mc.status.duration,flush=True)
    last=st
    if time.time()-t0>60 and c.app_id!='CC1AD845':print('another app took over, stopping',flush=True);break
srv.shutdown();br.stop_discovery()
