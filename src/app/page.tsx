import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { VersusSplit } from "@/components/sections/VersusSplit";
import { Process } from "@/components/sections/Process";
import { Showcase } from "@/components/sections/Showcase";
import { Platform } from "@/components/sections/Platform";
import { Reach } from "@/components/sections/Reach";
import { Pricing } from "@/components/sections/Pricing";
import { Stories } from "@/components/sections/Stories";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <VersusSplit />
        <Process />
        <Showcase />
        <Platform />
        <Reach />
        <Pricing />
        <Stories />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
