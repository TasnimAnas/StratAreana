import { useState } from "react";
import Logo from "./Logo";

export default function Navbar({
  navItems,
  activeNavId,
  onNavItemClick,
  onLogoClick,
  title = "StratArena",
  subtitle = "AI-era skill operating system",
  ctaLabel = "Request Access",
  ctaHref = "#access",
  onCtaClick,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (itemId) => {
    if (onNavItemClick) {
      onNavItemClick(itemId);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/35 bg-white/65 backdrop-blur-xl">
      <nav className="mx-auto w-full max-w-7xl px-4 py-3 md:px-8">
        <div className="flex items-center justify-between gap-4">
          {onLogoClick ? (
            <button
              type="button"
              onClick={onLogoClick}
              className="flex items-center gap-3 text-left"
            >
              <Logo className="h-11 w-11" />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-slate-900">
                  {title}
                </p>
                <p className="text-xs text-teal-700">{subtitle}</p>
              </div>
            </button>
          ) : (
            <a href="#home" className="flex items-center gap-3">
              <Logo className="h-11 w-11" />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-slate-900">
                  {title}
                </p>
                <p className="text-xs text-teal-700">{subtitle}</p>
              </div>
            </a>
          )}

          <ul className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                {onNavItemClick ? (
                  <button
                    type="button"
                    className={`nav-pill ${activeNavId === item.id ? "bg-white text-slate-900 shadow-md" : ""}`}
                    onClick={() => onNavItemClick(item.id)}
                  >
                    {item.label}
                  </button>
                ) : (
                  <a className="nav-pill" href={`#${item.id}`}>
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="text-lg">{isMobileMenuOpen ? "×" : "☰"}</span>
            </button>

            {onCtaClick ? (
              <button
                type="button"
                onClick={onCtaClick}
                className="rounded-full bg-gradient-to-r from-sky-500 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-sky-200"
              >
                {ctaLabel}
              </button>
            ) : (
              <a
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-sky-500 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-sky-200"
              >
                {ctaLabel}
              </a>
            )}
          </div>
        </div>

        {isMobileMenuOpen && (
          <ul className="mt-3 grid gap-2 rounded-2xl border border-slate-200 bg-white/95 p-3 text-sm font-semibold text-slate-700 shadow-lg lg:hidden">
            {navItems.map((item) => (
              <li key={item.id}>
                {onNavItemClick ? (
                  <button
                    type="button"
                    className={`w-full rounded-xl px-3 py-2 text-left ${activeNavId === item.id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                ) : (
                  <a
                    className="block rounded-xl bg-slate-100 px-3 py-2"
                    href={`#${item.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
