import { ArrowDownLeft, ArrowUpRight, Check, Plus, Sparkles, Wallet } from "lucide-react";
import { APP_URL, HERO_PREVIEW_DATA } from "../../data/landingData";

const MINI_TABS = ["Beranda", "Transaksi", "Target", "Laporan"];

export default function HeroPreviewMockup() {
  return (
    <div className="relative lg:col-span-7">
      {/* Floating Badge Top Right */}
      <div className="z-10 mb-3 ml-auto flex w-fit items-center gap-2.5 rounded-2xl border border-black/10 bg-brand-surface px-3.5 py-2.5 shadow-md sm:absolute sm:-top-4 sm:-right-3 sm:mb-0">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-lime text-brand-forest">
          <Check className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="text-left text-xs leading-tight">
          <span className="block text-[10px] text-brand-muted">{HERO_PREVIEW_DATA.floatingTopBadge.label}</span>
          <span className="font-bold text-brand-ink">{HERO_PREVIEW_DATA.floatingTopBadge.value}</span>
        </div>
      </div>

      {/* Main App Window Preview */}
      <div className="rounded-3xl border border-black/10 bg-brand-surface p-4 shadow-xl sm:p-5">
        {/* Mini App Topbar */}
        <div className="flex items-center justify-between gap-2 border-b border-black/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-forest text-brand-lime">
              <Wallet className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-extrabold text-brand-ink">UangJajan</span>
          </div>

          <div className="hidden items-center gap-1 md:flex">
            {MINI_TABS.map((tab, index) => (
              <span
                key={tab}
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                  index === 0 ? "bg-brand-forest text-white" : "text-brand-muted"
                }`}
              >
                {tab}
              </span>
            ))}
          </div>

          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-900 md:hidden">
            R
          </span>
        </div>

        {/* Greeting */}
        <div className="mt-4 text-left">
          <p className="text-[11px] text-brand-muted">Kamis, 15 Juni</p>
          <h2 className="text-base font-extrabold text-brand-ink sm:text-lg">
            {HERO_PREVIEW_DATA.greetingTitle}{" "}
            <span className="font-semibold text-brand-muted">{HERO_PREVIEW_DATA.greetingSubtitle}</span>
          </h2>
        </div>

        {/* Balance + Goal Split Cards */}
        <div className="mt-3.5 grid grid-cols-1 gap-3.5 text-left md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl bg-brand-forest p-4 text-white md:col-span-7">
            <div>
              <p className="text-[11px] text-white/70">Total saldo kamu</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{HERO_PREVIEW_DATA.balance}</p>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1 text-brand-lime">
                  <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Uang masuk {HERO_PREVIEW_DATA.income}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-orange-200">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Uang keluar {HERO_PREVIEW_DATA.expense}</span>
                </span>
              </div>
            </div>

            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-lime px-3.5 py-2 text-xs font-extrabold text-brand-forest transition-opacity hover:opacity-95"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Catat transaksi</span>
            </a>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-brand-lime p-4 text-brand-forest md:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold">{HERO_PREVIEW_DATA.goalTitle}</span>
              <span className="rounded-full bg-brand-forest px-2 py-0.5 text-[9px] font-extrabold text-brand-lime uppercase">
                TARGET AKTIF
              </span>
            </div>

            <p className="mt-2 text-xl font-extrabold tracking-tight">{HERO_PREVIEW_DATA.goalAmount}</p>

            <div className="mt-3">
              <div className="h-2 w-full overflow-hidden rounded-full bg-brand-forest/15">
                <div
                  className="h-full rounded-full bg-brand-forest"
                  style={{ width: `${HERO_PREVIEW_DATA.goalProgressPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] font-bold">
                <span>{HERO_PREVIEW_DATA.goalProgressText}</span>
                <span>{HERO_PREVIEW_DATA.goalRemaining}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity List + Floating Savings Badge */}
        <div className="relative mt-4 rounded-2xl border border-black/5 bg-brand-bg/70 p-3.5 text-left">
          <div className="z-10 mb-3 flex w-fit items-center gap-2.5 rounded-2xl border border-black/10 bg-brand-surface px-3.5 py-2 shadow-md md:absolute md:-bottom-7 md:-left-6 md:mb-0">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-forest text-brand-lime">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="text-xs leading-tight">
              <span className="block text-[10px] text-brand-muted">{HERO_PREVIEW_DATA.floatingBottomBadge.label}</span>
              <span className="font-extrabold text-brand-ink">{HERO_PREVIEW_DATA.floatingBottomBadge.value}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-brand-ink">Aktivitas terbaru</span>
            <span className="text-[11px] font-semibold text-brand-muted">Lihat semua</span>
          </div>

          <ul className="mt-2.5 divide-y divide-black/5 text-xs">
            {HERO_PREVIEW_DATA.activities.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-2 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-surface text-[11px] font-bold text-brand-ink shadow-2xs">
                    {item.initial}
                  </span>
                  <div>
                    <p className="font-bold text-brand-ink">{item.title}</p>
                    <p className="text-[10px] text-brand-muted">{item.subtitle}</p>
                  </div>
                </div>
                <span className={`font-extrabold ${item.isPositive ? "text-emerald-700" : "text-brand-ink"}`}>
                  {item.amount}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
