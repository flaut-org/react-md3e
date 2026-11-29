from PIL import Image, ImageDraw
from pathlib import Path
import json

root = Path(__file__).resolve().parent
manifest = json.loads((root / 'native-frames/manifest.json').read_text())
for group in manifest:
    sheet = Image.new('RGB', (1260, 1272), '#eeeeee')
    draw = ImageDraw.Draw(sheet)
    for i, frame in enumerate(group['frames']):
        x = (i % 3) * 420
        y = (i // 3) * 424
        draw.text((x + 8, y + 4), f"{group['key']} {frame['direction']} +{frame['relativeActionMs']}ms", fill='black')
        draw.text((x + 8, y + 17), f"native video seek {frame['time']:.3f}s (approx. action offset)", fill='black')
        source = Image.open(root / 'native-frames' / frame['name']).convert('RGB')
        sheet.paste(source.crop((0, 0, 420, 390)), (x, y + 34))
    sheet.save(root / 'images' / f"native-{group['key']}-contact.png")

results = json.loads((root / 'raw/supplemental-results.json').read_text())
for issue in ['non-native-trigger', 'custom-id-name']:
    sheet = Image.new('RGB', (1000, 670), 'white')
    draw = ImageDraw.Draw(sheet)
    draw.text((16, 12), 'Collapsible independent QA | ' + issue + ' | HEAD 7d51532', fill='black')
    draw.text((16, 28), 'Actual component screenshots with labels from retained DOM, input-event and ARIA snapshots.', fill='black')
    for row, engine in enumerate(['chromium', 'firefox', 'webkit']):
        y = 60 + row * 200
        data = next(x for x in results['investigations'] if x['engine'] == engine and x['kind'] == 'trigger-controls')
        if issue == 'non-native-trigger':
            result = next(x for x in data['activation'] if x['id'] == 'span')
            native = next(x for x in data['activation'] if x['id'] == 'function-native')
            base = next(x for x in data['activation'] if x['id'] == 'base-span')
            filename = f'{engine}-span-keyboard-control.png'
            lines = [f"{engine}: intrinsic span and forwarding-function div", f"Library after Enter: {result['enter']}; after Space: {result['space']}; role: none", 'Pointer click opens; focus and ref forwarding succeed.', f"Native function control: Enter={native['enter']}, Space={native['space']}", f"Base UI nativeButton=false: Enter={base['enter']}, Space={base['space']}; role=button", 'axe: aria-allowed-attr on span/div triggers (expanded without button role)']
        else:
            result = next(x for x in data['activation'] if x['id'] == 'custom')
            filename = f'{engine}-custom-id-linkage.png'
            lines = [f'{engine}: accepted consumer trigger id', f"Actual trigger id: {result['dom']['id']}", f"Panel aria-labelledby: {result['dom']['panelLabelledby']}", 'Referenced naming element exists: false', 'Accessible snapshot: region without name', 'Generated id / explicit panel label controls retain their names.']
        img = Image.open(root / 'images' / filename).convert('RGB')
        sheet.paste(img, (16, y))
        for i, text in enumerate(lines):
            draw.text((650, y + i * 20), text, fill='black')
    sheet.save(root / 'images' / f'finding-{issue}-contact.png')
