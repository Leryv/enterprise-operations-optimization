import { Play } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import { runCmoEndpointSimulation } from '../../store/operationsSlice';

function currentTimestampLabel(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function CmoEndpointPanel() {
  const dispatch = useAppDispatch();
  const cmo = useAppSelector((s) => s.operations.cmoBatchState);

  return (
    <section
      aria-labelledby="cmo-panel-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 id="cmo-panel-heading" className="text-base font-semibold text-text">
            CMO Batch Simulation — {cmo.totalRecords} Records
          </h3>
          <p className="mt-1 text-sm text-text-muted">
            Compares the legacy manually activated loop against the on-demand endpoint replacement.
          </p>
        </div>
        <span className="self-start rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-mono text-xs text-text">
          {cmo.batchLabel}
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border border-border bg-surface-muted p-4 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Legacy Background Loop
          </p>
          <p className="mt-1 font-mono text-lg font-semibold text-text">~30 min</p>
          <p className="mt-1 text-xs text-text-muted">
            Manually activated loop over 300 records (reported; measurement details pending).
          </p>
        </div>

        <div className="rounded-md border border-accent/50 bg-surface-muted p-4 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            On-Demand Endpoint
          </p>
          <p className="mt-1 font-mono text-lg font-semibold text-text">~5–10 s</p>
          <p className="mt-1 text-xs text-text-muted">
            Direct request with refactored queries (reported; measurement details pending).
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-text-muted">
          <p>
            Last run:{' '}
            <span className="font-medium text-text">
              {cmo.lastRunMode === 'none'
                ? 'Not run yet'
                : `${cmo.lastProcessedCount} records via ${cmo.lastRunMode}`}
            </span>
          </p>
          <p className="mt-0.5">{cmo.lastReportedDurationLabel}</p>
        </div>

        <button
          type="button"
          onClick={() =>
            dispatch(
              runCmoEndpointSimulation({
                mode: 'on-demand-endpoint',
                triggeredBy: 'ops.reviewer',
                timestamp: currentTimestampLabel(),
              }),
            )
          }
          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast transition-opacity hover:opacity-90"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Run On-Demand CMO Endpoint (300 Records)
        </button>
      </div>
    </section>
  );
}
