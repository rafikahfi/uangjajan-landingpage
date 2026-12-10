import { ArrowUpRight } from "lucide-react";
import { APP_URL, HOW_IT_WORKS_STEPS } from "../../data/landingData";

export default function HowItWorksSteps() {
  return (
    <div className="lg:col-span-7">
      <div className="text-center lg:text-left">
        <div className="inline-flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.18em] text-brand-forest uppercase lg:justify-start">
          <span aria-hidden="true" className="hidden h-px w-4 bg-brand-lime lg:inline-block" />
          <span>MULAI DALAM SATU MENIT</span>
        </div>

        <h2
          id="how-it-works-heading"
          className="mt-3 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
        >
          Simpel dari awal, <span className="block font-normal text-brand-muted sm:inline">berguna seterusnya.</span>
        </h2>
      </div>

      <ol className="mt-8 divide-y divide-black/10 border-b border-black/10 text-left">
        {HOW_IT_WORKS_STEPS.map((step, index) => (
          <li key={step.number} className="flex items-start gap-4 py-5 first:pt-0">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[11px] font-extrabold ${
                index === 0 ? "bg-brand-lime text-brand-forest" : "bg-black/6 text-brand-muted"
              }`}
            >
              {step.number}
            </span>
            <div>
              <h3 className="text-base font-bold text-brand-ink">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-brand-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-7 flex justify-center lg:justify-start">
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-forest-hover"
        >
          <span>Langsung ke UangJajan</span>
          <ArrowUpRight className="h-4 w-4 text-brand-lime" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
