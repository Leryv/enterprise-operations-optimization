export function BrandMark() {
  return (
    <div
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-border bg-surface"
      aria-hidden="true"
    >
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
        <rect x="2" y="3" width="16" height="3" rx="0.75" fill="var(--heading)" />
        <rect x="2" y="8.5" width="9" height="3" rx="0.75" fill="var(--accent)" />
        <rect x="13" y="8.5" width="5" height="3" rx="0.75" fill="var(--border)" />
        <rect x="2" y="14" width="16" height="3" rx="0.75" fill="var(--heading)" />
      </svg>
    </div>
  );
}
