import CtaBannerSection from "./components/CtaBannerSection";
import FeaturesSection from "./components/features/FeaturesSection";
import Footer from "./components/Footer";
import HeroSection from "./components/hero/HeroSection";
import HighlightStrip from "./components/highlight-strip/HighlightStrip";
import HowItWorksSection from "./components/how-it-works/HowItWorksSection";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <Navbar />
      <main>
        <HeroSection />
        <HighlightStrip />
        <FeaturesSection />
        <HowItWorksSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
