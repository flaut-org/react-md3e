"""Deterministic stdlib PNG contact composition; no browser paint/cache in this evidence step."""
import json, struct, zlib, binascii
from pathlib import Path
root = Path(__file__).parent
font = {
'A':[14,17,17,31,17,17,17],'B':[30,17,17,30,17,17,30],'C':[14,17,16,16,16,17,14],
'D':[30,17,17,17,17,17,30],'E':[31,16,16,30,16,16,31],'F':[31,16,16,30,16,16,16],
'G':[14,17,16,23,17,17,15],'H':[17,17,17,31,17,17,17],'I':[14,4,4,4,4,4,14],
'J':[7,2,2,2,2,18,12],'K':[17,18,20,24,20,18,17],'L':[16,16,16,16,16,16,31],
'M':[17,27,21,21,17,17,17],'N':[17,25,21,19,17,17,17],'O':[14,17,17,17,17,17,14],
'P':[30,17,17,30,16,16,16],'Q':[14,17,17,17,21,18,13],'R':[30,17,17,30,20,18,17],
'S':[15,16,16,14,1,1,30],'T':[31,4,4,4,4,4,4],'U':[17,17,17,17,17,17,14],
'V':[17,17,17,17,17,10,4],'W':[17,17,17,21,21,21,10],'X':[17,17,10,4,10,17,17],
'Y':[17,17,10,4,4,4,4],'Z':[31,1,2,4,8,16,31],
'0':[14,17,19,21,25,17,14],'1':[4,12,4,4,4,4,14],'2':[14,17,1,2,4,8,31],
'3':[30,1,1,14,1,1,30],'4':[2,6,10,18,31,2,2],'5':[31,16,16,30,1,1,30],
'6':[14,16,16,30,17,17,14],'7':[31,1,2,4,8,8,8],'8':[14,17,17,14,17,17,14],
'9':[14,17,17,15,1,1,14],'.':[0,0,0,0,0,12,12],'-':[0,0,0,31,0,0,0],'=':[0,0,31,0,31,0,0],
' ':[0]*7
}
def png(path):
    data=path.read_bytes(); pos=8; payload=b''
    while pos<len(data):
        n=struct.unpack('>I',data[pos:pos+4])[0]; kind=data[pos+4:pos+8]; part=data[pos+8:pos+8+n];pos+=n+12
        if kind==b'IHDR': w,h,depth,color,*_=struct.unpack('>IIBBBBB',part)
        if kind==b'IDAT': payload+=part
    assert depth==8 and color in (2,6), (depth,color)
    channels=3 if color==2 else 4; stride=w*channels; raw=zlib.decompress(payload);rows=[]; prior=bytearray(stride)
    for y in range(h):
        f=raw[y*(stride+1)]; row=bytearray(raw[y*(stride+1)+1:(y+1)*(stride+1)])
        for x in range(stride):
            a=row[x-channels] if x>=channels else 0;b=prior[x];c=prior[x-channels] if x>=channels else 0
            if f==1: v=a
            elif f==2: v=b
            elif f==3: v=(a+b)//2
            elif f==4:
                p=a+b-c; pa=abs(p-a);pb=abs(p-b);pc=abs(p-c);v=a if pa<=pb and pa<=pc else b if pb<=pc else c
            else: v=0
            row[x]=(row[x]+v)&255
        rows.append(row);prior=row
    return w,h,channels,rows
def chunk(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',binascii.crc32(t+d)&0xffffffff)
def write(path,w,h,pixels):
    data=b''.join(b'\0'+pixels[y*w*3:(y+1)*w*3] for y in range(h))
    path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(data,9))+chunk(b'IEND',b''))
def text(pix,w,label,x,y):
    for letter in label.upper():
        for yy,bits in enumerate(font.get(letter,font[' '])):
            for xx in range(5):
                if bits&(1<<(4-xx)):
                    off=((y+yy)*w+x+xx)*3; pix[off:off+3]=b'\0\0\0'
        x+=6
frames=json.loads((root/'raw/accurate-native-frames.json').read_text())['frames']
for kind in ('native','focus-control','exit'):
    w=1170;h=1150;pixels=bytearray([225])*(w*h*3)
    text(pixels,w,'BOTTOMSHEET '+kind+' ACCURATE NATIVE FRAMES - SCALED',5,5)
    for row,browser in enumerate(('chromium','firefox','webkit')):
        items=[f for f in frames if f['kind']==kind and f['browser']==browser]
        for col,item in enumerate(items):
            x=col*195;y=24+row*375
            label=browser+' '+('NORMAL' if 'normal' in item['label'] else 'REDUCED' if 'reduced' in item['label'] else 'FOCUS=0' if kind=='focus-control' else 'DEFAULT')+' '+str(item['timeSeconds'])+'S'
            text(pixels,w,label,x+3,y)
            iw,ih,ch,rows=png(Path(item['path']))
            for yy in range(350):
                src=rows[yy*ih//350]
                for xx in range(195):
                    sx=xx*iw//195;off=((y+15+yy)*w+x+xx)*3;pixels[off:off+3]=src[sx*ch:sx*ch+3]
    write(root/'images'/('raster-'+kind+'-contact.png'),w,h,pixels)
print('Wrote three deterministic raster contacts from accurate decoded PNG frames.')
