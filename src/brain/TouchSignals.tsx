import { useEffect, useRef } from "react";
import { useApp } from "../app/model";
import { pixelCap, usePrefs, useQuietMotion } from "../app/preferences";
import { veins } from "./Puzzle";

const svg = "http://www.w3.org/2000/svg";
function measured(d: string) {
  const path = document.createElementNS(svg, "path");
  path.setAttribute("d", d);
  return { path: new Path2D(d), unit: path.getTotalLength() / 100 };
}
const side = (index: number) =>
  veins(index).map(({ line, fork, node }, k) => ({
    left: index * 300,
    line: measured(line),
    fork: measured(fork),
    node: node.split(" ").map(Number),
    delay: k * 0.831,
    period: 3.2 + (k % 4) * 0.75,
    lineDelay: k * 0.77,
    forkDelay: k * 0.77 - 0.94,
  }));

function ease(x: number) {
  let u = x;
  for (let i = 0; i < 5; i++) {
    const v = 1 - u;
    const slope = 1.26 * v * v + 0.96 * v * u + 1.26 * u * u;
    u -= (1.26 * v * v * u + 1.74 * v * u * u + u * u * u - x) / slope;
  }
  return u * u * (3 - 2 * u);
}
function sheet(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return { canvas, c: canvas.getContext("2d")! };
}
// The light around a fork never changes, so blur it once.
function halo() {
  const { canvas, c } = sheet(96, 96);
  c.shadowColor = "#07c0ff";
  c.shadowBlur = 20;
  c.fillRect(42.4, 42.4, 11.2, 11.2);
  return canvas;
}

export function TouchSignals({ school }: { school: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const quiet = useQuietMotion();
  const quality = usePrefs((p) => p.quality);
  const covered = useApp((s) => !!s.panel);
  const clock = useRef(0);
  useEffect(() => {
    const canvas = ref.current!,
      c = canvas.getContext("2d")!;
    const branches = [...side(0), ...side(1)];
    const light = halo();
    // Blurring one shared half-size layer replaces a filter on each moving spark.
    const sparks = sheet(300, 150),
      near = sheet(300, 150),
      far = sheet(300, 150);
    sparks.c.lineCap = "round";
    sparks.c.strokeStyle = "#b5ffff";
    near.c.shadowColor = "#00d5ff";
    near.c.shadowBlur = 3;
    far.c.shadowColor = "#0073e1";
    far.c.shadowBlur = 6;
    let frame = 0,
      last = 0,
      sx = 1,
      sy = 1;
    function place(
      target: CanvasRenderingContext2D,
      b: (typeof branches)[number],
      t: number,
      x: number,
      y: number,
    ) {
      target.setTransform(x, 0, 0, y, 0, 0);
      target.translate(b.left, 0);
      if (quiet) return;
      const turn = ((t + b.delay) / b.period) % 2;
      const p = ease(turn > 1 ? 2 - turn : turn);
      target.translate(150, 150);
      target.rotate(((13 * p - 6) * Math.PI) / 180);
      target.scale(0.96 + 0.08 * p, 1.03 - 0.08 * p);
      target.translate(-150, -150);
    }
    function spark(
      target: CanvasRenderingContext2D,
      { path, unit }: ReturnType<typeof measured>,
      t: number,
    ) {
      target.lineWidth = 5;
      target.setLineDash([6 * unit, 108 * unit]);
      target.lineDashOffset = t < 0 ? 0 : (14 - 114 * ((t / 2.34) % 1)) * unit;
      target.stroke(path);
    }
    function draw(t: number) {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.setTransform(sx, 0, 0, sy, 0, 0);
      c.setLineDash([]);
      c.lineCap = "butt";
      if (!school) {
        c.globalAlpha = 0.25;
        c.fillStyle = "#039896";
        c.fillRect(0, 195, 600, 105);
        c.globalAlpha = 0.55;
        c.strokeStyle = "#046a74";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(0, 195);
        c.lineTo(600, 195);
        c.stroke();
      }
      c.globalAlpha = 0.72;
      c.strokeStyle = "#035498";
      c.lineWidth = 2.9;
      for (const b of branches) {
        place(c, b, t, sx, sy);
        c.stroke(b.line.path);
        c.stroke(b.fork.path);
      }
      c.globalAlpha = 1;
      if (!quiet) {
        for (const layer of [sparks, near, far]) {
          layer.c.setTransform(1, 0, 0, 1, 0, 0);
          layer.c.clearRect(0, 0, 300, 150);
        }
        for (const b of branches) {
          place(sparks.c, b, t, 0.5, 0.5);
          spark(sparks.c, b.line, t + b.lineDelay);
          spark(sparks.c, b.fork, t + b.forkDelay);
        }
        near.c.drawImage(sparks.canvas, 0, 0);
        far.c.drawImage(near.canvas, 0, 0);
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.drawImage(far.canvas, 0, 0, canvas.width, canvas.height);
      }
      c.fillStyle = "#035498";
      for (const b of branches) {
        place(c, b, t, sx, sy);
        if (!quiet) {
          c.lineCap = "round";
          c.strokeStyle = "#b5ffff";
          spark(c, b.line, t + b.lineDelay);
          spark(c, b.fork, t + b.forkDelay);
        }
        const [x, y] = b.node;
        c.drawImage(light, x - 22.2, y - 22.2, 48, 48);
        c.fillRect(x, y, 3.6, 3.6);
        c.setLineDash([]);
        c.lineWidth = 2;
        c.strokeStyle = "#e5ffff";
        c.strokeRect(x, y, 3.6, 3.6);
      }
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      // Match a 60 Hz screen. Faster ones gain nothing from this slow drift.
      if (last && now - last < 13) return;
      if (last) clock.current += Math.min(0.1, (now - last) / 1000);
      last = now;
      draw(clock.current);
    }
    const size = new ResizeObserver(() => {
      const ratio = Math.min(
        devicePixelRatio,
        quality === "eco" ? pixelCap.eco : 3,
      );
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      sx = canvas.width / 600;
      sy = canvas.height / 300;
      if (canvas.width && canvas.height) draw(clock.current);
    });
    size.observe(canvas);
    if (!quiet && !covered) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
    };
  }, [school, quiet, quality, covered]);
  return <canvas ref={ref} className="touchSignals" aria-hidden="true" />;
}
