import { ArrowUpRight } from "lucide-react";
import { APP_URL, HOW_IT_WORKS_STEPS } from "../../data/landingData";

export default function HowItWorksSteps() {
  return (
    <div className="lg:col-span-7">
      <p className="text-xs font-bold tracking-widest text-brand-forest uppercase">MULAI DALAM SATU MENIT</p>

      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        Simpel dari awal, <span className="font-normal text-brand-muted">berguna seterusnya.</span>
      </h2>

      <ol className="mt-8 divide-y divide-black/10 border-b border-black/10">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <li key={step.number} className="flex items-start gap-4 py-5 first:pt-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-lime/35 text-[11px] font-extrabold text-brand-forest">
              {step.number}
            </span>
            <div>
              <h3 className="text-base font-bold text-brand-ink">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-brand-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-7">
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
