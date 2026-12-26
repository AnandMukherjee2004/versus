"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { steps } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ProductArt, type ProductKind } from "@/components/ui/ProductArt";

// one product and tint per step
const art: { kind: ProductKind; tint: string }[] = [
  { kind: "notebook", tint: "bg-[#f1ebfb]" },
  { kind: "hoodie", tint: "bg-[#e9eeff]" },
  { kind: "box", tint: "bg-[#fff4d6]" },
  { kind: "cap", tint: "bg-lime/35" },
  { kind: "tote", tint: "bg-[#ffe3d6]" },
];

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((c) =>
        gsap.from(c, { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%", once: true } }));
      gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-list]", start: "top 60%", end: "bottom 60%", scrub: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="process" className="relative bg-soft text-fg">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <p className="eyebrow text-blue">Our process</p>
            <SplitHeading text={"From brief\nto *doorstep.*"} accentClass="text-blue" className="mt-4 text-[clamp(2.4rem,4.4vw,4rem)]" />
            <p className="mt-5 max-w-sm text-lg text-fg/60">Every detail of your branded merchandise journey, handled. No chasing vendors, no spreadsheets.</p>
          </div>
        </div>

        <div data-list className="relative md:col-span-7">
          {/* rail runs from the first marker to the last card */}
          <div aria-hidden className="absolute bottom-6 left-[19px] top-6 w-0.5 bg-fg/10">
            <span data-line className="absolute inset-0 origin-top bg-blue" />
          </div>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s.n} data-step className="relative flex gap-4 md:gap-6">
                <span aria-hidden className="relative z-10 mt-6 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-fg/10 bg-white text-sm font-semibold text-blue">{i + 1}</span>
                <div className="flex flex-1 items-center gap-6 rounded-3xl border border-fg/5 bg-white p-6 md:p-7">
                  <div className="flex-1">
                    <h3 className="display text-[clamp(1.35rem,2vw,1.75rem)]">{s.title}</h3>
                    <p className="mt-2 max-w-md text-fg/60">{s.body}</p>
                  </div>
                  <div aria-hidden className={`hidden h-28 w-28 shrink-0 rounded-2xl p-3 sm:block md:h-32 md:w-32 ${art[i % art.length].tint}`}>
                    <ProductArt kind={art[i % art.length].kind} sizes="128px" />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
