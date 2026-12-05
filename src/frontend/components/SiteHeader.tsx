// Top bar with the logo.
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="border-b border-hairline">
      <div className="column py-4">
        <Logo />
      </div>
    </header>
  );
}
