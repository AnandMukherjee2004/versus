"use client";
import { useRef, type PointerEvent } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { services } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { cn } from "@/lib/cn";
import { ProductArt } from "@/components/ui/ProductArt";

const spans = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];
const tones = ["bg-blue text-white", "bg-soft text-fg", "bg-lime text-fg", "bg-soft text-fg", "bg-[#ffe3d6] text-fg", "bg-soft-2 text-fg"];

export function Platform() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from("[data-tile]", { y: 80, opacity: 0, scale: 0.96, duration: 1.1, ease: "expo.out", stagger: { each: 0.09, from: "start" }, scrollTrigger: { trigger: "[data-grid]", start: "top 80%", once: true } });
    });
  }, { scope: root });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} id="platform" className="bg-paper py-28 text-fg md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow text-blue">The platform</p>
            <SplitHeading text={"We do more than\n*brand* your swag."} className="mt-5 text-[clamp(2.8rem,6.4vw,6.6rem)]" />
          </div>
          <p className="self-end text-lg text-fg/60 md:col-span-3 md:col-start-10">Design, packing, storage and shipping under one roof, so your team never touches a box.</p>
        </div>

        <div data-grid className="mt-16 grid auto-rows-[minmax(230px,auto)] grid-cols-1 gap-4 md:grid-cols-12">
          {services.map((s, i) => (
            <article key={s.title} data-tile onPointerMove={onMove} data-cursor="view"
              className={cn("spot group flex flex-col justify-between rounded-[2rem] p-7 md:p-9", spans[i], tones[i])}>
              <div className="flex items-start justify-between">
                <span className="eyebrow opacity-60">{String(i + 1).padStart(2, "0")} / {s.tag}</span>
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full border border-current/30 transition-transform duration-500 group-hover:rotate-45">↗</span>
              </div>
              {i === 0 && (
                <div aria-hidden className="my-6 hidden h-44 gap-4 md:flex">
                  {(["cap", "bottle", "tote"] as const).map((k, n) => (
                    <div key={k} className={cn("h-full w-40 rounded-2xl bg-white p-4 transition-transform duration-700 group-hover:-translate-y-2", ["-rotate-6", "rotate-3", "-rotate-2"][n])}>
                      <ProductArt kind={k} sizes="160px" />
                    </div>
                  ))}
                </div>
              )}
              <div>
                <h3 className={cn("display", i === 0 ? "text-[clamp(2rem,3.4vw,3.4rem)]" : "text-[clamp(1.5rem,2.2vw,2.2rem)]")}>{s.title}</h3>
                <p className="mt-3 max-w-sm opacity-70">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
