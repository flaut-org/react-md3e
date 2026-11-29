from pathlib import Path
import json,subprocess
root=Path(__file__).resolve().parents[1]
ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac'
v=json.loads((root/'artifacts/motion-analysis.json').read_text())
frames=[]
for run in v['runs']:
 mode=run['reducedMotion']
 times=[.76,.80,.84,.88,.94,1.08,1.42,1.48,1.54,1.62] if mode=='no-preference' else [.76,.80,.88,1.08,1.42,1.48]
 for i,t in enumerate(times):
  path=f'artifacts/native-{mode}-{i}.png'
  ret=subprocess.run([ffmpeg,'-y','-ss',str(t),'-i',run['video'],'-frames:v','1',str(root/path)],capture_output=True)
  if ret.returncode:raise RuntimeError(ret.stderr.decode()[-1000:])
  frames.append({'path':path,'label':f'{mode} native video t={t:.2f}s','mode':mode,'time':t})
(root/'artifacts/native-frame-index.json').write_text(json.dumps(frames,indent=2))
