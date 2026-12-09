import { ArrowUpRight, PlayCircle } from "lucide-react";
import { APP_URL } from "../../data/landingData";

const USER_INITIALS = ["A", "R", "D"];

export default function HeroContent() {
  return (
    <div className="lg:col-span-5">
      <p className="text-xs font-bold tracking-widest text-brand-forest uppercase">
        TEMAN FINANSIAL ANAK MUDA INDONESIA
      </p>

      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
        Uang jajan, <span className="font-semibold text-brand-forest italic">naik level.</span>
      </h1>

      <p className="mt-4 max-w-md text-base leading-relaxed text-brand-muted">
        Catat pengeluaran, kejar target, dan belajar mengatur uang—semuanya dalam satu tempat yang simpel.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand-forest px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-transform hover:scale-[1.01] hover:bg-brand-forest-hover"
        >
          <span>Coba UangJajan</span>
          <ArrowUpRight className="h-4 w-4 text-brand-lime" aria-hidden="true" />
        </a>

        <a
          href="#cara-kerja"
          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-brand-surface px-5 py-3.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-black/5"
        >
          <PlayCircle className="h-4 w-4 text-brand-forest" aria-hidden="true" />
          <span>Lihat cara kerjanya</span>
        </a>
      </div>

      <div className="mt-7 flex items-center gap-3">
        <div className="flex -space-x-2">
          {USER_INITIALS.map((initial, idx) => (
            <span
              key={initial}
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-bg text-xs font-bold ${
                idx === 0
                  ? "bg-orange-200 text-orange-950"
                  : idx === 1
                    ? "bg-emerald-200 text-emerald-950"
                    : "bg-lime-200 text-lime-950"
              }`}
            >
              {initial}
            </span>
          ))}
        </div>
        <div className="text-xs leading-tight">
          <p className="font-extrabold text-brand-ink">4,9/5</p>
          <p className="text-brand-muted">disukai pengguna muda</p>
        </div>
      </div>
    </div>
  );
}
