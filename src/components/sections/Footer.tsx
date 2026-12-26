import { SplitHeading } from "@/components/ui/SplitHeading";
import { Magnetic } from "@/components/ui/Magnetic";
import { HalftoneWordmark } from "@/components/ui/HalftoneWordmark";
import { Logo } from "./Nav";

const cols = [
  { h: "Order", l: ["Pricing & membership", "How to order", "Curated packs"] },
  { h: "Explore", l: ["Fulfilment times", "Services", "Integrations"] },
  { h: "Company", l: ["Careers", "Refer a friend", "Vendors & suppliers"] },
  { h: "Legal", l: ["Privacy", "Terms of use", "Accessibility"] },
];

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-paper text-fg">
      <section id="cta" className="relative mx-auto max-w-[1400px] px-5 pb-24 pt-32 md:px-10 md:pt-44">
        <p className="eyebrow relative text-blue">Let&apos;s talk</p>
        <SplitHeading text={"Make your next\ngift *unforgettable.*"} className="relative mt-6 text-[clamp(3rem,8.4vw,9rem)]" />
        <div className="relative mt-12 flex flex-wrap gap-3">
          <Magnetic variant="dark" href="mailto:hello@versus.example">Book a demo <span aria-hidden>→</span></Magnetic>
          <Magnetic variant="ghost" href="#pricing">Get a quote</Magnetic>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-10 border-t border-fg/10 px-5 py-14 md:grid-cols-12 md:px-10">
        <div className="col-span-2 md:col-span-4"><Logo /><p className="mt-4 max-w-xs text-sm text-fg/50">Corporate gifting, done properly. Design, pack and ship from one platform.</p></div>
        {cols.map((c) => (
          <nav key={c.h} aria-label={c.h} className="md:col-span-2">
            <p className="eyebrow text-fg/40">{c.h}</p>
            <ul className="mt-4 space-y-2.5 text-sm">{c.l.map((x) => (<li key={x}><a href="#" className="text-fg/75 hover:text-blue">{x}</a></li>))}</ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex items-center justify-between gap-4 border-t border-fg/10 py-6 text-xs text-fg/45">
          <p>© 2026 Versus. All rights reserved.</p>
          <a href="#" className="hover:text-blue">Back to top ↑</a>
        </div>
        <div className="pt-6"><HalftoneWordmark /></div>
      </div>
    </footer>
  );
}
