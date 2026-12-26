"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.body.classList.add("has-cursor");
    const d = dot.current!, r = ring.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.08 }), dy = gsap.quickTo(d, "y", { duration: 0.08 });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3.out" }), ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      gsap.to([d, r], { opacity: 1, duration: 0.3, overwrite: "auto" });
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const t = (e.target as HTMLElement).closest("a, button, [data-cursor]") as HTMLElement | null;
      const kind = t?.dataset.cursor ?? (t ? "link" : "");
      gsap.to(r, { scale: kind === "button" ? 1.9 : kind === "view" ? 2.6 : kind ? 1.6 : 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
      r.dataset.kind = kind;
    };
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.3 });
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { document.body.classList.remove("has-cursor"); window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-10 w-10 rounded-full border border-fg/40 [@media(hover:hover)_and_(pointer:fine)]:block" />
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[91] hidden h-1.5 w-1.5 rounded-full bg-fg [@media(hover:hover)_and_(pointer:fine)]:block" />
    </>
  );
}
