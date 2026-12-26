"use client";
import { ProductArt } from "@/components/ui/ProductArt";
import { useRef } from "react";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { stories } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";

export function Stories() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP_MOTION, () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-story]");
      cards.forEach((c, i) => {
        const next = cards[i + 1]; if (!next) return;
        gsap.to(c, { scale: 0.9, opacity: 0.35, filter: "blur(3px)", ease: "none", scrollTrigger: { trigger: next, start: "top 80%", end: "top 12%", scrub: true } });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="bg-paper py-28 text-fg md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="eyebrow text-blue">Client stories</p>
        <SplitHeading text={"Don't take\nour *word* for it."} accentClass="text-blue" className="mt-5 text-[clamp(2.8rem,6vw,6rem)]" />

        <div className="mt-16 space-y-6 md:space-y-0">
          {stories.map((s, i) => (
            <article key={s.company} data-story className="sticky grid gap-8 overflow-hidden rounded-[2.2rem] p-8 text-white md:mb-10 md:min-h-[62vh] md:grid-cols-12 md:p-14"
              style={{ top: `${9 + i * 2.2}vh`, background: s.color }}>
              <div className="flex flex-col justify-between md:col-span-7">
                <p className="eyebrow opacity-70">0{i + 1} · {s.company}</p>
                <h3 className="display mt-10 text-[clamp(2rem,4.4vw,4.4rem)]">{s.title}</h3>
                <a href="#cta" data-cursor="button" className="mt-10 inline-flex w-fit items-center gap-2 rounded-full border border-current/40 px-5 py-2.5 text-sm hover:bg-white/10">Read the story <span aria-hidden>→</span></a>
              </div>
              <div className="flex flex-col justify-end md:col-span-4 md:col-start-9 md:items-end">
                <div aria-hidden className="mb-auto hidden h-48 w-48 rotate-6 rounded-3xl bg-white p-5 md:block"><ProductArt kind={(["tote", "bottle", "hoodie", "box", "cap", "notebook"] as const)[i % 6]} sizes="192px" /></div>
                <span className="display text-[clamp(4.5rem,11vw,10rem)] leading-[0.85]">{s.metric}</span>
                <span className="eyebrow mt-3 opacity-70">{s.metricLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
