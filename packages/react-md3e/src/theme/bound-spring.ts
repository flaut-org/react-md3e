export function boundSpring(easing: string) {
  const stops = easing.slice(7, -1).split(', ');
  const bounded: string[] = [];
  let previousValue = 0;
  let previousTime = 0;

  for (const [index, stop] of stops.entries()) {
    const [value, time = index === 0 ? 0 : 100] = stop.split(' ').map(parseFloat) as [number, number?];

    if ((previousValue - 1) * (value - 1) < 0) {
      const crossing = previousTime + ((1 - previousValue) * (time - previousTime)) / (value - previousValue);

      bounded.push(`1 ${Number(crossing.toFixed(5))}%`);
    }

    if (value <= 1) {
      bounded.push(stop);
    }

    previousValue = value;
    previousTime = time;
  }

  return `linear(${bounded.join(', ')})`;
}
