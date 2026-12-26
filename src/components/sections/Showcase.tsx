"use client";
import { useRef } from "react";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { products } from "@/content/site";
import { ProductArt } from "@/components/ui/ProductArt";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Magnetic } from "@/components/ui/Magnetic";

export function Showcase() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP_MOTION, () => {
      const dist = () => Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth + 80);
      gsap.to(track.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-art]").forEach((el) =>
        gsap.fromTo(el, { xPercent: -10 }, { xPercent: 10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true } }));
    });
  }, { scope: root });

  return (
    <section ref={root} id="products" className="relative overflow-hidden bg-paper py-24 text-fg md:flex md:h-screen md:flex-col md:justify-center md:py-0">
      <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-8 px-5 md:px-10">
        <div>
          <p className="eyebrow text-blue">The catalog</p>
          <SplitHeading text={"Swag people\n*love to get.*"} className="mt-4 text-[clamp(2.6rem,5.6vw,5.6rem)]" />
        </div>
        <div className="hidden md:block"><Magnetic variant="ghost" href="#cta">Browse all products</Magnetic></div>
      </div>

      <div className="mt-10 overflow-x-auto md:overflow-visible [scrollbar-width:none]">
        <div ref={track} className="flex w-max gap-6 px-5 md:px-10 md:will-change-transform">
          {products.map((p, i) => (
            <article key={p.name} data-cursor="view"
              className="group relative h-[52vh] min-h-[340px] w-[72vw] shrink-0 overflow-hidden rounded-[2rem] border border-fg/10 md:w-[26vw]"
              style={{ background: `linear-gradient(160deg, ${p.color}22, #f7f6f3 70%)`, marginTop: i % 2 ? "4vh" : "0" }}>
              <div className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(60% 50% at 50% 55%, ${p.color}55, transparent 70%)` }} />
              <div data-art className="absolute inset-x-[14%] top-[10%] h-[62%] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-3 group-hover:scale-105 group-hover:-rotate-3">
                <ProductArt kind={p.kind} />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div><p className="eyebrow text-fg/45">{p.tag}</p><h3 className="display mt-2 text-2xl">{p.name}</h3></div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-fg text-white transition-transform duration-500 group-hover:rotate-45" aria-hidden>↗</span>
              </div>
              <span className="eyebrow absolute left-6 top-6 text-fg/35">0{i + 1}</span>
            </article>
          ))}
        </div>
      </div>

      <div aria-hidden className="mx-auto mt-10 hidden h-px w-full max-w-[1400px] px-10 md:block">
        <div className="h-px w-full bg-fg/10"><div data-progress className="h-px origin-left scale-x-0 bg-blue" /></div>
      </div>
    </section>
  );
}
