"use client";
import { useRef, type ElementType } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = {
  text: string;            // "\n" = line break, *word* = accent colour
  as?: ElementType;
  className?: string;
  accentClass?: string;
  immediate?: boolean;     // animate on load instead of on scroll
  delay?: number;
};

export function SplitHeading({ text, as: Tag = "h2", className, accentClass = "text-blue", immediate = false, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const words = ref.current?.querySelectorAll("[data-w]");
      if (!words?.length) return;
      gsap.from(words, {
        yPercent: 118, rotate: 5, duration: 1.15, ease: "expo.out", stagger: 0.05, delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: "top 88%", once: true },
      });
    });
  }, { scope: ref });

  const lines = text.split("\n");
  return (
    <Tag ref={ref} className={cn("display", className)} aria-label={text.replace(/\*|\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((raw, wi) => {
            const accent = raw.startsWith("*") || raw.endsWith("*");
            const word = raw.replace(/\*/g, "");
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                <span data-w {...(accent ? { "data-accent": "" } : {})} className={cn("inline-block will-change-transform", accent && accentClass)}>{word}</span>
                {" "}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
