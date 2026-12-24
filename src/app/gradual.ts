import { useEffect, useState } from "react";

// Long lists of formulas appear a few items per frame, so that no single frame
// has to lay out all of them.
export function useGradual(total: number, step: number) {
  const [shown, show] = useState(step);
  useEffect(() => {
    if (shown >= total) return;
    const frame = requestAnimationFrame(() => show(shown + step));
    return () => cancelAnimationFrame(frame);
  }, [shown, total, step]);
  return shown;
}
export const firstOf = <T>(lists: T[][], count: number) =>
  lists.map((list) => {
    const part = list.slice(0, Math.max(0, count));
    count -= list.length;
    return part;
  });
