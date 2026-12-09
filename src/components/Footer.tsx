import { FOOTER_DATA } from "../data/landingData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-forest text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white">
          <img src="/uangjajanlogo.svg" alt="UangJajan Logo" className="h-8 w-8" />

          <span>{FOOTER_DATA.brandName}</span>
        </a>

        <p className="text-xs text-white/65 sm:text-center">{FOOTER_DATA.tagline}</p>

        <p className="text-xs text-white/55">
          © {currentYear} {FOOTER_DATA.copyrightBrand}
        </p>
      </div>
    </footer>
  );
}
