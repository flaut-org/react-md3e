/**
 * Independent endpoint oracle for the requested m3e flat spinner.
 * CircularProgressIndicatorElement.ts, revision 10b8db2fcd0686e2b9c6753616194275fa50bdc8:
 * https://github.com/matraic/m3e/blob/10b8db2fcd0686e2b9c6753616194275fa50bdc8/packages/web/src/progress-indicator/CircularProgressIndicatorElement.ts
 * Two clipped arcs rotate 265 → 130 → 265 degrees, alternating the moving endpoint.
 * The 135-degree half-cycle winding cancels the resting endpoint's relative rotation.
 * This oracle expresses their resulting absolute endpoints, not the library CSS keyframes.
 */
export function flatReference(timeMs: number) {
  const cycle = Math.floor(timeMs / 1333);
  const position = (timeMs % 1333) / 1333;
  const growing = position < 0.5;
  const progress = growing ? position * 2 : position * 2 - 1;
  const coordinate = (t: number, first: number, second: number) =>
    3 * (1 - t) ** 2 * t * first + 3 * (1 - t) * t ** 2 * second + t ** 3;
  let low = 0;
  let high = 1;

  // Solve x(t) for the independently specified cubic-bezier(.4,0,.2,1).
  for (let index = 0; index < 40; index += 1) {
    const parameter = (low + high) / 2;

    if (coordinate(parameter, 0.4, 0.2) < progress) {
      low = parameter;
    } else {
      high = parameter;
    }
  }

  const easing = coordinate((low + high) / 2, 0, 1);
  const carrier = (timeMs * 306) / 1333;
  const base = carrier + cycle * 270;

  return {
    tail: base - 5 + (growing ? 0 : 270 * easing),
    head: base + 5 + (growing ? 270 * easing : 270),
    sweep: growing ? 10 + 270 * easing : 280 - 270 * easing,
  };
}
