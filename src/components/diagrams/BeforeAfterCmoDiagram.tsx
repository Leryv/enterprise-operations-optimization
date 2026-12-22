import type { DiagramMeta } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface BeforeAfterCmoDiagramProps {
  meta: DiagramMeta;
}

export function BeforeAfterCmoDiagram({ meta }: BeforeAfterCmoDiagramProps) {
  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 260"
        role="img"
        aria-labelledby="cmo-diagram-title"
        className="w-full min-w-[620px] max-w-full"
      >
        <title id="cmo-diagram-title">{meta.title}</title>
        <defs>
          <marker
            id="arrow-muted"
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
            id="arrow-accent"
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

        {/* BEFORE Lane */}
        <rect
          x="10"
          y="14"
          width="800"
          height="104"
          rx="8"
          fill="var(--surface-muted)"
          stroke="var(--border)"
        />
        <text
          x="26"
          y="38"
          fill="var(--text-muted)"
          fontSize="12"
          fontWeight="600"
        >
          BEFORE — Manual Background Loop (~30 min, reported)
        </text>

        <rect x="26" y="52" width="128" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="90" y="80" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">Operator</text>

        <line x1="154" y1="76" x2="188" y2="76" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#arrow-muted)" />

        <rect x="190" y="52" width="150" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="265" y="73" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Manually Activate</text>
        <text x="265" y="89" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Background Loop</text>

        <line x1="340" y1="76" x2="374" y2="76" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#arrow-muted)" />

        <rect x="376" y="52" width="210" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="481" y="73" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">CMO Background Service</text>
        <text x="481" y="89" textAnchor="middle" fill="var(--text-muted)" fontSize="11">300 records (~30 min, reported)</text>

        <line x1="586" y1="76" x2="620" y2="76" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#arrow-muted)" />

        <rect x="622" y="52" width="166" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="705" y="80" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">Database</text>

        {/* AFTER Lane */}
        <rect
          x="10"
          y="140"
          width="800"
          height="104"
          rx="8"
          fill="var(--surface-muted)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <text
          x="26"
          y="164"
          fill="var(--accent)"
          fontSize="12"
          fontWeight="600"
        >
          AFTER — On-Demand Endpoint (~5–10 s, reported; measurement details pending)
        </text>

        <rect x="26" y="178" width="128" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="90" y="206" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">User</text>

        <line x1="154" y1="202" x2="188" y2="202" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrow-accent)" />

        <rect x="190" y="178" width="150" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="265" y="199" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Application</text>
        <text x="265" y="215" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Direct Request</text>

        <line x1="340" y1="202" x2="374" y2="202" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrow-accent)" />

        <rect x="376" y="178" width="210" height="48" rx="6" fill="var(--surface)" stroke="var(--accent)" />
        <text x="481" y="199" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">On-Demand Endpoint</text>
        <text x="481" y="215" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Refactored Queries (300 records)</text>

        <line x1="586" y1="202" x2="620" y2="202" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrow-accent)" />

        <rect x="622" y="178" width="166" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="705" y="199" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">Database</text>
        <text x="705" y="215" textAnchor="middle" fill="var(--text-muted)" fontSize="11">~5–10 s (reported)</text>
      </svg>
    </DiagramFigure>
  );
}
