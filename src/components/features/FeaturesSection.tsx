import { FEATURE_CARDS } from "../../data/landingData";
import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
  return (
    <section id="fitur" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-widest text-brand-forest uppercase">DIBUAT UNTUK KESEHARIANMU</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Kelola uang tanpa <span className="font-normal text-brand-muted">bikin pusing.</span>
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-brand-muted">
          Dari uang saku sampai target impian, semua jadi lebih mudah dipahami dan menyenangkan dijalani.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {FEATURE_CARDS.map((card) => (
          <FeatureCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
