// The small blue square and uppercase label that opens a section.
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-2 !text-primary-deep">
      <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
      {children}
    </p>
  );
}
