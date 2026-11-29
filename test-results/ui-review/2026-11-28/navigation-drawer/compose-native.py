from PIL import Image,ImageDraw
from pathlib import Path
import json
root=Path(__file__).parent
data=json.loads((root/'native-frames-v1/manifest.json').read_text())
times=[.50,.62,.74,.86,1.10,1.58,1.66,1.74]
for engine in ['chromium','firefox','webkit']:
    labels=list(dict.fromkeys(x['label'] for x in data if x['label'].startswith(engine+'-')))
    sheet=Image.new('RGB',(8*240,4*270+60),'white')
    draw=ImageDraw.Draw(sheet)
    draw.text((8,8),f'{engine}: native video frames, top 360px crop; columns are video seconds. No clock fixture / no screenshot during recording.',fill='black')
    for row,label in enumerate(labels):
        y=row*270+40
        draw.text((8,y),label,fill='black')
        for col,time in enumerate(times):
            x=col*240
            found=next(z for z in data if z['label']==label and z['time']==time)
            im=Image.open(root/found['path']).convert('RGB')
            im=im.crop((0,0,im.width,min(im.height,360)))
            im.thumbnail((236,222))
            sheet.paste(im,(x+2,y+32))
            draw.text((x+4,y+18),f'{time:.2f}s',fill='black')
    sheet.save(root/f'native-frames-v1/{engine}-contact.png')
