from pathlib import Path
import zipfile,json,hashlib
root=Path(__file__).parent
canonical=root.parent.parent/'canonical-comparison/output'
cases={'ND-001':'src-components-navigation--40f26-tached-to-the-viewport-edge-chromium-light','ND-002':'src-components-navigation--f590a--edge-constraints-and-focus-chromium-light'}
summary={}
for name,slug in cases.items():
    path=canonical/slug/'trace.zip'
    out=root/name
    out.mkdir(exist_ok=True)
    with zipfile.ZipFile(path) as z:
        details={}
        for f in z.namelist():
            if f.endswith('.trace'):
                raw=z.read(f)
                (out/f).write_bytes(raw)
                lines=[json.loads(x) for x in raw.splitlines() if x]
                events=[x for x in lines if x.get('type')=='context-options']
                starts={x['callId']:x for x in lines if x.get('type')=='before'}
                calls=[]
                for e in lines:
                    if e.get('type')=='after' and e.get('callId') in starts:
                        b=starts[e['callId']]
                        calls.append({'id':e['callId'],'start':b.get('startTime'),'end':e.get('endTime'),'duration':e.get('endTime',0)-b.get('startTime',0),'class':b.get('class'),'method':b.get('method'),'apiName':b.get('apiName'),'params':b.get('params'),'error':e.get('error'),'result':e.get('result')})
                screen=[x for x in lines if x.get('type')=='screencast-frame']
                details[f]={'metadata':events,'calls':calls,'screencast':screen,'otherTypes':sorted(set(x.get('type','') for x in lines)),'sha256':hashlib.sha256(raw).hexdigest()}
            if f.startswith('src/'):
                raw=z.read(f)
                details.setdefault('sources',[]).append({'name':f,'sha256':hashlib.sha256(raw).hexdigest(),'length':len(raw)})
                (out/'src').mkdir(exist_ok=True)
                (out/f).write_bytes(raw)
            if f.startswith('attachments/') and z.getinfo(f).file_size<300:
                raw=z.read(f)
                try:
                    value=json.loads(raw)
                    details.setdefault('smallAttachments',[]).append({'name':f,'value':value})
                except Exception:
                    pass
        summary[name]=details
(root/'trace-analysis-v1.json').write_text(json.dumps(summary,indent=2))
for name,details in summary.items():
    print(name)
    for key,val in details.items():
        if isinstance(val,dict) and 'calls' in val:
            print(key,'metadata',val['metadata'],'types',val['otherTypes'])
            for c in val['calls']:
                param=c.get('params') or {}
                clean={**c,'params':{k:(str(v)[:120] if k=='expression' else v) for k,v in param.items()},'result':str(c.get('result'))[:100]}
                print(json.dumps(clean))
        elif key=='smallAttachments':
            print(key,val)
