"use client";
import { useEffect, useRef } from "react";

const BLUE = [34, 80, 255];
const ORANGE = [255, 90, 31];

/** The brand name drawn as a halftone dot grid. Dots grow towards the baseline and swell near the pointer. */
export function HalftoneWordmark({ text = "versus" }: { text?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let dots: { x: number; y: number; depth: number }[] = [];
    let gap = 8, w = 0, h = 0, frame = 0;
    let pointer: { x: number; y: number } | null = null;

    const draw = () => {
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      const reach = w * 0.12;
      for (const d of dots) {
        const near = pointer ? Math.max(0, 1 - Math.hypot(d.x - pointer.x, d.y - pointer.y) / reach) : 0;
        const [r, g, b] = BLUE.map((c, i) => Math.round(c + (ORANGE[i] - c) * near));
        ctx.fillStyle = `rgb(${r} ${g} ${b} / ${0.35 + 0.65 * Math.max(d.depth, near)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, gap * (0.16 + 0.32 * d.depth + 0.16 * near), 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const schedule = () => { frame ||= requestAnimationFrame(draw); };

    const build = () => {
      w = canvas.clientWidth;
      if (!w) return;
      const mask = document.createElement("canvas");
      const m = mask.getContext("2d", { willReadFrequently: true })!;
      const font = (px: number) => `700 ${px}px ${getComputedStyle(canvas).fontFamily}`;
      m.font = font(100);
      const size = (100 * w) / m.measureText(text).width;
      m.font = font(size);
      h = Math.ceil(m.measureText(text).actualBoundingBoxAscent * 1.04);
      mask.width = w; mask.height = h;
      m.font = font(size);
      m.fillText(text, 0, h);
      const data = m.getImageData(0, 0, w, h).data;
      gap = Math.max(4, w / 170);
      dots = [];
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap)
          if (data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 128) dots.push({ x, y, depth: y / h });
      const dpr = window.devicePixelRatio || 1;
      canvas.style.height = `${h}px`;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
      schedule();
    };
    const leave = () => { pointer = null; schedule(); };

    const observer = new ResizeObserver(() => { if (canvas.clientWidth !== w) build(); });
    document.fonts.ready.then(() => { build(); observer.observe(canvas); });
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [text]);

  return <canvas ref={ref} aria-hidden className="block w-full" />;
}
