import { TrendingDown } from "lucide-react";
import type { FeatureCardItem } from "../../types/landing";

interface FeatureVisualsProps {
  card: FeatureCardItem;
}

const DEFAULT_BAR_HEIGHTS = [24, 44, 32, 56, 28, 72, 42];

export default function FeatureVisuals({ card }: FeatureVisualsProps) {
  if (card.visualType === "chart") {
    const bars = card.bars ?? DEFAULT_BAR_HEIGHTS;
    const highlightIdx = card.highlightBarIndex ?? bars.length - 2;

    return (
      <div className="mt-8 flex h-20 items-end gap-2 pt-2" aria-hidden="true">
        {bars.map((heightPx, idx) => {
          const isHighlighted = idx === highlightIdx;
          return (
            <div
              key={`${card.id}-bar-${idx}`}
              style={{ height: `${heightPx}px` }}
              className={`flex-1 rounded-t-md transition-all ${isHighlighted ? "bg-brand-lime" : "bg-white/20"}`}
            />
          );
        })}
      </div>
    );
  }

  if (card.visualType === "goal") {
    const percent = card.progressPercent ?? 68;

    return (
      <div className="mt-8">
        <p className="text-3xl font-extrabold tracking-tight text-brand-forest sm:text-4xl">{percent}%</p>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-brand-forest/20">
          <div className="h-full rounded-full bg-brand-forest" style={{ width: `${percent}%` }} />
        </div>

        {card.progressCaption && (
          <p className="mt-2.5 text-xs font-medium text-brand-forest/75">{card.progressCaption}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-2xl border border-black/5 bg-brand-bg px-4 py-3.5">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-forest/10 text-brand-forest">
          <TrendingDown className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="leading-snug">
          <span className="block text-[11px] font-medium text-brand-muted">
            {card.insightLabel ?? "Pengeluaran turun"}
          </span>
          <span className="block text-sm font-extrabold text-brand-ink">{card.insightValue ?? "18% minggu ini"}</span>
        </div>
      </div>
    </div>
  );
}
