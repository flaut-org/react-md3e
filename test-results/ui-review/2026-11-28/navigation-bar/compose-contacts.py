from PIL import Image,ImageDraw
from pathlib import Path
import json
base=Path('test-results/ui-review/2026-11-28/navigation-bar')
manifest=json.loads((base/'native-frames-manifest.json').read_text())
for engine in ['chromium','firefox','webkit']:
 for mode in ['normal','reduced']:
  rows=[r for r in manifest if r.get('browser')==engine and r.get('mode')==mode and not r.get('error')]
  sheet=Image.new('RGB',(1600,130*8),'white');draw=ImageDraw.Draw(sheet)
  for idx,row in enumerate(rows):
   im=Image.open(row['path']);crop=im.crop((0,82,800,190));x=(idx%2)*800;y=(idx//2)*130;sheet.paste(crop,(x,y+20));draw.text((x+8,y+3),f"{engine} {mode}; native video {row['time']:.2f}s",fill='black')
  sheet.save(base/f'artifacts/{engine}-{mode}-native-contact.png')
for engine in ['chromium','firefox','webkit']:
 names=['storybook-flexible','baseline320','text2top','text2inline','darkRtl','keyboard-focus','dialog-integration','forced-colors']
 sheet=Image.new('RGB',(1600,410*4),'white');draw=ImageDraw.Draw(sheet)
 for idx,name in enumerate(names):
  im=Image.open(base/f'artifacts/{engine}-{name}.png');im.thumbnail((790,380));x=(idx%2)*800;y=(idx//2)*410;sheet.paste(im,(x,y+23));draw.text((x+8,y+4),f'{engine}: {name}',fill='black')
 sheet.save(base/f'artifacts/{engine}-static-contact.png')
sheet=Image.new('RGB',(1200,375*3),'white');draw=ImageDraw.Draw(sheet)
for idx,(engine,scenario) in enumerate([(e,s) for e in ['chromium','firefox','webkit'] for s in ['inline-long-rtl','auto-five-scaled']]):
 for col,suffix in enumerate(['home-unreachable','safe-center-control']):
  im=Image.open(base/f'artifacts/{engine}-{scenario}-{suffix}.png');crop=im.crop((0,20,im.width,270));crop.thumbnail((590,320));x=col*600;y=idx*375;sheet.paste(crop,(x,y+35));draw.text((x+8,y+4),f'{engine}: {scenario}: {suffix}',fill='black')
# 6 cases, retain sufficient canvas height.
sheet2=Image.new('RGB',(1200,375*6),'white');draw2=ImageDraw.Draw(sheet2)
for idx,(engine,scenario) in enumerate([(e,s) for e in ['chromium','firefox','webkit'] for s in ['inline-long-rtl','auto-five-scaled']]):
 for col,suffix in enumerate(['home-unreachable','safe-center-control']):
  im=Image.open(base/f'artifacts/{engine}-{scenario}-{suffix}.png');crop=im.crop((0,20,im.width,270));x=col*600;y=idx*375;sheet2.paste(crop,(x,y+35));draw2.text((x+8,y+4),f'{engine}: {scenario}: {suffix}',fill='black')
sheet2.save(base/'artifacts/overflow-comparison-contact.png')
