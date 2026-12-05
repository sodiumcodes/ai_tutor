// Footer with the logo and a privacy reminder.
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="column mt-24 pb-8">
      <div className="flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="label">No accounts. No saved data. Don&apos;t enter personal information.</p>
      </div>
    </footer>
  );
}
