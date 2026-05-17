import { Footer } from "./components/Footer";
import { GetInvolved } from "./components/GetInvolved";
import { GlobalFootprint } from "./components/GlobalFootprint";
import { HeroSection } from "./components/HeroSection";
import { ImpactStats } from "./components/ImpactStats";
import { InteractiveCards } from "./components/InteractiveCards";
import { LivingAtmosphere } from "./components/LivingAtmosphere";
import { MovementTimeline } from "./components/MovementTimeline";
import { PartnershipsSection } from "./components/PartnershipsSection";
import { StudentSpotlight } from "./components/StudentSpotlight";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <LivingAtmosphere />
      <main className="relative z-10">
        <HeroSection />
        <InteractiveCards />
        <ImpactStats />
        <GlobalFootprint />
        <PartnershipsSection />
        <StudentSpotlight />
        <MovementTimeline />
        <GetInvolved />
        <Footer />
      </main>
    </div>
  );
}
