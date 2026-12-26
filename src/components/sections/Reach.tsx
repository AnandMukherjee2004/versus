"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cities, routes, stats } from "@/content/site";
import { GlobeCdn } from "@/components/ui/cobe-globe-cdn";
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
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { if (num.current) num.current.textContent = stats.shipped.toLocaleString("en-US"); });
  }, { scope: root });

  return (
    <section ref={root} id="reach" className="relative overflow-hidden bg-paper pt-24 text-fg md:pt-32">
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <p className="eyebrow text-blue">Global shipping</p>
        <SplitHeading text={"We ship swag\n*wherever,* *whenever.*"} accentClass="text-blue" className="mt-4 text-[clamp(2.4rem,4.4vw,4rem)]" />
        <ul className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3 text-fg/70">
          {["Skip the post office", "No more customs forms", "We handle all the logistics"].map((t) => (<li key={t} className="flex items-center gap-2"><span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-lime text-[11px] text-fg">✓</span>{t}</li>))}
        </ul>
        <div className="mt-9"><Magnetic variant="dark" href="#cta">Book a demo</Magnetic></div>
      </div>

      {/* large globe, cropped by the section edge so it reads as a horizon */}
      <div className="relative mx-auto mt-10 aspect-[1/0.78] w-full max-w-[820px] px-4 md:aspect-[1/0.66]">
        <GlobeCdn markers={cities} arcs={routes} className="mx-auto w-full [mask-image:linear-gradient(to_bottom,#000_45%,transparent_80%)]" />
        <div className="absolute inset-x-0 bottom-8 flex justify-center px-5">
          <div className="rounded-3xl border border-fg/5 bg-white/80 px-8 py-5 text-center shadow-[0_24px_60px_-20px_rgba(23,23,26,.22)] backdrop-blur-xl">
            <span ref={num} className="display block text-[clamp(2rem,3.6vw,3.2rem)] tabular-nums">{stats.shipped.toLocaleString("en-US")}</span>
            <span className="eyebrow mt-1 block text-fg/50">{stats.label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
