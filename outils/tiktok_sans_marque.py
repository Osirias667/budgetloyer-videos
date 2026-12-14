import re, sys, os, shutil, subprocess, json, asyncio, base64, functools, threading, http.server
"""Version TikTok sans marque d'un épisode de Mamie Jo (comptes TikTok perso, décision du 14 déc. 2026).
Usage : python3 outils/tiktok_sans_marque.py <dossier source de l'épisode, ex. series/mamie-jo/ep09> <vidéo finale avec marque .mp4> <sortie .mp4>
Retire la scène 'brand' (coupe vidéo et audio entre son début et le début de la scène 'end'), re-rend la scène 'end'
sans la pastille BudgetLoyer.com (l'iris s'ouvre alors depuis la scène 'pay'), puis assemble avec ffmpeg (fondus audio de 40 ms).
Exige : playwright (python), Google Chrome ou Chromium, ffmpeg. Vérifier ensuite quelques images (jonction et fin)."""
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME=next((p for p in ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'] if os.path.exists(p)), None)
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
from playwright.async_api import async_playwright
FPS=24
def prep(src):
    import tempfile; w=tempfile.mkdtemp()+'/ep'
    shutil.copytree(src, w)
    for f in os.listdir(f'{REPO}/series/mamie-jo/ep08/fonts'):
        if f.endswith('.ttf') and not os.path.exists(f'{w}/fonts/{f}'): shutil.copy(f'{REPO}/series/mamie-jo/ep08/fonts/{f}', f'{w}/fonts/{f}')
    js=open(f'{w}/main.js',encoding='utf-8').read()
    m=re.search(r"\['brand', ([\d.]+), ([\d.]+)\], ", js); bs, be = float(m[1]), float(m[2])
    js=js.replace(m[0],'',1)
    n=js.count('if (b > 0) {'); assert n==1, (ep,n)
    js=js.replace('if (b > 0) {','if (false) {',1)
    open(f'{w}/main.js','w',encoding='utf-8').write(js)
    return w, bs, be
async def frames(w, i0, i1):
    import random; port=random.randint(20000,40000)
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(http.server.SimpleHTTPRequestHandler,directory=w))
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    d=f'{w}/fr'; os.makedirs(d,exist_ok=True)
    async with async_playwright() as p:
        b=await (p.chromium.launch(executable_path=CHROME) if CHROME else p.chromium.launch()); pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'http://127.0.0.1:{port}/index.html'); await pg.wait_for_function('window.READY===true',timeout=60000)
        for i in range(i0,i1):
            u=await pg.evaluate(f"(()=>{{window.render({i}/{FPS});return document.getElementById('c').toDataURL('image/jpeg',.95)}})()")
            open(f'{d}/{i:05d}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
        await b.close()
    srv.shutdown(); return d
def run(epdir, src, out):
    w,bs,be=prep(epdir)
    nf=int(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',src]).strip().rstrip(b','))
    hb=round(bs*FPS); ie=round(be*FPS)
    d=asyncio.run(frames(w,ie,nf))
    fc=(f"[0:v]trim=end_frame={hb},setpts=PTS-STARTPTS[v0];[1:v]setpts=PTS-STARTPTS[v1];[v0][v1]concat=n=2:v=1:a=0,format=yuv420p[v];"
        f"[0:a]atrim=0:{hb/FPS},asetpts=PTS-STARTPTS,afade=t=out:st={hb/FPS-0.04}:d=0.04[a0];"
        f"[0:a]atrim={ie/FPS}:{nf/FPS},asetpts=PTS-STARTPTS,afade=t=in:d=0.04[a1];[a0][a1]concat=n=2:v=0:a=1[a]")
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',src,'-framerate',str(FPS),'-start_number',str(ie),'-i',f'{d}/%05d.jpg',
        '-filter_complex',fc,'-map','[v]','-map','[a]','-r',str(FPS),'-c:v','libx264','-preset','veryfast','-crf','18','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out],check=True)
    print(epdir, 'brand', bs, be, 'frames', nf, '->', out, flush=True)
if __name__=='__main__': run(*sys.argv[1:4])
