import type { ReactNode } from 'react';

export type StatusTone = 'emerald' | 'amber' | 'sky' | 'rose' | 'slate';

interface StatusPillProps {
  tone?: StatusTone;
  children: ReactNode;
  mono?: boolean;
  className?: string;
}

const DOT_VAR: Record<StatusTone, string> = {
  emerald: 'var(--dot-emerald)',
  amber: 'var(--dot-amber)',
  sky: 'var(--dot-sky)',
  rose: 'var(--dot-rose)',
  slate: 'var(--dot-slate)',
};

export function StatusPill({
  tone = 'slate',
  children,
  mono = false,
  className = '',
}: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-border bg-surface-muted px-2 py-0.5 text-[11px] font-medium leading-4 text-text ${
        mono ? 'font-mono tabular-nums' : ''
      } ${className}`}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: DOT_VAR[tone] }}
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}
