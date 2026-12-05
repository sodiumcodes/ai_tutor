// Top bar with the logo and a shortcut to the practice area.
import { ArrowIcon } from "./ArrowIcon";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="border-b border-hairline">
      <div className="column flex flex-wrap items-center justify-between gap-3 py-3">
        <Logo />
        <a href="#practice" className="button button-primary !w-auto">
          Start practising <ArrowIcon />
        </a>
      </div>
    </header>
  );
}
