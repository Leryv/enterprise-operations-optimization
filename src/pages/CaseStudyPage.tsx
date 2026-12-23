import { Collapse, Tabs } from 'antd';
import { StatusPill } from '../components/common/StatusPill';
import { BeforeAfterCmoDiagram } from '../components/diagrams/BeforeAfterCmoDiagram';
import { DataCorrectionAuditDiagram } from '../components/diagrams/DataCorrectionAuditDiagram';
import { MenuLoggingDiagram } from '../components/diagrams/MenuLoggingDiagram';
import { getCaseStudy, UI_COPY } from '../data/i18n';
import {
  getVisibleContribution,
  getVisibleStatus,
  isMetricVisible,
} from '../lib/visibility';
import { useAppSelector } from '../store';

export function CaseStudyPage() {
  const locale = useAppSelector((state) => state.ui.locale);
  const copy = UI_COPY[locale];
  const study = getCaseStudy(locale);

  const visibleStatus = getVisibleStatus(study);
  const visibleContribution = getVisibleContribution(study);

  const tabItems = [
    {
      key: 'overview',
      label: copy.caseStudyPage.tabs.overview,
      children: (
        <div className="space-y-6">
          <div className="space-y-2.5">
            <h2 className="m-0 text-base font-semibold text-heading">
              {copy.caseStudyPage.overviewHeading}
            </h2>
            {study.overview.map((paragraph) => (
              <p
                key={paragraph}
                className="m-0 max-w-prose text-[14px] leading-relaxed text-text"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="p-4">
                <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-heading">
                  {copy.caseStudyPage.problemsHeading}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {study.businessContext}
                </p>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-text">
                  {study.problems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4">
                <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-heading">
                  {copy.caseStudyPage.challengesHeading}
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-text">
                  {study.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="p-4">
                <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-heading">
                  {copy.caseStudyPage.responsibilitiesHeading}
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-text">
                  {study.myResponsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs italic text-text-muted">{study.teamScopeNote}</p>
              </div>
              <div className="p-4">
                <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-heading">
                  {copy.caseStudyPage.approachHeading}
                </h3>
                <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-[13px] leading-relaxed text-text">
                  {study.solutionApproach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'diagrams',
      label: copy.caseStudyPage.tabs.diagrams,
      children: (
        <div className="space-y-5">
          <BeforeAfterCmoDiagram meta={study.diagrams.beforeAfter} />
          <DataCorrectionAuditDiagram meta={study.diagrams.dataCorrection} />
          <MenuLoggingDiagram meta={study.diagrams.menuLogging} />
        </div>
      ),
    },
    {
      key: 'decisions',
      label: copy.caseStudyPage.tabs.decisions,
      children: (
        <div className="space-y-6">
          <div>
            <h2 className="m-0 mb-3 text-base font-semibold text-heading">
              {copy.caseStudyPage.decisionsHeading}
            </h2>
            <Collapse
              defaultActiveKey={study.decisions.map((d) => d.id)}
              items={study.decisions.map((item) => ({
                key: item.id,
                label: <span className="text-[13px] font-semibold text-heading">{item.decision}</span>,
                children: (
                  <div className="space-y-2.5 text-[13px] leading-relaxed">
                    <div>
                      <span className="font-semibold text-heading">
                        {copy.caseStudyPage.contextHeading}:{' '}
                      </span>
                      <span className="text-text-muted">{item.context}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-heading">
                        {copy.caseStudyPage.alternativesLabel}:
                      </span>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-text-muted">
                        {item.alternatives.map((alt) => (
                          <li key={alt}>{alt}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-heading">
                        {copy.caseStudyPage.whyLabel}:{' '}
                      </span>
                      <span className="text-text-muted">{item.why}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-heading">
                        {copy.caseStudyPage.tradeOffLabel}:{' '}
                      </span>
                      <span className="text-text-muted">{item.tradeOff}</span>
                    </div>
                  </div>
                ),
              }))}
            />
          </div>

          <div className="space-y-3">
            <h2 className="m-0 text-base font-semibold text-heading">
              {copy.caseStudyPage.highlightsHeading}
            </h2>
            {study.highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="overflow-hidden rounded-md border border-border bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
                  <span className="text-[13px] font-semibold text-heading">{highlight.title}</span>
                  {highlight.codeLabel && <StatusPill tone="slate">{highlight.codeLabel}</StatusPill>}
                </div>
                <div className="space-y-3 p-4">
                  <p className="m-0 max-w-prose text-[13px] leading-relaxed text-text-muted">
                    {highlight.summary}
                  </p>
                  {highlight.codeSnippet && (
                    <pre className="m-0 overflow-x-auto rounded border border-border bg-surface-muted p-4 font-mono text-xs leading-relaxed text-text">
                      <code>{highlight.codeSnippet}</code>
                    </pre>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      key: 'metrics',
      label: copy.caseStudyPage.tabs.metrics,
      children: (
        <div className="space-y-6">
          <div>
            <h2 className="m-0 text-base font-semibold text-heading">
              {copy.caseStudyPage.metricsHeading}
            </h2>
            <p className="mb-3 mt-1 text-xs text-text-muted">{copy.caseStudyPage.metricsSub}</p>
            <div className="overflow-hidden rounded-md border border-border bg-surface">
              <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0">
                {study.metrics
                  .filter((metric) => isMetricVisible(metric).visible)
                  .map((metric, idx, list) => {
                    const { needsQualifier } = isMetricVisible(metric);
                    const isRightCol = idx % 2 === 1;
                    const isBottomRow = idx >= list.length - (list.length % 2 === 0 ? 2 : 1);
                    return (
                      <div
                        key={metric.id}
                        className={`flex flex-col justify-between gap-3 p-4 ${
                          !isBottomRow ? 'sm:border-b sm:border-border' : ''
                        } ${!isRightCol ? 'sm:border-r sm:border-border' : ''}`}
                      >
                        <div>
                          <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
                            {metric.label}
                          </div>
                          <div className="mt-1.5 font-mono text-lg font-semibold text-heading tabular-nums">
                            {metric.value}
                          </div>
                          <p className="mt-1.5 text-[13px] leading-snug text-text-muted">
                            {metric.detail}
                          </p>
                        </div>
                        <div className="self-start">
                          {needsQualifier ? (
                            <StatusPill tone="amber">{study.reportedQualifier}</StatusPill>
                          ) : (
                            <StatusPill tone="emerald">{copy.caseStudyPage.verifiedLabel}</StatusPill>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="p-4">
                <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-heading">
                  {copy.caseStudyPage.limitationsHeading}
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-text-muted">
                  {study.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4">
                <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-heading">
                  {copy.caseStudyPage.learnedHeading}
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-text-muted">
                  {study.whatILearned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Flat Editorial Header with Inline Confidentiality Ribbon */}
      <header className="space-y-3 pb-1">
        <div className="space-y-1">
          <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
            {copy.caseStudyPage.eyebrow}
          </div>
          <h1 className="m-0 text-2xl font-semibold tracking-tight text-heading sm:text-[26px] sm:leading-tight">
            {study.title}
          </h1>
          <p className="m-0 max-w-3xl text-[13px] leading-relaxed text-text-muted sm:text-sm">
            {study.summary}
          </p>
        </div>

        <p className="m-0 max-w-3xl border-l-2 border-accent pl-3 text-xs leading-relaxed text-text-muted">
          <strong className="font-semibold text-heading">
            {copy.caseStudyPage.confidentialLabel}:
          </strong>{' '}
          {study.confidentialityNote}
        </p>
      </header>

      {/* Clean 2-col Reading Layout */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <section className="rounded-md border border-border bg-surface px-4 pb-5 pt-2 sm:px-5 lg:col-span-8">
          <Tabs defaultActiveKey="overview" items={tabItems} className="ops-tabs" />
        </section>

        <aside className="overflow-hidden rounded-md border border-border bg-surface lg:col-span-4">
          <div className="border-b border-border bg-surface-muted/60 px-4 py-2.5">
            <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-heading">
              {copy.caseStudyPage.atAGlanceHeading}
            </h2>
          </div>

          <dl className="m-0 divide-y divide-border text-[13px]">
            {visibleStatus && (
              <div className="px-4 py-3">
                <dt className="font-mono text-[10px] font-medium uppercase tracking-wider text-text-muted">
                  {copy.common.status}
                </dt>
                <dd className="m-0 mt-1 text-heading">{visibleStatus}</dd>
              </div>
            )}

            {visibleContribution && (
              <div className="px-4 py-3">
                <dt className="font-mono text-[10px] font-medium uppercase tracking-wider text-text-muted">
                  Contribution
                </dt>
                <dd className="m-0 mt-1 text-heading">{visibleContribution}</dd>
              </div>
            )}

            <div className="px-4 py-3">
              <dt className="font-mono text-[10px] font-medium uppercase tracking-wider text-text-muted">
                {copy.caseStudyPage.categoriesLabel}
              </dt>
              <dd className="m-0 mt-1.5 flex flex-wrap gap-1.5">
                {study.categories.map((cat) => (
                  <StatusPill key={cat} tone="slate">
                    {cat}
                  </StatusPill>
                ))}
              </dd>
            </div>

            <div className="px-4 py-3">
              <dt className="font-mono text-[10px] font-medium uppercase tracking-wider text-text-muted">
                {copy.caseStudyPage.caseStudyStackLabel}
              </dt>
              <dd className="m-0 mt-1 font-mono text-xs text-heading">
                {study.caseStudyStack.join(' · ')}
              </dd>
            </div>

            <div className="px-4 py-3">
              <dt className="font-mono text-[10px] font-medium uppercase tracking-wider text-text-muted">
                {copy.caseStudyPage.simStackLabel}
              </dt>
              <dd className="m-0 mt-1 font-mono text-xs text-text">
                {study.simulationStack.join(' · ')}
              </dd>
            </div>

            <div className="px-4 py-3">
              <dt className="font-mono text-[10px] font-medium uppercase tracking-wider text-text-muted">
                {copy.caseStudyPage.availabilityLabel}
              </dt>
              <dd className="m-0 mt-1 text-xs leading-relaxed text-text-muted">
                {study.availabilityNote}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
