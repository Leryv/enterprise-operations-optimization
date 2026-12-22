import { ScrollText } from 'lucide-react';
import { useAppSelector } from '../../store';

export function AuditLogViewer() {
  const logs = useAppSelector((s) => s.operations.auditLogs);
  const menuLoggingEnabled = useAppSelector((s) => s.operations.menuLoggingEnabled);

  return (
    <section
      aria-labelledby="audit-log-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="audit-log-heading" className="inline-flex items-center gap-2 text-base font-semibold text-text">
          <ScrollText className="h-4 w-4 text-accent" aria-hidden="true" />
          Live Audit Log Viewer
        </h3>
        <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-mono text-xs text-text-muted">
          {logs.length} {logs.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {!menuLoggingEnabled && (
        <p className="mt-3 rounded-md badge-warning px-3 py-2 text-xs font-medium">
          Master Menu-Level Logging is currently Off. New actions will update records without adding entries below.
        </p>
      )}

      <ol className="mt-4 space-y-3" aria-live="polite">
        {logs.map((entry) => (
          <li
            key={entry.id}
            className="rounded-md border border-border bg-surface-muted p-3.5 text-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full badge-info px-2 py-0.5 font-mono text-[11px] font-semibold">
                  {entry.action}
                </span>
                <span className="font-mono text-xs font-semibold text-text">
                  {entry.recordId}
                </span>
                <span className="text-xs text-text-muted">by {entry.actor}</span>
              </div>
              <time className="font-mono text-xs text-text-muted">{entry.timestamp}</time>
            </div>

            <p className="mt-1.5 text-xs text-text">
              <span className="font-semibold">Reason:</span> {entry.reason}
            </p>

            <ul className="mt-2 flex flex-wrap gap-2">
              {entry.changes.map((change, idx) => (
                <li
                  key={`${entry.id}-${change.field}-${idx}`}
                  className="rounded border border-border bg-surface px-2 py-1 font-mono text-[11px] text-text-muted"
                >
                  <span className="font-semibold text-text">{change.field}:</span>{' '}
                  {change.before} → {change.after}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
