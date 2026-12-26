import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

// One variable family; the optical-size axis switches to the Display cut at headline sizes.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap", axes: ["opsz"] });

export const metadata: Metadata = {
  title: "Versus — Corporate gifting, done properly",
  description: "Design, pack and ship branded gifts for your team, clients and events. One platform, from first mockup to doorstep.",
  openGraph: { title: "Versus — Corporate gifting, done properly", description: "Custom swag and gifting platform for modern teams.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
