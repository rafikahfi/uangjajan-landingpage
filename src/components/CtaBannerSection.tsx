import { ArrowUpRight } from "lucide-react";
import { APP_URL, CTA_BANNER_DATA } from "../data/landingData";

export default function CtaBannerSection() {
  return (
    <section
      id="aplikasi"
      aria-labelledby="cta-banner-heading"
      className="relative overflow-hidden bg-brand-forest px-4 py-16 text-center text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Subtle Concentric Decorative Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/6 bg-white/3 sm:h-115 sm:w-115"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/3 sm:h-75 sm:w-75"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="inline-flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.2em] text-brand-lime uppercase">
          <span aria-hidden="true" className="hidden h-px w-4 bg-brand-lime/70 lg:inline-block" />
          <span>{CTA_BANNER_DATA.eyebrow}</span>
        </div>

        <h2
          id="cta-banner-heading"
          className="mx-auto mt-4 max-w-[14ch] text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:max-w-none sm:text-5xl sm:leading-[1.1] lg:text-[3.35rem]"
        >
          {CTA_BANNER_DATA.titlePrefix}{" "}
          <span className="mt-1 block font-semibold text-brand-lime sm:mt-0 sm:inline">
            {CTA_BANNER_DATA.titleHighlight}
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/75 sm:max-w-lg sm:text-base">
          {CTA_BANNER_DATA.description}
        </p>

        <div className="mt-8">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-lime px-7 py-3.5 text-sm font-extrabold text-brand-forest shadow-md transition-transform hover:scale-[1.02] hover:brightness-105"
          >
            <span>{CTA_BANNER_DATA.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-4 text-[11px] font-medium text-white/55">{CTA_BANNER_DATA.footnote}</p>
      </div>
    </section>
  );
}
