import { ArrowUpRight } from "lucide-react";
import { APP_URL, HOW_IT_WORKS_STEPS } from "../data/landingData";

export default function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-xs rounded-4xl border-4 border-brand-forest bg-brand-surface p-5 shadow-md">
            <div className="flex items-center justify-between border-b border-black/10 pb-3 text-xs font-bold text-brand-forest">
              <span>UangJajan</span>
              <span className="rounded-full bg-brand-lime px-2.5 py-0.5 text-[11px]">Web App</span>
            </div>
            <p className="mt-4 text-xs text-brand-muted">Ringkasan Cepat</p>
            <p className="mt-1 text-2xl font-extrabold text-brand-ink">Rp2.450.000</p>
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between rounded-xl bg-brand-bg px-3 py-2.5">
                <span className="text-brand-muted">Pemasukan</span>
                <span className="font-bold text-brand-forest">+Rp3.200.000</span>
              </div>
              <div className="flex justify-between rounded-xl bg-brand-bg px-3 py-2.5">
                <span className="text-brand-muted">Pengeluaran</span>
                <span className="font-bold text-brand-ink">-Rp750.000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-widest text-brand-forest uppercase">MULAI DALAM SATU MENIT</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
            Simpel dari awal, <span className="font-semibold text-brand-forest italic">berguna seterusnya.</span>
          </h2>

          <ol className="mt-8 space-y-5">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li key={step.number} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-lime text-sm font-extrabold text-brand-forest">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-base font-bold text-brand-ink">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8">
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
      </div>
    </section>
  );
}
