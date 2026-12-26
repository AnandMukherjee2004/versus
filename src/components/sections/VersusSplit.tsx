"use client";
import { useRef } from "react";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { versus } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ProductArt } from "@/components/ui/ProductArt";

export function VersusSplit() {
  const root = useRef<HTMLElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP_MOTION, () => {
      const st = { a: 128 };
      const apply = () => {
        const a = st.a, b = a - 24; // diagonal: top edge at a%, bottom edge at b%
        reveal.current!.style.clipPath = `polygon(${a}% 0, 100% 0, 100% 100%, ${b}% 100%)`;
        badge.current!.style.left = `${(a + b) / 2}%`;
        badge.current!.style.opacity = a < 2 ? "0" : "1";
      };
      apply();
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", pin: true, scrub: 0.8, anticipatePin: 1 },
      });
      tl.to(st, { a: 0, ease: "none", duration: 1, onUpdate: apply })
        .from("[data-ordinary] li", { x: -20, opacity: 0, stagger: 0.1, duration: 0.25 }, 0)
        .from("[data-ours] li", { x: 40, opacity: 0, stagger: 0.12, duration: 0.3 }, 0.25)
        .to("[data-ordinary]", { opacity: 0.15, filter: "blur(6px)", duration: 0.35 }, 0.65)
        .to(badge.current, { rotate: 180, duration: 1, ease: "none" }, 0);
    });
    mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
      if (reveal.current) reveal.current.style.clipPath = "none";
    });
  }, { scope: root });

  const { ordinary, ours } = versus;
  return (
    <section ref={root} id="versus" className="relative min-h-screen overflow-hidden bg-soft text-fg md:h-screen">
      <div className="mx-auto grid h-full max-w-[1400px] grid-cols-1 content-center gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-0">
        {/* ordinary: left, narrow */}
        <div data-ordinary className="md:col-span-5">
          <p className="eyebrow text-fg/45">{ordinary.label}</p>
          <h3 className="display mt-5 text-[clamp(1.8rem,3.2vw,3.2rem)] text-fg/55">{ordinary.title}</h3>
          <ul className="mt-8 space-y-3 text-fg/55">
            {ordinary.points.map((p) => (<li key={p} className="flex gap-3"><span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-fg/40" />{p}</li>))}
          </ul>
        </div>
      </div>

      {/* Versus layer: diagonal wipe reveal */}
      <div ref={reveal} className="grain absolute inset-0 bg-[#eef2ff] text-fg will-change-[clip-path]">
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <div className="blob blob-a left-[8vw] top-[10vh] h-[50vh] w-[30vw] bg-blue/15" />
          <div className="blob blob-b bottom-0 right-[10vw] h-[40vh] w-[30vw] bg-lime/40" />
        </div>
        <div className="relative mx-auto grid h-full max-w-[1400px] grid-cols-1 content-center gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-0">
          <div aria-hidden className="relative hidden md:col-span-5 md:block">
            <div className="relative mx-auto h-[56vh] w-full max-w-[460px]">
              <div className="absolute left-0 top-[6%] h-[58%] w-[52%] -rotate-6 rounded-[1.6rem] border border-fg/5 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(23,23,26,.25)]"><ProductArt kind="hoodie" /></div>
              <div className="absolute right-0 top-0 h-[52%] w-[46%] rotate-6 rounded-[1.6rem] border border-fg/5 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(23,23,26,.25)]"><ProductArt kind="bottle" /></div>
              <div className="absolute bottom-0 left-[22%] h-[50%] w-[54%] -rotate-2 rounded-[1.6rem] border border-fg/5 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(23,23,26,.25)]"><ProductArt kind="box" /></div>
            </div>
          </div>
          <div data-ours className="md:col-span-6 md:col-start-7">
            <p className="eyebrow text-blue">{ours.label}</p>
            <SplitHeading text={`Gifts people\n*actually keep.*`} className="mt-5 text-[clamp(2.6rem,6vw,6.4rem)]" />
            <ul className="mt-9 space-y-3 text-lg text-fg/80">
              {ours.points.map((p) => (<li key={p} className="flex gap-3"><span aria-hidden className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />{p}</li>))}
            </ul>
          </div>
        </div>
      </div>

      {/* VS badge riding the cut */}
      <div ref={badge} aria-hidden className="pointer-events-none absolute top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-lime text-fg shadow-[0_0_0_10px_rgba(200,255,107,.2)]">
          <span className="display text-3xl">VS</span>
        </div>
      </div>
    </section>
  );
}
