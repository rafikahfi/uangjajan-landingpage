import { ArrowUpDown, Disc, Zap } from "lucide-react";
import type { FeatureCardItem, FeatureCardTheme } from "../../types/landing";
import FeatureVisuals from "./FeatureVisuals";

function getCardStyles(theme: FeatureCardTheme) {
  if (theme === "forest") {
    return {
      wrapper: "bg-brand-forest text-white border-transparent",
      iconBox: "bg-white/10 text-white",
      code: "text-brand-lime",
      desc: "text-white/75",
    };
  }

  if (theme === "lime") {
    return {
      wrapper: "bg-brand-lime text-brand-forest border-transparent",
      iconBox: "bg-brand-forest/10 text-brand-forest",
      code: "text-brand-forest/75",
      desc: "text-brand-forest/80",
    };
  }

  return {
    wrapper: "bg-brand-surface text-brand-ink border-black/10",
    iconBox: "bg-brand-bg text-brand-ink",
    code: "text-brand-muted",
    desc: "text-brand-muted",
  };
}

function renderTopIcon(visualType: FeatureCardItem["visualType"]) {
  if (visualType === "chart") {
    return <ArrowUpDown className="h-4 w-4" aria-hidden="true" />;
  }
  if (visualType === "goal") {
    return <Disc className="h-4 w-4" aria-hidden="true" />;
  }
  return <Zap className="h-4 w-4" aria-hidden="true" />;
}

interface FeatureCardProps {
  card: FeatureCardItem;
}

export default function FeatureCard({ card }: FeatureCardProps) {
  const styles = getCardStyles(card.theme);

  return (
    <article
      className={`flex flex-col justify-between rounded-3xl border p-6 text-left shadow-xs sm:p-7 ${styles.wrapper}`}
    >
      <div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${styles.iconBox}`}>
          {renderTopIcon(card.visualType)}
        </div>

        <p className={`mt-6 text-[11px] font-bold tracking-widest uppercase ${styles.code}`}>{card.code}</p>

        <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-[1.65rem] sm:leading-snug">
          {card.title}
        </h3>

        <p className={`mt-3 text-sm leading-relaxed ${styles.desc}`}>{card.description}</p>
      </div>

      <FeatureVisuals card={card} />
    </article>
  );
}
