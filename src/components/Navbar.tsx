import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { APP_URL, NAV_LINKS } from "../data/landingData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(NAV_LINKS[0]?.href ?? "#fitur");

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => ({
      href: item.href,
      element: document.querySelector<HTMLElement>(item.href),
    })).filter((entry): entry is { href: string; element: HTMLElement } => entry.element !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 160;
      let currentHref = sections[0].href;

      for (const { href, element } of sections) {
        if (element.offsetTop <= scrollMarker) {
          currentHref = href;
        }
      }

      setActiveHref(currentHref);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoSrc = `${import.meta.env.BASE_URL}uangjajanlogo.svg`;

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-brand-bg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 text-lg font-bold text-brand-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-forest text-brand-lime">
            <img src={logoSrc} alt="UangJajan Logo" className="h-8 w-8 object-contain" />
          </span>
          <span>UangJajan</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-brand-forest font-semibold text-white"
                    : "font-medium text-brand-muted hover:text-brand-forest"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-forest-hover"
          >
            <span>Buka Aplikasi</span>
            <ArrowUpRight className="h-4 w-4 text-brand-lime" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu navigasi"
          aria-expanded={mobileMenuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-brand-surface text-brand-ink md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-black/5 bg-brand-surface px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-brand-forest/10 font-semibold text-brand-forest"
                      : "font-medium text-brand-ink hover:bg-black/5"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-forest px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Buka Aplikasi UangJajan</span>
              <ArrowUpRight className="h-4 w-4 text-brand-lime" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
