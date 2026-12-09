export interface NavLinkItem {
  label: string;
  href: string;
}

export type FeatureCardTheme = "forest" | "lime" | "light";

export type FeatureVisualType = "chart" | "goal" | "insight";

export interface FeatureCardItem {
  id: string;
  code: string;
  title: string;
  description: string;
  theme: FeatureCardTheme;
  visualType: FeatureVisualType;
  bars?: number[];
  highlightBarIndex?: number;
  progressPercent?: number;
  progressCaption?: string;
  insightLabel?: string;
  insightValue?: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface HeroActivityItem {
  id: string;
  initial: string;
  title: string;
  subtitle: string;
  amount: string;
  isPositive?: boolean;
}
