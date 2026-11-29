import json, pathlib, subprocess
root=pathlib.Path(__file__).parent
ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac'
items=[]
original=json.loads((root/'raw/no-preference-video.json').read_text())['path']
reduced=json.loads((root/'raw/reduce-video.json').read_text())['path']
with (root/'raw/frame-extraction.log').open('w') as log:
  for mode,video,times in [('normal',original,[1.04,1.12,1.16,1.20,1.28,1.48]),('reduced',reduced,[1.04,1.16,1.28])]:
    for time in times:
      file=f'images/native-{mode}-{time:.2f}.png'
      command=[ffmpeg,'-y','-loglevel','error','-ss',str(time),'-i',video,'-vf','crop=620:100:100:140','-frames:v','1',str(root/file)]
      status=subprocess.run(command,stdout=log,stderr=log).returncode
      items.append({'file':file,'video':str(pathlib.Path(video).relative_to(root)), 'time':time,'crop':'620:100:100:140','exit':status})
(root/'raw/native-frame-metadata.json').write_text(json.dumps(items,indent=2))
print(json.dumps(items))
