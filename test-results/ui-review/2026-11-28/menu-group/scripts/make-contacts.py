from pathlib import Path
from PIL import Image,ImageDraw
import json,subprocess
root=Path(__file__).resolve().parents[1]
def sheet(items,out,columns=3,scale=.65):
 cells=[]
 for p,label in items:
  img=Image.open(root/p).convert('RGB');img=img.resize((int(img.width*scale),int(img.height*scale)))
  cell=Image.new('RGB',(img.width,img.height+30),'#fff');cell.paste(img,(0,30));ImageDraw.Draw(cell).text((8,8),label,fill='#000');cells.append(cell)
 width=max(x.width for x in cells);height=max(x.height for x in cells)
 result=Image.new('RGB',(width*columns,height*((len(cells)+columns-1)//columns)),'#ddd')
 for i,img in enumerate(cells):result.paste(img,((i%columns)*width,(i//columns)*height))
 result.save(root/out)
sheet([(f'artifacts/chromium-{s}.png',s) for s in ['grouped','standard','single','zero','dark-rtl','forced']], 'artifacts/contact-states.png')
sheet([(f'artifacts/{e}-hidden.png',f'{e}: hidden group stays visible') for e in ['chromium','firefox','webkit']], 'artifacts/contact-hidden.png')
sheet([(f'artifacts/chromium-{s}.png',s) for s in ['long-enlarged','long-rtl-short','resize']], 'artifacts/contact-boundaries.png',scale=.85)
ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1011/ffmpeg-mac'
v=json.loads((root/'artifacts/motion-analysis.json').read_text())
for run in v['runs']:
 mode=run['reducedMotion'];items=[]
 times=[.36,.40,.44,.48,.56,.85,1.05,1.12,1.20,1.32] if mode=='no-preference' else [.36,.40,.48,.85,1.05,1.12]
 for i,t in enumerate(times):
  path=f'artifacts/native-{mode}-{i}.png'
  ret=subprocess.run([ffmpeg,'-y','-ss',str(t),'-i',run['video'],'-frames:v','1',str(root/path)],capture_output=True)
  if ret.returncode:raise RuntimeError(ret.stderr.decode()[-1000:])
  items.append((path,f'{mode} native video t={t:.2f}s'))
 sheet(items,f'artifacts/contact-motion-{mode}.png',columns=5 if mode=='no-preference' else 3,scale=.6)
