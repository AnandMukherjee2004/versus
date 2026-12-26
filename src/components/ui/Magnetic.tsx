"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Variant = "blue" | "lime" | "ghost" | "light";
const styles: Record<Variant, string> = {
  blue: "bg-blue text-white hover:bg-[#3a63ff]",
  lime: "bg-fg text-white hover:bg-[#33333a]", // primary
  light: "bg-white text-fg hover:bg-soft",
  ghost: "bg-soft-2 text-fg hover:bg-[#e4e1da]",
};

export function Magnetic({ children, href = "#", variant = "blue", className, strength = 0.35 }: {
  children: ReactNode; href?: string; variant?: Variant; className?: string; strength?: number;
}) {
  const wrap = useRef<HTMLAnchorElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = wrap.current, lb = label.current;
    if (!el || !lb || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
      const lxTo = gsap.quickTo(lb, "x", { duration: 0.5, ease: "power3.out" });
      const lyTo = gsap.quickTo(lb, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        xTo(dx * strength); yTo(dy * strength); lxTo(dx * strength * 0.4); lyTo(dy * strength * 0.4);
      };
      const leave = () => { xTo(0); yTo(0); lxTo(0); lyTo(0); };
      el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    });
  }, { scope: wrap });

  return (
    <a ref={wrap} href={href} data-cursor="button"
      className={cn("inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[0.95rem] font-semibold transition-colors will-change-transform", styles[variant], className)}>
      <span ref={label} className="inline-flex items-center gap-2 will-change-transform">{children}</span>
    </a>
  );
}
