import { HERO_STRIP_ITEMS, HIGHLIGHT_STRIP_LABEL } from "../../data/landingData";
import HighlightStripItem from "./HighlightStripItem";

export default function HighlightStrip() {
  return (
    <section aria-label="Sorotan utama" className="bg-brand-forest text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-center sm:flex-row sm:gap-4 sm:py-28 sm:px-6 sm:text-left lg:px-8">
        <span className="text-xs font-medium text-white/70">{HIGHLIGHT_STRIP_LABEL}</span>

        <div className="flex flex-col items-center gap-3 text-sm font-semibold text-brand-lime sm:flex-row sm:flex-wrap sm:gap-6">
          {HERO_STRIP_ITEMS.map((item, index) => (
            <HighlightStripItem key={item} label={item} showSeparator={index < HERO_STRIP_ITEMS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
