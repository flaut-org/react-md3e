from pathlib import Path
from PIL import Image, ImageDraw
import subprocess, json, shutil
root=Path('test-results/ui-review/2026-11-28/tooltip/motion')
ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac'
manifest=[]
for folder in sorted(x for x in root.iterdir() if x.is_dir()):
    clips=list(folder.glob('*.webm'))
    if not clips: continue
    raw=folder/'native-frames'
    raw.mkdir(exist_ok=True)
    proc=subprocess.run([ffmpeg,'-hide_banner','-loglevel','error','-i',str(clips[0]),str(raw/'frame-%03d.png')],capture_output=True,text=True)
    if proc.returncode:
        manifest.append({'folder':str(folder),'error':proc.stderr});continue
    frames=sorted(raw.glob('frame-*.png'))
    indices=sorted(set(min(len(frames)-1,max(0,int(len(frames)*f))) for f in [.17,.23,.27,.31,.36,.58,.66,.73]))
    sheet=Image.new('RGB',(1280,528),'white')
    draw=ImageDraw.Draw(sheet)
    selected=[]
    for i,index in enumerate(indices):
        im=Image.open(frames[index]).convert('RGB').resize((320,240))
        col,row=i%4,i//4
        sheet.paste(im,(col*320,row*264+24))
        draw.text((col*320+4,row*264+4),f'Native frame {index+1}/{len(frames)}',fill='black')
        selected.append(str(frames[index]))
    file=folder/'native-contact-sheet.png'
    sheet.save(file)
    for f in frames:
        if str(f) not in selected:f.unlink()
    manifest.append({'folder':str(folder),'clip':str(clips[0]),'nativeFrameCount':len(frames),'selected':selected,'contactSheet':str(file)})
Path('test-results/ui-review/2026-11-28/tooltip/native-frames-manifest.json').write_text(json.dumps(manifest,indent=2))
