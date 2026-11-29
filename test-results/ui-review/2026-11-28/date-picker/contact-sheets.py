from PIL import Image, ImageDraw
from pathlib import Path
root=Path(__file__).parent
groups={
  'native-normal-contact.png':[f'native-frames/normal-{t}.png' for t in ['0.48','0.56','0.64','0.72','0.88','1.05']],
  'native-reduced-contact.png':[f'native-frames/reduced-{t}.png' for t in ['0.48','0.56','0.64','0.72','0.88','1.05']],
  'native-mode-exit-contact.png':[f'native-frames/{m}-{t}.png' for m in ['normal','reduced'] for t in ['1.72','1.88','3.38']],
  'integration-contact.png':['nested-docked.png','constrained-docked.png','firefox-modal.png','webkit-modal.png','boundary.png','production-next.png'],
}
for name,files in groups.items():
  sheet=Image.new('RGB',(1280,3*477),'#e5e5e5');d=ImageDraw.Draw(sheet)
  for i,file in enumerate(files):
    im=Image.open(root/file).convert('RGB');im.thumbnail((640,450));x=(i%2)*640;y=(i//2)*477
    sheet.paste(im,(x+(640-im.width)//2,y+25));d.text((x+8,y+6),file,fill='black')
  sheet.save(root/name)
print('4 diagnostic contact sheets')
