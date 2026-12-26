import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Inter_Tight({ variable: "--font-display-face", subsets: ["latin"], display: "swap", weight: ["500", "600", "700"] });
const serif = Instrument_Serif({ variable: "--font-serif-face", subsets: ["latin"], display: "swap", weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Versus — Corporate gifting, done properly",
  description: "Design, pack and ship branded gifts for your team, clients and events. One platform, from first mockup to doorstep.",
  openGraph: { title: "Versus — Corporate gifting, done properly", description: "Custom swag and gifting platform for modern teams.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-fg">Skip to content</a>
        <SmoothScroll>
          <Cursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
