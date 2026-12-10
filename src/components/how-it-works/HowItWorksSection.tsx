import HowItWorksPhoneMockup from "./HowItWorksPhoneMockup";
import HowItWorksSteps from "./HowItWorksSteps";

export default function HowItWorksSection() {
  return (
    <section
      id="cara-kerja"
      aria-labelledby="how-it-works-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <HowItWorksPhoneMockup />
        <HowItWorksSteps />
      </div>
    </section>
  );
}
