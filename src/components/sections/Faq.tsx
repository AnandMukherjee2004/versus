"use client";
import { ProductArt } from "@/components/ui/ProductArt";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-paper py-28 text-fg md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <p className="eyebrow text-blue">FAQ</p>
          <SplitHeading text={"Frequently\nasked."} className="mt-5 text-[clamp(2.6rem,5vw,5rem)]" />
          <div aria-hidden className="mt-10 hidden h-56 w-56 md:block"><ProductArt kind="box" sizes="224px" /></div>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-fg/10">
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-6 py-7 text-left">
                    <span className="display text-[clamp(1.2rem,2vw,1.8rem)] !leading-tight !tracking-[-0.03em]">{f.q}</span>
                    <span aria-hidden className="relative h-8 w-8 shrink-0 rounded-full border border-fg/20">
                      <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 bg-fg" />
                      <motion.span animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="absolute left-1/2 top-1/2 h-3 w-px -translate-y-1/2 bg-fg" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <p className="max-w-xl pb-7 text-fg/60">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
