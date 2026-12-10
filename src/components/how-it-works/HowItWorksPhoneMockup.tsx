import { MoreHorizontal, Plus, Wallet } from "lucide-react";
import { APP_URL, HERO_PREVIEW_DATA } from "../../data/landingData";

export default function HowItWorksPhoneMockup() {
  const previewActivities = HERO_PREVIEW_DATA.activities.slice(0, 2);

  return (
    <div className="lg:col-span-5">
      <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-[#e9ece6] px-5 py-8 sm:px-8 sm:py-10">
        {/* Decorative Lime Ring / Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lime/70 sm:h-64 sm:w-64"
        />

        {/* Phone Frame */}
        <div className="relative z-10 mx-auto max-w-67.5 rounded-[2.25rem] border-[5px] border-brand-ink bg-brand-surface p-4 shadow-xl">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-forest text-brand-lime">
                <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-extrabold text-brand-ink">UangJajan</span>
            </div>
            <MoreHorizontal className="h-4 w-4 text-brand-muted" aria-hidden="true" />
          </div>

          {/* Balance */}
          <div className="mt-2 text-left">
            <p className="text-[11px] text-brand-muted">Total saldo kamu</p>
            <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-brand-ink">{HERO_PREVIEW_DATA.balance}</p>
          </div>

          {/* Primary Action */}
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 flex w-full items-center justify-center gap-1 rounded-xl bg-brand-lime py-2 text-[11px] font-extrabold text-brand-forest transition-opacity hover:opacity-95"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Catat transaksi</span>
          </a>

          {/* Mini Activity List */}
          <div className="mt-4 space-y-2.5 text-left">
            {previewActivities.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-black/5 bg-brand-bg/70 px-2.5 py-2 text-[11px]"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-lime/40 text-[10px] font-extrabold text-brand-forest">
                    {item.initial}
                  </span>
                  <div className="leading-tight">
                    <p className="font-bold text-brand-ink">{item.title}</p>
                    <p className="text-[9px] text-brand-muted">{item.subtitle}</p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-extrabold ${item.isPositive ? "text-emerald-700" : "text-brand-ink"}`}
                >
                  {item.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
