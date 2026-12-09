import { HERO_STRIP_ITEMS, HIGHLIGHT_STRIP_LABEL } from "../../data/landingData";
import HighlightStripItem from "./HighlightStripItem";

export default function HighlightStrip() {
  return (
    <section aria-label="Sorotan utama" className="bg-brand-forest text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-12 text-xs sm:flex-row sm:items-center sm:gap-4 sm:px-6 lg:px-8">
        <span className="font-medium text-white/75">{HIGHLIGHT_STRIP_LABEL}</span>

        <div className="flex flex-wrap items-center gap-4 font-semibold text-brand-lime sm:gap-6 sm:text-sm">
          {HERO_STRIP_ITEMS.map((item, index) => (
            <HighlightStripItem key={item} label={item} showSeparator={index < HERO_STRIP_ITEMS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
