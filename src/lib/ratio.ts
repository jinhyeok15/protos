const common: [number, number][] = [
  [1, 1],
  [5, 4],
  [4, 3],
  [3, 2],
  [16, 10],
  [16, 9],
  [19.5, 9],
  [20, 9],
  [21, 9],
];

// Names a common ratio within 1%. Otherwise relates the long side to 1.
export function ratio(width: number, height: number) {
  const value = Math.max(width, height) / Math.min(width, height);
  const match = common.find(([a, b]) => Math.abs(value / (a / b) - 1) < 0.01);
  const [long, short] = match ?? [value.toFixed(2), 1];
  return width >= height ? `${long}:${short}` : `${short}:${long}`;
}
