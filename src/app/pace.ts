// A slow computer draws a moving surface with larger tiles.
// The full surface returns as soon as the movement stops.
const limit = 8,
  pause = 240;
export function makePace(redraw: () => void) {
  let cost = 0,
    last = -pause,
    timer: ReturnType<typeof setTimeout>;
  return (draw: (rough: boolean) => void) => {
    const start = performance.now(),
      rough = cost > limit && start - last < pause;
    draw(rough);
    last = performance.now();
    // Larger tiles take about a third of the time.
    cost += ((last - start) * (rough ? 3 : 1) - cost) * 0.3;
    clearTimeout(timer);
    if (rough) timer = setTimeout(redraw, pause + 10);
  };
}
export const every = <T>(list: T[], step: number) =>
  list.filter((_, i) => i % step === 0 || i === list.length - 1);
