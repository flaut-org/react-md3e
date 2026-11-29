import json,pathlib,subprocess,re,datetime
root=pathlib.Path(__file__).parent
ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac'
video=json.loads((root/'raw/chromium-no-preference-control-video.json').read_text())['path']
metadata=subprocess.run([ffmpeg,'-i',video],capture_output=True,text=True).stderr
created=datetime.datetime.fromisoformat(re.search(r'creation_time\s*:\s*(\S+)',metadata).group(1).replace('Z','+00:00'))
motions=json.loads((root/'raw/investigation-results.json').read_text())['motions']
items=[]
with (root/'raw/variant-frame-extraction.log').open('w') as log:
  log.write(metadata)
  for motion in motions:
    if motion['engine']!='chromium' or motion['reduced']!='no-preference' or motion['id']=='pair':continue
    group=motion['id']
    start=datetime.datetime.fromisoformat(motion['started']['at'].replace('Z','+00:00'))
    rect=json.loads((root/f'raw/chromium-no-preference-{group}-motion-control.json').read_text())['frames'][0]['elements']['group']
    crop=f"340:75:12:{int(rect['y'])-8}"
    for i,offset in enumerate([.1,.4]):
      time=(start-created).total_seconds()+offset
      file=f'images/native-{group}-{i}.png'
      result=subprocess.run([ffmpeg,'-y','-loglevel','error','-ss',str(time),'-i',video,'-vf',f'crop={crop}','-frames:v','1',str(root/file)],stdout=log,stderr=log)
      items.append({'file':file,'video':str(pathlib.Path(video).relative_to(root)),'nativeSeek':time,'clickStartWall':motion['started']['at'],'offsetFromRecorderActionStart':offset,'crop':crop,'exit':result.returncode})
(root/'raw/native-variant-frame-metadata.json').write_text(json.dumps(items,indent=2))
print(json.dumps(items))
