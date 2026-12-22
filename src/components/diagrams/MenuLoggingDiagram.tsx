import type { DiagramMeta } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface MenuLoggingDiagramProps {
  meta: DiagramMeta;
}

export function MenuLoggingDiagram({ meta }: MenuLoggingDiagramProps) {
  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 176"
        role="img"
        aria-labelledby="logging-diagram-title"
        className="w-full min-w-[620px] max-w-full"
      >
        <title id="logging-diagram-title">{meta.title}</title>
        <defs>
          <marker
            id="log-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
          </marker>
          <marker
            id="log-accent"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <rect x="14" y="54" width="150" height="64" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="89" y="82" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Menu Action</text>
        <text x="89" y="99" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Correct / Create / CMO</text>

        <line x1="164" y1="86" x2="210" y2="86" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#log-arrow)" />

        <rect x="212" y="54" width="180" height="64" rx="8" fill="var(--surface-muted)" stroke="var(--accent)" />
        <text x="302" y="82" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Logging Guard</text>
        <text x="302" y="99" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Master &amp; menu toggle On?</text>

        {/* YES branch */}
        <path d="M 392 70 L 448 44 L 468 44" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#log-accent)" />
        <text x="424" y="42" fill="var(--accent)" fontSize="11" fontWeight="600">YES</text>
        <rect x="470" y="16" width="166" height="56" rx="8" fill="var(--surface-muted)" stroke="var(--accent)" />
        <text x="553" y="41" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Write Audit Entry</text>
        <text x="553" y="58" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Who, when, diff, reason</text>

        {/* NO branch */}
        <path d="M 392 102 L 448 128 L 468 128" fill="none" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#log-arrow)" />
        <text x="424" y="138" fill="var(--text-muted)" fontSize="11" fontWeight="600">NO</text>
        <rect x="470" y="100" width="166" height="56" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="553" y="125" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Skip Log Write</text>
        <text x="553" y="142" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Update proceeds unlogged</text>

        <path d="M 636 44 L 664 44 L 680 74" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#log-accent)" />
        <rect x="680" y="54" width="128" height="64" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="744" y="82" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Audit Viewer</text>
        <text x="744" y="99" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Monitoring UI</text>
      </svg>
    </DiagramFigure>
  );
}
