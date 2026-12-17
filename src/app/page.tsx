import { Navbar } from "@/components/navigation/Navbar";
import { ScrollProgressBar } from "@/components/navigation/ScrollProgressBar";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/intro/Intro";
import { AboutSection } from "@/components/about/AboutSection";
import { FeaturedWork } from "@/components/featured/FeaturedWork";
import { Toolkit } from "@/components/toolkit/Toolkit";
import { JourneyRows } from "@/components/journey/JourneyRows";
import { CurrentlyBuilding } from "@/components/currently/CurrentlyBuilding";
import { Metrics } from "@/components/metrics/Metrics";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-void text-white">
      {/* Curtain layer: opaque and above the footer so it can slide off it. */}
      <div className="relative z-10 bg-void">
        <ScrollProgressBar />
        <Navbar />
        <main>
          <Hero />
          {/* 01 — Intro statement */}
          <Intro />
          {/* 02 — About & Capabilities (Combined Section 2 & 3) */}
          <AboutSection />
          {/* 04 — All Projects (Combined Section 4) */}
          <FeaturedWork />
          <Toolkit />
          <JourneyRows />
          <CurrentlyBuilding />
          <Metrics />
          <Contact />
        </main>
      </div>
      <Footer />
    </div>
  );
}
