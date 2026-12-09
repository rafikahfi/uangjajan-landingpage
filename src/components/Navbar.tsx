import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { APP_URL, NAV_LINKS } from "../data/landingData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-brand-bg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 text-lg font-bold text-brand-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-forest text-brand-lime">
            <img src="/uangjajanlogo.svg" alt="UangJajan Logo" className="h-8 w-8" />
          </span>
          <span>UangJajan</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-forest"
            >
              {item.label}
            </a>
          ))}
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
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm font-medium text-brand-ink"
              >
                {item.label}
              </a>
            ))}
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
