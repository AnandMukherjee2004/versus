"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "@/lib/gsap";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { cn } from "@/lib/cn";

// Demo pricing model (placeholder). Tier maths mirrors the structure observed on the reference site:
// Silver ship x0.95 · Gold swag x0.97 ship x0.90 · Platinum swag x0.95 ship x0.90
const usd = (n: number) => `$${n.toFixed(2)}`;

function Money({ value, className }: { value: number; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const cur = useRef({ v: value });
  useEffect(() => {
    gsap.to(cur.current, { v: value, duration: 0.7, ease: "power3.out", onUpdate: () => { if (el.current) el.current.textContent = usd(cur.current.v); } });
  }, [value]);
  return <span ref={el} className={className}>{usd(value)}</span>;
}

const field = "h-14 w-full rounded-full border border-fg/20 bg-white px-5 text-base font-semibold transition-colors hover:border-fg/50 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30";

function Select({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-fg/60">{label}</label>
      <div className="relative">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={cn(field, "appearance-none pr-10")}>
          {options.map(([v, l]) => (<option key={v} value={v}>{l}</option>))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-fg/50">▾</span>
      </div>
    </div>
  );
}

// bar length and badge colour by rank, best first
const bars = ["w-full", "w-full sm:w-[92%]", "w-full sm:w-[84%]", "w-full sm:w-[76%]"];
const dots: Record<string, string> = { Basic: "bg-fg/10 text-fg", Silver: "bg-blue text-white", Gold: "bg-ember text-white", Platinum: "bg-fg text-white" };

export function Pricing() {
  const [type, setType] = useState<"pack" | "bulk">("pack");
  const [draft, setDraft] = useState("500"); // raw text, so the field can be cleared while typing
  const qty = Math.min(10000, Math.max(1, parseInt(draft, 10) || 1));
  const [colors, setColors] = useState(2);
  const [intl, setIntl] = useState(false);

  const tiers = useMemo(() => {
    const unit = type === "pack" ? 24 : 6.5;
    const vol = qty >= 1000 ? 0.82 : qty >= 500 ? 0.9 : qty >= 100 ? 0.96 : 1;
    const swag = unit * vol + (colors - 1) * (type === "pack" ? 0.8 : 0.35);
    const ship = (type === "pack" ? 8.5 : 1.4) * (intl ? 2.3 : 1);
    const rows = [
      { name: "Basic", swag, ship },
      { name: "Silver", swag, ship: ship * 0.95 },
      { name: "Gold", swag: swag * 0.97, ship: ship * 0.9 },
      { name: "Platinum", swag: swag * 0.95, ship: ship * 0.9 },
    ].map((r) => ({ ...r, total: r.swag + r.ship }));
    const best = Math.min(...rows.map((r) => r.total));
    return rows.map((r) => ({ ...r, best: r.total === best }));
  }, [type, qty, colors, intl]);

  const unit = type === "pack" ? "pack" : "item";
  const ranked = [...tiers].sort((x, y) => x.total - y.total);
  const basic = tiers[0].total;
  const whole = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

  return (
    <section id="pricing" className="bg-soft py-24 text-fg md:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-blue">Pricing</p>
          <SplitHeading text={"Get a sense of\nthe *swag* *price.*"} accentClass="text-blue" className="mt-4 text-[clamp(2.4rem,4vw,3.6rem)]" />
          <p className="mt-5 max-w-sm text-lg text-fg/60">Tell us what you need and compare every plan side by side, shipping included.</p>
          <div className="mt-8"><Magnetic variant="dark" href="#cta">Get an exact quote <span aria-hidden>→</span></Magnetic></div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-3xl border border-fg/10 bg-white p-5 md:p-8">
            <form onSubmit={(e) => e.preventDefault()} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div>
                <label htmlFor="qty" className="mb-1.5 block text-sm text-fg/60">Number of {unit}s</label>
                <input id="qty" type="number" inputMode="numeric" min={1} max={10000} value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={() => setDraft(String(qty))} className={cn(field, "text-2xl tabular-nums")} />
              </div>
              <Select id="type" label="Type of swag" value={type} onChange={(v) => setType(v as "pack" | "bulk")} options={[["pack", "Packs"], ["bulk", "Bulk items"]]} />
              <Select id="colors" label="Logo colours" value={String(colors)} onChange={(v) => setColors(Number(v))} options={[["1", "1 colour"], ["2", "2 colours"], ["3", "3 colours"], ["4", "4 colours"]]} />
              <Select id="ship" label="Shipping" value={intl ? "intl" : "dom"} onChange={(v) => setIntl(v === "intl")} options={[["dom", "Domestic"], ["intl", "International"]]} />
            </form>

            <div className="mb-2 mt-8 flex justify-end text-sm text-fg/50">Total for {qty.toLocaleString("en-US")} {unit}{qty === 1 ? "" : "s"}</div>
            <ul className="space-y-2" aria-live="polite">
              {ranked.map((t, i) => {
                const saved = (basic - t.total) * qty;
                const top = i === 0;
                return (
                  <motion.li layout key={t.name} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className={cn("flex items-center gap-4 rounded-full py-3 pl-3 pr-6", bars[i], top ? "bg-lime" : "bg-soft-2")}>
                    <span aria-hidden className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-semibold", dots[t.name])}>{t.name[0]}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{t.name}</p>
                      <p className={cn("text-xs tabular-nums", top ? "text-fg/70" : "text-fg/50")}>
                        <Money value={t.total} /> per {unit}{saved >= 1 && <> · save {whole(saved)}</>}
                      </p>
                    </div>
                    <span className={cn("display tabular-nums", top ? "text-2xl md:text-3xl" : "text-xl")}>{whole(t.total * qty)}</span>
                  </motion.li>
                );
              })}
            </ul>
          </div>
          <p className="mt-4 text-xs text-fg/40">Illustrative estimate only. Final pricing depends on products, decoration and destination.</p>
        </div>
      </div>
    </section>
  );
}
