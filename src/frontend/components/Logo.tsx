// Logo lockup: a coral circle with a white dot beside the wordmark.
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-full bg-primary">
        <span className="size-2 rounded-full bg-white" />
      </span>
      <span className="text-lg font-medium tracking-[-0.025em]">Teach, don&apos;t tell</span>
    </span>
  );
}
