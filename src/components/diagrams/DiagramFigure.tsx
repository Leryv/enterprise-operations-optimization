import type { ReactNode } from 'react';
import type { DiagramMeta } from '../../types/domain';

interface DiagramFigureProps {
  meta: DiagramMeta;
  children: ReactNode;
}

export function DiagramFigure({ meta, children }: DiagramFigureProps) {
  return (
    <figure className="overflow-hidden rounded-md border border-border bg-surface">
      <div className="border-b border-border bg-surface-muted/60 px-4 py-2.5">
        <h3 className="m-0 text-sm font-semibold text-heading">{meta.title}</h3>
      </div>
      <div className="overflow-x-auto p-4 sm:p-5">{children}</div>
      <figcaption className="border-t border-border bg-surface-muted/40 px-4 py-2.5 text-xs leading-relaxed text-text-muted">
        {meta.caption}
      </figcaption>
      <ol className="sr-only">
        {meta.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </figure>
  );
}
