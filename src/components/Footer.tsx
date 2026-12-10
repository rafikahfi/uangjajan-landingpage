import { FOOTER_DATA } from "../data/landingData";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const logoSrc = `${import.meta.env.BASE_URL}uangjajanlogo.svg`;

  return (
    <footer className="border-t border-white/10 bg-brand-forest text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:gap-6 sm:py-6 sm:px-6 sm:text-left lg:px-8">
        <a href="#" className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-white">
          <img src={logoSrc} alt="UangJajan Logo" className="h-8 w-8 object-contain" />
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
