"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { logos } from "@/content/site";

export function Marquee() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const loop = gsap.to(track.current, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      ScrollTrigger.create({
        trigger: document.documentElement, start: 0, end: "max",
        onUpdate: (self) => {
          const v = self.getVelocity();
          const dir = self.direction;
          const boost = gsap.utils.clamp(-7, 7, v / 220);
          gsap.to(loop, { timeScale: dir * (1 + Math.abs(boost)), duration: 0.25, overwrite: true });
          gsap.to(loop, { timeScale: dir, duration: 1.1, delay: 0.25 });
        },
      });
    });
  }, { scope: root });

  const row = [...logos, ...logos];
  return (
    <section ref={root} aria-label="Trusted by" className="relative border-y border-fg/10 bg-paper py-7">
      <p className="eyebrow mb-5 px-5 text-fg/40 md:px-10">Trusted by teams who care how gifts land</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div ref={track} className="flex w-max gap-14 pr-14 will-change-transform">
          {row.map((l, i) => (
            <span key={i} className="display whitespace-nowrap text-[clamp(1.6rem,3vw,2.6rem)] text-fg/35 transition-colors hover:text-blue">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
