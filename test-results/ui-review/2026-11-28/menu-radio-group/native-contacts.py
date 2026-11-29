import json
import pathlib
import subprocess
from PIL import Image, ImageDraw

root = pathlib.Path(__file__).parent
data = json.loads((root / 'controls-v2.json').read_text())
ffmpeg = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac'
metadata = []
for item in data['motion']:
    frame_dir = root / 'native-frames' / item['id']
    frame_dir.mkdir(parents=True, exist_ok=True)
    command = [ffmpeg, '-y', '-i', item['videoPath'], str(frame_dir / 'frame-%03d.png')]
    result = subprocess.run(command, capture_output=True, text=True)
    (frame_dir / 'decode.log').write_text(result.stderr)
    if result.returncode:
        raise RuntimeError(result.stderr)
    frames = sorted(frame_dir.glob('frame-*.png'))
    # Unaltered native crops, labelled by actual 25fps index. No synthetic interpolation.
    indices = list(range(12, min(len(frames), 64), 3))
    width, height = 242, 374
    contact = Image.new('RGB', (width * 5, height * ((len(indices) + 4) // 5)), '#ffffff')
    draw = ImageDraw.Draw(contact)
    for n, index in enumerate(indices):
        frame = Image.open(frames[index]).convert('RGB')
        crop = frame.crop((12, 94, 244, 448))
        x, y = (n % 5) * width, (n // 5) * height
        draw.text((x + 4, y + 2), f"{item['id']} f{index} t={index / 25:.2f}s", fill='#000000')
        contact.paste(crop, (x + 4, y + 18))
    output = root / 'images' / f"native-{item['id']}-contact.png"
    contact.save(output)
    metadata.append({'id': item['id'], 'fps': 25, 'nativeFrameCount': len(frames), 'contactFrames': indices, 'contact': str(output.relative_to(pathlib.Path.cwd()))})
(root / 'native-frame-metadata.json').write_text(json.dumps(metadata, indent=2))
