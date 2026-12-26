"use client";
import { ProductArt } from "@/components/ui/ProductArt";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { stats } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Magnetic } from "@/components/ui/Magnetic";

export function Reach() {
  const root = useRef<HTMLElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const o = { v: 0 };
      gsap.to(o, { v: stats.shipped, duration: 2.6, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 65%", once: true }, onUpdate: () => { if (num.current) num.current.textContent = Math.round(o.v).toLocaleString("en-US"); } });
      gsap.to("[data-ring]", { rotate: 360, duration: 60, repeat: -1, ease: "none" });
      gsap.to("[data-ring-r]", { rotate: -360, duration: 90, repeat: -1, ease: "none" });
      gsap.fromTo("[data-parallax]", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { if (num.current) num.current.textContent = stats.shipped.toLocaleString("en-US"); });
  }, { scope: root });

  return (
    <section ref={root} className="relative overflow-hidden bg-blue py-28 text-white md:py-44">
      <div aria-hidden data-parallax className="pointer-events-none absolute -right-[18vw] top-1/2 aspect-square w-[70vw] -translate-y-1/2">
        <div data-ring className="absolute inset-0 rounded-full border border-white/25" />
        <div data-ring-r className="absolute inset-[9%] rounded-full border border-dashed border-white/25" />
        <div className="absolute inset-[18%] rounded-full border border-white/15" />
        <div data-ring className="absolute inset-0">
          {stats.cities.map((c, i) => (
            <span key={c} className="eyebrow absolute left-1/2 top-1/2 whitespace-nowrap text-white/70" style={{ transform: `rotate(${i * (360 / stats.cities.length)}deg) translateY(-34.5vw)` }}>● {c}</span>
          ))}
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute right-[8vw] top-16 hidden items-start gap-6 xl:flex">
        {(["box", "bottle", "cap"] as const).map((k, i) => (
          <div key={k} className={["mt-6 -rotate-6", "rotate-6", "mt-10 -rotate-3"][i]}>
            <div className="h-36 w-36 animate-[float_7s_ease-in-out_infinite] rounded-3xl bg-white p-4 shadow-2xl" style={{ animationDelay: `-${i * 2}s` }}><ProductArt kind={k} sizes="144px" /></div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <SplitHeading text={"We ship swag\n*wherever,* whenever."} accentClass="text-lime" className="text-[clamp(2.8rem,6.2vw,6.4rem)]" />
          <ul className="mt-10 space-y-3 text-lg text-white/85">
            {["Skip the post office", "No more customs forms", "We handle all the logistics"].map((t) => (<li key={t} className="flex items-center gap-3"><span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-lime text-xs text-fg">✓</span>{t}</li>))}
          </ul>
          <div className="mt-10"><Magnetic variant="lime" href="#cta">Book a demo</Magnetic></div>
        </div>
        <div className="flex flex-col justify-end md:col-span-5 md:items-end">
          <span ref={num} className="display text-[clamp(3.2rem,8vw,8.5rem)] tabular-nums">{stats.shipped.toLocaleString("en-US")}</span>
          <span className="eyebrow mt-3 text-white/70">{stats.label}</span>
        </div>
      </div>
    </section>
  );
}
