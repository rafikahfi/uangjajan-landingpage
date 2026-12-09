import { ArrowRight } from "lucide-react";
import { APP_URL } from "../data/landingData";

export default function CtaBannerSection() {
  return (
    <section id="aplikasi" className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pb-20">
      <div className="rounded-3xl bg-brand-forest px-6 py-12 text-center text-white sm:px-10 sm:py-14">
        <p className="text-xs font-bold tracking-widest text-brand-lime uppercase">SAATNYA MULAI</p>
        <h2 className="mx-auto mt-3 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          Jadikan setiap rupiah <span className="text-brand-lime italic">lebih berarti.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/75">
          Mulai catat transaksi dan atur target tabunganmu sekarang di aplikasi web UangJajan.
        </p>
        <div className="mt-7">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-lime px-7 py-3.5 text-sm font-extrabold text-brand-forest transition-transform hover:scale-[1.02]"
          >
            <span>Mulai sekarang</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
