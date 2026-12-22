import { isMetricVisible } from '../../lib/visibility';
import type { MetricItem } from '../../types/domain';

interface MetricCardProps {
  metric: MetricItem;
  reportedQualifier: string;
}

export function MetricCard({ metric, reportedQualifier }: MetricCardProps) {
  const { visible, needsQualifier } = isMetricVisible(metric);
  if (!visible) {
    return null;
  }

  return (
    <article className="flex flex-col justify-between rounded-lg border border-border bg-surface p-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
          {metric.label}
        </p>
        <p className="mt-2 font-mono text-xl font-semibold text-text sm:text-2xl">
          {metric.value}
        </p>
        <p className="mt-2 text-sm text-text-muted">{metric.detail}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-border">
        {needsQualifier ? (
          <span className="inline-block rounded-full badge-warning px-2.5 py-0.5 text-xs font-medium">
            {reportedQualifier}
          </span>
        ) : (
          <span className="inline-block rounded-full badge-success px-2.5 py-0.5 text-xs font-medium">
            verified
          </span>
        )}
      </div>
    </article>
  );
}
