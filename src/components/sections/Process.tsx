"use client";
import { ProductArt } from "@/components/ui/ProductArt";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { steps } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-step]");
    cards.forEach((c, i) => ScrollTrigger.create({ trigger: c, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) }));
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      cards.forEach((c) => gsap.from(c, { y: 90, opacity: 0, rotate: 1.2, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 88%", once: true } }));
      gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 30%", end: "bottom 80%", scrub: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="process" className="relative bg-soft text-fg">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
        {/* sticky left */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="eyebrow text-blue">Our process</p>
            <SplitHeading text={"From brief\nto *doorstep.*"} accentClass="text-blue" className="mt-5 text-[clamp(2.8rem,6vw,6rem)]" />
            <p className="mt-6 max-w-sm text-fg/60">Every detail of your branded merchandise journey, handled. No chasing vendors, no spreadsheets.</p>
            <div aria-hidden className="mt-12 hidden items-end gap-5 md:flex">
              <div className="relative h-40 w-px bg-fg/15"><span data-line className="absolute inset-0 origin-top bg-blue" /></div>
              <div className="display relative h-[9rem] overflow-hidden text-[9rem] leading-none text-blue">
                <div className="transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateY(-${(active * 100) / steps.length}%)` }}>
                  {steps.map((s) => (<div key={s.n} className="h-[9rem]">{s.n}</div>))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scrolling right */}
        <ol className="space-y-6 md:col-span-6 md:col-start-7 md:space-y-10">
          {steps.map((s, i) => (
            <li key={s.n} data-step className="rounded-[2rem] border border-fg/10 bg-white p-8 md:min-h-[46vh] md:p-12" style={{ marginLeft: `${(i % 2) * 8}%` }}>
              <span className="eyebrow text-blue">Step {s.n}</span>
              <h3 className="display mt-6 text-[clamp(2rem,3.6vw,3.4rem)]">{s.title}</h3>
              <p className="mt-5 max-w-md text-lg text-fg/60">{s.body}</p>
              <div aria-hidden className="ml-auto mt-4 h-28 w-28 md:h-44 md:w-44"><ProductArt kind={(["notebook", "hoodie", "box", "cap", "tote"] as const)[i % 5]} sizes="176px" /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
