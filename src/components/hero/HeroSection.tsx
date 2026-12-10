import HeroContent from "./HeroContent";
import HeroPreviewMockup from "./HeroPreviewMockup";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 pb-14 mt-5  sm:px-6 sm:pt-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <HeroContent />
        <HeroPreviewMockup />
      </div>
    </section>
  );
}
