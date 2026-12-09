import type { FeatureCardItem, NavLinkItem, StepItem } from "../types/landing";

export const APP_URL = "https://uangjajan-rky.vercel.app/";

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara kerja", href: "#cara-kerja" },
  { label: "Aplikasi", href: "#aplikasi" },
];

export const HIGHLIGHT_STRIP_LABEL = "Lebih dari sekadar catatan uang";

export const HERO_STRIP_ITEMS: string[] = ["Catat sekejap", "Target lebih dekat", "Belajar lebih bijak"];

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: "expense-tracking",
    code: "01 — CATAT",
    title: "Tahu ke mana uangmu pergi.",
    description: "Catat pemasukan dan pengeluaran dalam hitungan detik. Ringkas, rapi, tanpa ribet.",
    theme: "forest",
    visualType: "chart",
    bars: [28, 46, 36, 56, 32, 72, 42],
    highlightBarIndex: 5,
  },
  {
    id: "goal-progress",
    code: "02 — TARGET",
    title: "Impian terasa makin dekat.",
    description: "Buat target tabungan dan pantau progresnya. Sedikit demi sedikit tetap berarti.",
    theme: "lime",
    visualType: "goal",
    progressPercent: 68,
    progressCaption: "Rp4.250.000 dari Rp6.250.000",
  },
  {
    id: "smart-insight",
    code: "03 — PAHAMI",
    title: "Belajar dari kebiasaanmu.",
    description: "Dapatkan ringkasan yang mudah dimengerti agar keputusan berikutnya semakin baik.",
    theme: "light",
    visualType: "insight",
    insightLabel: "Pengeluaran turun",
    insightValue: "18% minggu ini",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: "1",
    title: "Buka aplikasi UangJajan",
    description: "Langsung masuk ke dashboard web dan mulai atur preferensi keuanganmu.",
  },
  {
    number: "2",
    title: "Catat transaksi & target",
    description: "Masukkan uang jajan harian, pengeluaran, serta target tabungan yang ingin dicapai.",
  },
  {
    number: "3",
    title: "Pantau laporan tiap periode",
    description: "Cek proporsi pengeluaran dan alokasi dana supaya uangmu selalu terkendali.",
  },
];
