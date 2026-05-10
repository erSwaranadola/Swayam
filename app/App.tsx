"use client";

import { HeroSection } from "./components/HeroSection";
import { InteractiveCards } from "./components/InteractiveCards";
import { ImpactStats } from "./components/ImpactStats";
import { StudentSpotlight } from "./components/StudentSpotlight";
import { Footer } from "./components/Footer";
import { CursorGlow } from "./components/CursorGlow";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060a12]">
      <CursorGlow />
      <HeroSection />
      <InteractiveCards />
      <ImpactStats />
      <StudentSpotlight />
      <Footer />
    </div>
  );
}
