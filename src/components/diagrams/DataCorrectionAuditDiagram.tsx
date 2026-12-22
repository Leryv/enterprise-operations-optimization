import type { DiagramMeta } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface DataCorrectionAuditDiagramProps {
  meta: DiagramMeta;
}

export function DataCorrectionAuditDiagram({ meta }: DataCorrectionAuditDiagramProps) {
  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 130"
        role="img"
        aria-labelledby="correction-diagram-title"
        className="w-full min-w-[620px] max-w-full"
      >
        <title id="correction-diagram-title">{meta.title}</title>
        <defs>
          <marker
            id="corr-arrow"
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

        <rect x="10" y="26" width="132" height="72" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="76" y="57" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">1. Select Record</text>
        <text x="76" y="75" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Operational row</text>

        <line x1="142" y1="62" x2="170" y2="62" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#corr-arrow)" />

        <rect x="172" y="26" width="152" height="72" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="248" y="57" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">2. Correction Form</text>
        <text x="248" y="75" textAnchor="middle" fill="var(--text-muted)" fontSize="11">New value + By + Reason</text>

        <line x1="324" y1="62" x2="352" y2="62" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#corr-arrow)" />

        <rect x="354" y="26" width="136" height="72" rx="8" fill="var(--surface-muted)" stroke="var(--accent)" />
        <text x="422" y="57" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">3. Validation</text>
        <text x="422" y="75" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Block if empty/same</text>

        <line x1="490" y1="62" x2="518" y2="62" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#corr-arrow)" />

        <rect x="520" y="26" width="124" height="72" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="582" y="57" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">4. Update</text>
        <text x="582" y="75" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Apply new state</text>

        <line x1="644" y1="62" x2="672" y2="62" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#corr-arrow)" />

        <rect x="674" y="26" width="136" height="72" rx="8" fill="var(--surface-muted)" stroke="var(--accent)" />
        <text x="742" y="57" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">5. Audit Log</text>
        <text x="742" y="75" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Who · When · Diff · Why</text>
      </svg>
    </DiagramFigure>
  );
}
