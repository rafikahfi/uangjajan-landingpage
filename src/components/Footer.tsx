import { Wallet } from "lucide-react";
import { APP_URL, NAV_LINKS } from "../data/landingData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-forest text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 text-base font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-brand-lime">
            <Wallet className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>UangJajan</span>
        </a>

        <div className="flex flex-wrap items-center gap-6 text-xs text-white/75">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-brand-lime">
              {item.label}
            </a>
          ))}
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-lime hover:underline"
          >
            Buka Aplikasi
          </a>
        </div>

        <p className="text-xs text-white/55">© {new Date().getFullYear()} UangJajan</p>
      </div>
    </footer>
  );
}
