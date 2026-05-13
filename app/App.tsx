import dynamic from "next/dynamic";
import { PartnershipsSection } from "./components/PartnershipsSection";
import { HeroSection } from "./components/HeroSection";
import { LivingAtmosphere } from "./components/LivingAtmosphere";

const InteractiveCards = dynamic(() =>
  import("./components/InteractiveCards").then((m) => ({ default: m.InteractiveCards })),
);
const ImpactStats = dynamic(() => import("./components/ImpactStats").then((m) => ({ default: m.ImpactStats })));
const GlobalFootprint = dynamic(() =>
  import("./components/GlobalFootprint").then((m) => ({ default: m.GlobalFootprint })),
);
const StudentSpotlight = dynamic(() =>
  import("./components/StudentSpotlight").then((m) => ({ default: m.StudentSpotlight })),
);
const MovementTimeline = dynamic(() =>
  import("./components/MovementTimeline").then((m) => ({ default: m.MovementTimeline })),
);
const GetInvolved = dynamic(() => import("./components/GetInvolved").then((m) => ({ default: m.GetInvolved })));
const Footer = dynamic(() => import("./components/Footer").then((m) => ({ default: m.Footer })));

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
