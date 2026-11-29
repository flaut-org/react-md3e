from pathlib import Path
import subprocess,json
from PIL import Image,ImageDraw
root=Path(__file__).parent
ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac'
frames=root/'native-frames';frames.mkdir(exist_ok=True)
items=[]
names=['chromium-expressive-no-preference','chromium-expressive-reduce','chromium-standard-no-preference','chromium-standard-reduce','firefox-expressive-no-preference','firefox-expressive-reduce','webkit-expressive-no-preference','webkit-expressive-reduce','control-chromium-primary-no-preference','control-chromium-primary-reduce','control-chromium-secondary-no-preference','control-chromium-secondary-reduce','control-firefox-secondary-no-preference','control-firefox-secondary-reduce','control-webkit-secondary-no-preference','control-webkit-secondary-reduce']
for name in names:
    times=[.80,.90,1.05,1.20] if name.startswith('chromium') or name.startswith('control-chromium') else [.95,1.05,1.18,1.32]
    if 'no-preference' not in name:
        times=[.75,.85,1.00,1.25] if 'chromium' in name else [.85,1.00,1.15,1.35]
    sheet=Image.new('RGB',(1600,980),'#ddd');draw=ImageDraw.Draw(sheet)
    paths=[]
    for index,t in enumerate(times):
        path=frames/f'{name}-{t:.2f}.png'
        subprocess.run([ffmpeg,'-hide_banner','-loglevel','error','-ss',str(t),'-i',str(root/'videos'/f'{name}.webm'),'-frames:v','1','-y',str(path)],check=True)
        img=Image.open(path).convert('RGB');x=(index%2)*800;y=(index//2)*490
        sheet.paste(img,(x,y+30));draw.text((x+8,y+8),f'{name} | native t={t:.2f}s',fill='black');paths.append(str(path.relative_to(root)))
    contact=root/'images'/f'native-{name}-contact.png';sheet.save(contact)
    items.append({'video':f'videos/{name}.webm','frames':paths,'contact':str(contact.relative_to(root))})
(root/'raw/native-frame-index.json').write_text(json.dumps(items,indent=2))
print(f'{len(items)} native video contact sheets generated')
