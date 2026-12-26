"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { brand, nav } from "@/content/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" aria-label={`${brand.name} home`} className={cn("display inline-flex items-baseline text-2xl tracking-[-0.06em]", className)}>
      versus<span className="ml-0.5 inline-block h-2 w-2 rounded-full bg-blue" />
    </a>
  );
}

export function Nav() {
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        setSolid(self.scroll() > 60);
        gsap.to(bar.current, { yPercent: self.direction === 1 && self.scroll() > 400 ? -110 : 0, duration: 0.45, ease: "power3.out", overwrite: true });
      },
    });
  }, { scope: bar });

  return (
    <>
      <header ref={bar} className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500", solid ? "bg-paper/70 backdrop-blur-xl border-b border-fg/5" : "bg-transparent")}>
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-10">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="group relative text-sm text-fg/70 transition-colors hover:text-fg">
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-lime transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className="hidden text-sm text-fg/70 hover:text-fg md:block">Log in</a>
            <Magnetic variant="lime" href="#cta" className="!px-5 !py-2.5 text-sm">Book a demo</Magnetic>
            <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 lg:hidden">
              <span className="block h-px w-4 bg-fg shadow-[0_5px_0_var(--color-fg),0_-5px_0_var(--color-fg)]" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 4%)" }} animate={{ clipPath: "circle(150% at 92% 4%)" }} exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-blue px-6 pb-10 pt-6 text-white lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo className="text-white" />
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-xl">×</button>
            </div>
            <nav className="mt-16 flex flex-1 flex-col gap-2">
              {nav.map((n, i) => (
                <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="display text-5xl text-white">
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
