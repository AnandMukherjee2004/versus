"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { stories, type Story } from "@/content/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ProductArt } from "@/components/ui/ProductArt";
import { cn } from "@/lib/cn";

function Photo({ story, sizes }: { story: Story; sizes: string }) {
  return story.photo ? (
    <Image src={story.photo} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
  ) : (
    // stand-in until the photo is added
    <div className="absolute inset-[18%]"><ProductArt kind={story.art} sizes={sizes} /></div>
  );
}

function Card({ story, featured = false }: { story: Story; featured?: boolean }) {
  return (
    <article data-story className={cn("group flex flex-col overflow-hidden rounded-3xl border border-fg/10 bg-white", featured && "lg:col-span-2 lg:grid lg:grid-cols-12")}>
      <div className={cn("relative overflow-hidden bg-soft", featured ? "aspect-[3/2] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]" : "aspect-[3/2]")}>
        <Photo story={story} sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"} />
      </div>
      <div className={cn("flex flex-1 flex-col p-6 md:p-8", featured && "lg:col-span-5 lg:p-12")}>
        <p className="flex items-center justify-between gap-3 text-sm">
          <span className="font-medium text-blue">{story.category}</span>
          <span className="rounded-full border border-fg/15 px-2.5 py-0.5 text-xs text-fg/50">Sample story</span>
        </p>
        <h3 className={cn("display mt-4", featured ? "text-[clamp(1.8rem,2.8vw,2.6rem)]" : "text-2xl")}>{story.title}</h3>
        <blockquote className={cn("mt-4 text-fg/65", featured && "text-lg leading-relaxed")}>“{story.quote}”</blockquote>
        <div className="mt-auto flex items-end justify-between gap-6 pt-8">
          <p className="text-sm"><span className="block font-semibold">{story.name}</span><span className="text-fg/50">{story.role}</span></p>
          <p className="text-right"><span className={cn("display block tabular-nums", featured ? "text-5xl" : "text-3xl")}>{story.metric}</span><span className="text-xs text-fg/50">{story.metricLabel}</span></p>
        </div>
      </div>
    </article>
  );
}

export function Stories() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-story]").forEach((c) =>
        gsap.from(c, { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%", once: true } }));
    });
  }, { scope: root });

  const [first, ...rest] = stories;
  return (
    <section ref={root} id="stories" className="bg-paper py-24 text-fg md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-blue">Client stories</p>
            <SplitHeading text={"Don't take\nour *word* for it."} accentClass="text-blue" className="mt-4 text-[clamp(2.4rem,4.4vw,4rem)]" />
          </div>
          <p className="max-w-sm text-lg text-fg/60">How teams use Versus for onboarding, events and client gifting.</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Card story={first} featured />
          {rest.map((s) => (<Card key={s.category} story={s} />))}
        </div>
      </div>
    </section>
  );
}
