"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { hero, swag } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProductArt } from "@/components/ui/ProductArt";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from("[data-in]", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.4 });
      gsap.from("[data-pop]", { scale: 0.4, opacity: 0, duration: 1.2, ease: "back.out(1.6)", stagger: 0.07, delay: 0.2 });
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) =>
        gsap.to(el, { y: i % 2 ? 14 : -14, rotate: i % 2 ? -3 : 3, duration: 3 + (i % 3) * 0.6, ease: "sine.inOut", yoyo: true, repeat: -1 }));
    });
    // items follow the pointer a little, each at its own depth
    mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
      const movers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
        d: Number(el.dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" }),
      }));
      const move = (e: PointerEvent) => {
        const px = e.clientX / window.innerWidth - 0.5, py = e.clientY / window.innerHeight - 0.5;
        movers.forEach((m) => { m.x(px * m.d); m.y(py * m.d); });
      };
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-paper px-5 py-28 text-center text-fg">
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {swag.map((s) => (
          <div key={s.name} data-depth={s.depth} className="absolute aspect-square" style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}vw` }}>
            <div data-pop className="h-full w-full">
              <div data-float className="relative h-full w-full" style={{ rotate: `${s.rotate}deg` }}>
                <ProductArt kind={s.kind} sizes="18vw" priority />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <p data-in className="eyebrow mb-6 text-blue">{hero.eyebrow}</p>
        <SplitHeading as="h1" text={hero.headline} immediate delay={0.2} className="text-[clamp(2.8rem,6vw,5.8rem)]" />
        <p data-in className="mt-7 max-w-md text-lg leading-relaxed text-fg/60">{hero.sub}</p>
        <div data-in className="mt-9 flex flex-wrap justify-center gap-3">
          <Magnetic variant="lime" href="#cta">Book a demo</Magnetic>
          <Magnetic variant="ghost" href="#pricing">Build a pack <span aria-hidden>→</span></Magnetic>
        </div>
      </div>

      {/* small screens: a single row under the copy */}
      <div aria-hidden className="mt-14 flex w-full justify-center gap-3 md:hidden">
        {swag.slice(0, 4).map((s) => (
          <div key={s.name} className="relative aspect-square w-[22%]">
            <ProductArt kind={s.kind} sizes="22vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
