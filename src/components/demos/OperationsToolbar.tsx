import { Activity, RotateCcw } from 'lucide-react';
import {
  resetAndClearMockData,
  useAppDispatch,
  useAppSelector,
} from '../../store';
import {
  setMenuChannelLogging,
  setMenuLoggingEnabled,
} from '../../store/operationsSlice';
import type { MenuLoggingKey } from '../../types/domain';

interface OperationsToolbarProps {
  disclaimer: string;
}

const CHANNEL_LABELS: Array<{ key: MenuLoggingKey; label: string }> = [
  { key: 'correction', label: 'Data Correction' },
  { key: 'creation', label: 'Data Creation' },
  { key: 'cmo', label: 'CMO Endpoint' },
];

export function OperationsToolbar({ disclaimer }: OperationsToolbarProps) {
  const dispatch = useAppDispatch();
  const menuLoggingEnabled = useAppSelector((s) => s.operations.menuLoggingEnabled);
  const menuChannels = useAppSelector((s) => s.operations.menuChannels);
  const unloggedChangesCount = useAppSelector((s) => s.operations.unloggedChangesCount);
  const lastActionNotice = useAppSelector((s) => s.operations.lastActionNotice);

  return (
    <div className="space-y-4">
      <div
        role="note"
        aria-label="Simulation disclaimer"
        className="rounded-lg border border-accent/40 bg-surface-muted px-4 py-3 text-sm text-text"
      >
        <p className="font-medium">{disclaimer}</p>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text">
              <Activity className="h-4 w-4 text-accent" aria-hidden="true" />
              Menu-Level Logging
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={menuLoggingEnabled}
              onClick={() => dispatch(setMenuLoggingEnabled(!menuLoggingEnabled))}
              className={`inline-flex min-h-[34px] items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                menuLoggingEnabled
                  ? 'border-accent bg-accent text-accent-contrast'
                  : 'border-border bg-surface-muted text-text'
              }`}
            >
              <span>{menuLoggingEnabled ? 'Logging: On' : 'Logging: Off'}</span>
            </button>
            {unloggedChangesCount > 0 && (
              <span className="rounded-full badge-warning px-2.5 py-0.5 text-xs font-medium">
                {unloggedChangesCount} unlogged {unloggedChangesCount === 1 ? 'update' : 'updates'}
              </span>
            )}
          </div>

          <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="sr-only">Per-menu logging controls</legend>
            {CHANNEL_LABELS.map((channel) => {
              const active = menuChannels[channel.key];
              return (
                <button
                  key={channel.key}
                  type="button"
                  aria-pressed={active}
                  disabled={!menuLoggingEnabled}
                  onClick={() =>
                    dispatch(
                      setMenuChannelLogging({ menu: channel.key, enabled: !active }),
                    )
                  }
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    active && menuLoggingEnabled
                      ? 'border-accent/50 bg-surface-muted text-text'
                      : 'border-border bg-surface text-text-muted'
                  }`}
                >
                  {channel.label}: {active ? 'On' : 'Off'}
                </button>
              );
            })}
          </fieldset>
        </div>

        <button
          type="button"
          onClick={() => resetAndClearMockData(dispatch)}
          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 self-start rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text transition-colors hover:bg-surface-muted lg:self-center"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Mock Data
        </button>
      </div>

      {lastActionNotice && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-md border border-border bg-surface-muted px-3.5 py-2 text-sm text-text"
        >
          {lastActionNotice}
        </p>
      )}
    </div>
  );
}
