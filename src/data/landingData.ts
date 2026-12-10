import type { FeatureCardItem, HeroActivityItem, NavLinkItem, StepItem } from "../types/landing";

export const HERO_PREVIEW_DATA = {
  greetingTitle: "Halo, Rafi!",
  greetingSubtitle: "Atur uangmu hari ini.",
  balance: "Rp2.450.000",
  income: "Rp3.200.000",
  expense: "Rp750.000",
  goalTitle: "Laptop Impian",
  goalAmount: "Rp4.250.000",
  goalProgressText: "68% terkumpul",
  goalProgressPercent: 68,
  goalRemaining: "Rp2.000.000",
  floatingTopBadge: {
    label: "Target tabungan",
    value: "Laptop Impian",
  },
  floatingBottomBadge: {
    label: "Hemat mingguan",
    value: "Rp125.000",
  },
  activities: [
    {
      id: "1",
      initial: "F",
      title: "Makan siang",
      subtitle: "Makanan · Hari ini",
      amount: "-Rp35.000",
    },
    {
      id: "2",
      initial: "H",
      title: "Uang saku bulanan",
      subtitle: "Pemasukan · 12 Des",
      amount: "+Rp500.000",
      isPositive: true,
    },
    {
      id: "3",
      initial: "K",
      title: "Kojek",
      subtitle: "Transportasi · Kemarin",
      amount: "-Rp18.000",
    },
  ] satisfies HeroActivityItem[],
};
export const APP_URL = "https://uangjajan-rky.vercel.app/";

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara kerja", href: "#cara-kerja" },
  { label: "Aplikasi", href: "#aplikasi" },
];

export const HIGHLIGHT_STRIP_LABEL = "Lebih dari sekadar catatan uang";

export const HERO_STRIP_ITEMS: string[] = ["Catat transaksi", "Atur tabungan", "Pantau keuangan"];

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: "expense-tracking",
    code: "01 — TRANSAKSI",
    title: "Pantau ke mana uangmu pergi.",
    description:
      "Catat pemasukan, pengeluaran, dan tabungan dalam satu tempat. Semua transaksi tersusun rapi dan mudah dipantau.",
    theme: "forest",
    visualType: "chart",
    bars: [28, 46, 36, 56, 32, 72, 42],
    highlightBarIndex: 5,
  },
  {
    id: "goal-progress",
    code: "02 — TARGET",
    title: "Raih target tabunganmu",
    description: "Buat target tabungan dan pantau progresnya. Sedikit demi sedikit tetap berarti.",
    theme: "lime",
    visualType: "goal",
    progressPercent: 68,
    progressCaption: "Rp4.250.000 dari Rp6.250.000",
  },
  {
    id: "smart-insight",
    code: "03 — LAPORAN",
    title: "Pahami kondisi keuanganmu.",
    description: "Dapatkan ringkasan yang mudah dimengerti agar keputusan berikutnya semakin baik.",
    theme: "light",
    visualType: "insight",
    insightLabel: "Pengeluaran turun",
    insightValue: "18% minggu ini",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Mulai dengan mudah",
    description: "Masuk menggunakan Google atau langsung coba sebagai Guest.",
  },
  {
    number: "02",
    title: "Catat aktivitas keuanganmu",
    description: "Tambahkan pemasukan, pengeluaran, dan tabungan sehari-hari.",
  },
  {
    number: "03",
    title: "Pantau perkembanganmu",
    description: "Lihat laporan keuangan, kelola anggaran, dan pantau target tabungan.",
  },

  {
    number: "04",
    title: "Pasang UangJajan di HP",
    description:
      "Tambahkan UangJajan ke layar utama dan akses seperti aplikasi biasa, tanpa perlu mengunduh dari Play Store.",
  },
];

export const CTA_BANNER_DATA = {
  eyebrow: "SAATNYA MULAI",
  titlePrefix: "Jadikan setiap rupiah",
  titleHighlight: "lebih berarti.",
  description: "Mulai perjalanan finansialmu hari ini. Gratis, mudah, dan dibuat untukmu.",
  ctaLabel: "Mulai sekarang",
  footnote: "Tanpa kartu kredit · Gratis selamanya",
};

export const FOOTER_DATA = {
  brandName: "UangJajan",
  tagline: "Teman bertumbuh untuk setiap rupiahmu.",
  copyrightBrand: "UangJajan",
};
