import { businessConfig } from "@/lib/business";

const navItems = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#work", label: "Work" },
  { href: "#area", label: "Service Area" },
  { href: "#quote", label: "Quote" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-green-950/10 bg-stone-50/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="text-xl font-bold tracking-normal text-green-950"
          aria-label={`${businessConfig.name} home`}
        >
          {businessConfig.name}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-700 transition hover:text-green-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#quote"
          className="inline-flex items-center justify-center rounded-md bg-green-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-800/20"
        >
          {businessConfig.ctas.quote}
        </a>
      </div>

      <nav
        className="flex gap-5 overflow-x-auto border-t border-green-950/10 px-4 py-3 text-sm font-medium text-stone-700 sm:px-6 lg:hidden"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="shrink-0 transition hover:text-green-900">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
