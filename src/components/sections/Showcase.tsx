"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { products } from "@/content/site";
import { ProductArt } from "@/components/ui/ProductArt";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Magnetic } from "@/components/ui/Magnetic";

export function Showcase() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from("[data-card]", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: "[data-grid]", start: "top 85%", once: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="products" className="bg-paper py-24 text-fg md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-blue">The catalog</p>
            <SplitHeading text={"Swag people\n*love* *to* *get.*"} className="mt-4 text-[clamp(2.4rem,4.4vw,4rem)]" />
          </div>
          <Magnetic variant="ghost" href="#cta">Browse all products</Magnetic>
        </div>

        <ul data-grid className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {products.map((p) => (
            <li key={p.name} data-card className="group">
              <div className="relative aspect-square overflow-hidden rounded-3xl md:aspect-[4/3]" style={{ background: `color-mix(in srgb, ${p.color} 11%, #fff)` }}>
                <div className="absolute inset-[12%] transition-transform duration-500 ease-out group-hover:scale-105">
                  <ProductArt kind={p.kind} sizes="(min-width: 768px) 30vw, 45vw" />
                </div>
              </div>
              <h3 className="mt-4 font-semibold">{p.name}</h3>
              <p className="text-sm text-fg/50">{p.tag}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
