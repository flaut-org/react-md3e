import json,subprocess,os
out='test-results/ui-review/2026-11-28/side-sheet'
f=json.load(open(out+'/focus-motion-controls.json'))['runs']
clips=[(r['engine']+('-nofocus' if r['noFocus'] else '-focus'),r['video']) for r in f if r['engine'] in ['chromium','webkit']]
clips.append(('chromium-left',json.load(open(out+'/motion-results.json'))['runs'][1]['video']))
labels=[]
for name,video in clips:
 for sec in [.55,.75,.95,1.15]:
  dest=f'{out}/native-{name}-{str(sec).replace(".","")}.png'
  subprocess.run(['/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac','-loglevel','error','-i',video,'-ss',str(sec),'-frames:v','1',dest,'-y'],check=True)
  labels.append((name,sec,dest))
json.dump({'frames':[p for _,_,p in labels],'labels':[{'name':n,'time':t,'path':p} for n,t,p in labels]},open(out+'/native-frame-manifest.json','w'),indent=2)
