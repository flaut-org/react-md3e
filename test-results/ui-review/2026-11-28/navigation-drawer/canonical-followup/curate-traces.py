from pathlib import Path
import json,zipfile,hashlib
root=Path(__file__).parent
analysis=json.loads((root/'trace-analysis-v1.json').read_text())
canonical=root.parent.parent/'canonical-comparison/output'
slugs={'ND-001':'src-components-navigation--40f26-tached-to-the-viewport-edge-chromium-light','ND-002':'src-components-navigation--f590a--edge-constraints-and-focus-chromium-light'}
result={}
for name,data in analysis.items():
    trace=data['1-trace.trace']
    methods={'click','keyboardPress','screenshot','evaluateExpressionHandle','clockSetFixedTime'}
    calls=[{k:c.get(k) for k in ['id','start','end','duration','class','method','params','error']} for c in trace['calls'] if c['method'] in methods]
    for call in calls:
        if call['method']=='evaluateExpressionHandle':
            call['params']={'purpose':'original recordMotion arm; selectors drawer/backdrop; maxFrames 600'}
    rec=next(c for c in calls if c['method']=='evaluateExpressionHandle')
    selected=[x for x in trace['screencast'] if x['timestamp']>=rec['start']-30]
    wanted=selected[:8]+selected[-2:]
    unique={x['file']:x for x in wanted}
    extracted=[]
    with zipfile.ZipFile(canonical/slugs[name]/'trace.zip') as z:
        for index,frame in enumerate(unique.values()):
            filename=f'trace-frame-{index:02}.jpeg'
            payload=z.read(frame['file'])
            (root/name/filename).write_bytes(payload)
            extracted.append({**frame,'localPath':f'{name}/{filename}','sha256':hashlib.sha256(payload).hexdigest()})
        identities=[]
        for src in data['sources']:
            text=z.read(src['name']).decode('utf8')
            candidate=None
            if "test('[ND-001]" in text: candidate='packages/react-md3e/src/components/navigation-drawer/tests/navigation-drawer.quality.spec.ts'
            elif 'export async function recordMotion' in text: candidate='packages/react-md3e/tests/browser/ui-quality/motion.ts'
            elif 'export function expectSpatialConstraints' in text: candidate='packages/react-md3e/tests/browser/ui-quality/spatial.ts'
            elif 'export async function openStory' in text: candidate='packages/react-md3e/tests/browser/ui-quality/storybook.ts'
            workspace=(root.parents[4]/candidate) if candidate else None
            identities.append({**src,'candidate':candidate,'workspaceExists':bool(workspace and workspace.exists()),'matchesWorkspace':bool(workspace and workspace.exists() and hashlib.sha256(workspace.read_bytes()).hexdigest()==src['sha256'])})
    result[name]={'metadata':trace['metadata'],'environment':data.get('smallAttachments'),'relevantCalls':calls,'sourceIdentity':identities,'traceFrames':extracted}
(root/'trace-curated-v1.json').write_text(json.dumps(result,indent=2))
print(json.dumps({k:{'sources':v['sourceIdentity'],'calls':v['relevantCalls'],'frameCount':len(v['traceFrames'])} for k,v in result.items()},indent=2))
