import Logo from "./Logo";

export default function Navbar({
  navItems,
  activeNavId,
  onNavItemClick,
  title = "StratArena",
  subtitle = "AI-era skill operating system",
  ctaLabel = "Request Access",
  ctaHref = "#access",
  onCtaClick,
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/35 bg-white/65 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <a href="#home" className="flex items-center gap-3">
          <Logo className="h-11 w-11" />
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-slate-900">
              {title}
            </p>
            <p className="text-xs text-teal-700">{subtitle}</p>
          </div>
        </a>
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
      </nav>
    </header>
  );
}
