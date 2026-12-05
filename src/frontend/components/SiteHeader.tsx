// Floating pill navigation with the logo and page links.
import { Logo } from "./Logo";

const LINKS = [
  { href: "#practice", text: "Practice" },
  { href: "#faq", text: "How it works" },
];

export function SiteHeader() {
  return (
    <header className="column pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-full border border-white bg-white/70 px-5 py-2 shadow-soft backdrop-blur-[20px]">
        <Logo />
        <nav aria-label="Page" className="flex gap-1">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="flex min-h-11 items-center rounded-full px-3 text-sm font-medium hover:bg-plate">
              {link.text}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
