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
export const saveData = () =>
  !!(navigator as { connection?: { saveData: boolean } }).connection?.saveData;
