"use client";
import { ProductArt } from "@/components/ui/ProductArt";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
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

export function Pricing() {
  const [type, setType] = useState<"pack" | "bulk">("pack");
  const [qty, setQty] = useState(500);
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

  const pill = (on: boolean) => cn("flex-1 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors", on ? "border-fg bg-fg text-white" : "border-fg/15 text-fg/70 hover:border-fg/40");

  return (
    <section id="pricing" className="bg-soft py-28 text-fg md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="eyebrow text-blue">Pricing</p>
          <SplitHeading text={"Get a sense of\nthe *swag* price."} className="mt-5 text-[clamp(2.8rem,6vw,6rem)]" />
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-7 rounded-[2rem] border border-fg/10 bg-paper p-7 md:col-span-5 md:p-9">
            <fieldset>
              <legend className="eyebrow mb-3 text-fg/50">Type of swag</legend>
              <div className="flex gap-2">
                <button type="button" className={pill(type === "pack")} onClick={() => setType("pack")} aria-pressed={type === "pack"}>Pack</button>
                <button type="button" className={pill(type === "bulk")} onClick={() => setType("bulk")} aria-pressed={type === "bulk"}>Bulk</button>
              </div>
            </fieldset>
            <div>
              <label htmlFor="qty" className="eyebrow mb-3 flex justify-between text-fg/50"><span>{type === "pack" ? "No. of packs" : "No. of items"}</span><span className="text-blue">{qty}</span></label>
              <input id="qty" type="range" min={50} max={2000} step={10} value={qty} onChange={(e) => setQty(+e.target.value)} className="w-full accent-[#2250ff]" />
            </div>
            <fieldset>
              <legend className="eyebrow mb-3 text-fg/50">Colours in your logo</legend>
              <div className="flex gap-2">{[1, 2, 3, 4].map((c) => (<button type="button" key={c} className={pill(colors === c)} onClick={() => setColors(c)} aria-pressed={colors === c}>{c}</button>))}</div>
            </fieldset>
            <fieldset>
              <legend className="eyebrow mb-3 text-fg/50">Shipping</legend>
              <div className="flex gap-2">
                <button type="button" className={pill(!intl)} onClick={() => setIntl(false)} aria-pressed={!intl}>Domestic</button>
                <button type="button" className={pill(intl)} onClick={() => setIntl(true)} aria-pressed={intl}>International</button>
              </div>
            </fieldset>
          </form>

          <div className="rounded-[2rem] bg-soft-2 p-7 md:col-span-7 md:p-9">
            <p className="eyebrow text-blue">Find the sweet spot</p>
            <h3 className="display mt-3 text-3xl md:text-4xl">Your ideal swag pricing</h3>
            <div aria-hidden className="mt-6 flex gap-3">
              {(type === "pack" ? (["box", "hoodie", "bottle", "notebook"] as const) : (["tote"] as const)).map((k) => (
                <div key={k} className="h-20 w-20 rounded-2xl bg-white p-2"><ProductArt kind={k} sizes="80px" /></div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-live="polite">
              {tiers.map((t) => (
                <div key={t.name} className={cn("rounded-2xl p-5 transition-colors duration-500", t.best ? "bg-blue text-white" : "bg-fg/[0.05]")}>
                  <p className={cn("eyebrow", t.best ? "text-fg/70" : "text-fg/45")}>{t.name}</p>
                  <Money value={t.total} className="display mt-3 block text-[clamp(1.6rem,2.4vw,2.2rem)] tabular-nums" />
                  <p className={cn("mt-2 text-xs", t.best ? "text-fg/70" : "text-fg/40")}>per {type === "pack" ? "pack" : "item"}, ship incl.</p>
                  {t.best && <span className="mt-3 inline-block rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-fg">Best value</span>}
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-fg/40">Illustrative estimate only. Final pricing depends on products, decoration and destination.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
