// The questions section and a soft dark footer with a privacy reminder.
import { Faq } from "./Faq";

export function SiteFooter() {
  return (
    <div className="column mt-24 flex flex-col gap-16 pb-6">
      <Faq />
      <footer className="flex flex-col items-center gap-4 rounded-[3rem] bg-ink px-6 py-12 text-center text-ground">
        {/* A dark rounded square with a coral dot. */}
        <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-2xl border border-white/20">
          <span className="size-3 rounded-full bg-primary" />
        </span>
        <p className="font-script text-4xl leading-none text-primary">slow down, think it through</p>
        <p className="text-lg font-medium tracking-[-0.025em]">Teach, don&apos;t tell</p>
        <p className="max-w-[420px] text-sm text-ground/80">No accounts. No saved data. Please don&apos;t enter personal information.</p>
        <a href="#practice" className="flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-ink">
          Back to practice
        </a>
      </footer>
    </div>
  );
}
