"use client";
import { ProductArt } from "@/components/ui/ProductArt";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Magnetic } from "@/components/ui/Magnetic";
import { Logo } from "./Nav";

const cols = [
  { h: "Order", l: ["Pricing & membership", "How to order", "Curated packs"] },
  { h: "Explore", l: ["Fulfilment times", "Services", "Integrations"] },
  { h: "Company", l: ["Careers", "Refer a friend", "Vendors & suppliers"] },
  { h: "Legal", l: ["Privacy", "Terms of use", "Accessibility"] },
];

export function Footer() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from("[data-wm] span", { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: "[data-wm]", start: "top 95%", once: true } });
    });
  }, { scope: root });

  return (
    <footer ref={root} className="grain relative overflow-hidden bg-paper text-fg">
      <section id="cta" className="relative mx-auto max-w-[1400px] px-5 pb-24 pt-32 md:px-10 md:pt-44">
        <div aria-hidden className="blob blob-a -left-[10vw] top-0 h-[40vh] w-[35vw] bg-blue/10" />
        <div aria-hidden className="pointer-events-none absolute right-10 top-24 hidden gap-4 lg:flex">
          {(["cap", "tote", "bottle"] as const).map((k, i) => (
            <div key={k} className="h-32 w-32 animate-[float_8s_ease-in-out_infinite]" style={{ animationDelay: `-${i * 2.5}s` }}><ProductArt kind={k} sizes="128px" /></div>
          ))}
        </div>
        <p className="eyebrow relative text-blue">Let&apos;s talk</p>
        <SplitHeading text={"Make your next\ngift *unforgettable.*"} className="relative mt-6 text-[clamp(3rem,8.4vw,9rem)]" />
        <div className="relative mt-12 flex flex-wrap gap-3">
          <Magnetic variant="lime" href="mailto:hello@versus.example">Book a demo <span aria-hidden>→</span></Magnetic>
          <Magnetic variant="ghost" href="#pricing">Get a quote</Magnetic>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1400px] gap-10 border-t border-fg/10 px-5 py-14 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4"><Logo /><p className="mt-4 max-w-xs text-sm text-fg/50">Corporate gifting, done properly. Design, pack and ship from one platform.</p></div>
        {cols.map((c) => (
          <nav key={c.h} aria-label={c.h} className="md:col-span-2">
            <p className="eyebrow text-fg/40">{c.h}</p>
            <ul className="mt-4 space-y-2.5 text-sm">{c.l.map((x) => (<li key={x}><a href="#" className="text-fg/75 hover:text-blue">{x}</a></li>))}</ul>
          </nav>
        ))}
      </div>

      <div aria-hidden data-wm className="display flex select-none justify-center overflow-hidden text-[26vw] leading-[0.78] tracking-[-0.06em] text-fg/[0.05]">
        {"VERSUS".split("").map((ch, i) => (<span key={i} className="inline-block">{ch}</span>))}
      </div>
      <p className="relative mx-auto max-w-[1400px] px-5 py-6 text-xs text-fg/35 md:px-10">© 2026 Versus. All rights reserved.</p>
    </footer>
  );
}
