"use client";
// Adapted from Aceternity UI "Hover Border Gradient" (21st.dev #1349): light theme, brand blue, reduced-motion safe.
import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const spot = (size: string, at: string) => `radial-gradient(${size} at ${at}, #2250ff 0%, rgba(34, 80, 255, 0) 100%)`;
// top, left, bottom, right
const path = [spot("28% 70%", "50% 0%"), spot("20% 60%", "0% 50%"), spot("28% 70%", "50% 100%"), spot("20% 60%", "100% 50%")];
const full = spot("90% 190%", "50% 50%");

export function HoverBorderGradient({ children, className, duration = 1 }: { children: ReactNode; className?: string; duration?: number }) {
  const [hovered, setHovered] = useState(false);
  const [step, setStep] = useState(0);
  const still = useReducedMotion();

  useEffect(() => {
    if (hovered || still) return;
    const id = setInterval(() => setStep((s) => (s + 3) % 4), duration * 1000); // clockwise
    return () => clearInterval(id);
  }, [hovered, still, duration]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-fit rounded-full bg-fg/10 p-[1.5px] shadow-[0_8px_24px_-14px_rgba(23,23,26,.25)]"
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-full blur-[2px]"
        initial={{ background: path[0] }}
        animate={{ background: hovered ? full : path[step] }}
        transition={{ ease: "linear", duration: still ? 0 : duration }}
      />
      <div className={cn("relative z-10 rounded-full bg-white px-4 py-1.5", className)}>{children}</div>
    </div>
  );
}
