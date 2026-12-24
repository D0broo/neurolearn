const next = (run: () => void) =>
  "requestIdleCallback" in window
    ? requestIdleCallback(run, { timeout: 700 })
    : setTimeout(run, 60);

// Run short steps between frames. A step returns false when the work is done.
export function whenIdle(step: () => boolean) {
  const loop = () => {
    if (step()) next(loop);
  };
  next(loop);
}

// Share the next frames between several long jobs, a few milliseconds in each.
// A step returns false when its job is done.
const jobs = new Set<() => boolean>();
let frame = 0;
function work() {
  frame = 0;
  const end = performance.now() + 8;
  while (jobs.size && performance.now() < end)
    for (const step of jobs) {
      if (!step()) jobs.delete(step);
      if (performance.now() > end) break;
    }
  if (jobs.size) frame ||= requestAnimationFrame(work);
}
export function inFrames(step: () => boolean) {
  jobs.add(step);
  frame ||= requestAnimationFrame(work);
  return () => {
    jobs.delete(step);
  };
}
export const saveData = () =>
  !!(navigator as { connection?: { saveData: boolean } }).connection?.saveData;
