import { FEATURE_CARDS } from "../../data/landingData";
import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
  return (
    <section
      id="fitur"
      aria-labelledby="features-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.18em] text-brand-forest uppercase">
            <span aria-hidden="true" className="hidden h-px w-4 bg-brand-lime lg:inline-block" />
            <span>DIBUAT UNTUK KESEHARIANMU</span>
          </div>

          <h2
            id="features-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            Kelola uang tanpa <span className="block font-normal text-brand-muted sm:inline">bikin pusing.</span>
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-brand-muted">
          Catat transaksi, atur anggaran, dan pantau tabunganmu dalam satu aplikasi yang praktis dan mudah digunakan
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
