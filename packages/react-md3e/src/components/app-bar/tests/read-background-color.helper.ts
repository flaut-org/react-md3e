/** Normalize equivalent rgb()/color(srgb) serialization to the actual opaque sRGB channels. */
export function readBackgroundColor(node: HTMLElement) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d')!;

  canvas.width = 1;
  canvas.height = 1;
  context.fillStyle = getComputedStyle(node).backgroundColor;
  context.fillRect(0, 0, 1, 1);

  const channels = context.getImageData(0, 0, 1, 1).data;

  return `rgb(${channels[0]}, ${channels[1]}, ${channels[2]})`;
}
