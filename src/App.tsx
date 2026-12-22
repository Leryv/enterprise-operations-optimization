import { AtAGlance } from './components/case-study/AtAGlance';
import { ConfidentialNote } from './components/case-study/ConfidentialNote';
import { DecisionRecordCard } from './components/case-study/DecisionRecordCard';
import { MetricCard } from './components/case-study/MetricCard';
import { TableOfContents } from './components/case-study/TableOfContents';
import { OperationsOptimizationDemo } from './components/demos/OperationsOptimizationDemo';
import { BeforeAfterCmoDiagram } from './components/diagrams/BeforeAfterCmoDiagram';
import { DataCorrectionAuditDiagram } from './components/diagrams/DataCorrectionAuditDiagram';
import { MenuLoggingDiagram } from './components/diagrams/MenuLoggingDiagram';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { SkipLink } from './components/layout/SkipLink';
import { profile } from './data/profile';
import { project01 } from './data/project01';

export function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <SkipLink />
      <SiteHeader authorName={profile.name} caseStudyLabel={project01.shortTitle} />

      <main id="main-content" className="mx-auto max-w-page px-4 py-10 sm:px-6 sm:py-14">
        <header className="border-b border-border pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Project {project01.number} · Sanitized Case Study
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            {project01.title}
          </h1>
          <p className="mt-3 max-w-prose text-base text-text-muted sm:text-lg">
            {project01.summary}
          </p>
          <p className="mt-4 inline-block rounded-md border border-border bg-surface-muted px-3 py-1.5 text-xs text-text-muted">
            {project01.availabilityNote}
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-14">
            <section id="overview" aria-labelledby="overview-heading" className="space-y-4">
              <h2 id="overview-heading" className="text-2xl font-semibold tracking-tight text-text">
                Overview
              </h2>
              <div className="max-w-prose space-y-3 text-base text-text-muted">
                {project01.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section
              id="interactive-demo"
              aria-labelledby="demo-heading"
              className="space-y-4"
            >
              <div>
                <h2 id="demo-heading" className="text-2xl font-semibold tracking-tight text-text">
                  Interactive Redux Mock Demo
                </h2>
                <p className="mt-1 max-w-prose text-sm text-text-muted">
                  Test record search, creation, mandatory-reason data corrections, the 300-record CMO endpoint trigger, and the menu-level logging toggle directly in the browser.
                </p>
              </div>
              <OperationsOptimizationDemo disclaimer={project01.simulationDisclaimer} />
            </section>

            <section
              id="context-problem"
              aria-labelledby="context-heading"
              className="space-y-6"
            >
              <div className="space-y-2">
                <h2 id="context-heading" className="text-2xl font-semibold tracking-tight text-text">
                  Context &amp; Problem
                </h2>
                <p className="max-w-prose text-base text-text-muted">
                  {project01.businessContext}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text">Key Problems</h3>
                <ul className="mt-2 max-w-prose list-disc space-y-2 pl-5 text-sm text-text-muted sm:text-base">
                  {project01.problems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text">Technical Challenges</h3>
                <ul className="mt-2 max-w-prose list-disc space-y-2 pl-5 text-sm text-text-muted sm:text-base">
                  {project01.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section
              id="responsibilities"
              aria-labelledby="resp-heading"
              className="space-y-6"
            >
              <h2 id="resp-heading" className="text-2xl font-semibold tracking-tight text-text">
                My Responsibilities
              </h2>
              <ul className="max-w-prose list-disc space-y-2 pl-5 text-sm text-text-muted sm:text-base">
                {project01.myResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="max-w-prose text-sm italic text-text-muted">
                {project01.teamScopeNote}
              </p>

              <div className="pt-2">
                <h3 className="text-lg font-semibold text-text">Solution Approach</h3>
                <ol className="mt-2 max-w-prose list-decimal space-y-2 pl-5 text-sm text-text-muted sm:text-base">
                  {project01.solutionApproach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            </section>

            <section id="diagrams" aria-labelledby="diagrams-heading" className="space-y-6">
              <h2 id="diagrams-heading" className="text-2xl font-semibold tracking-tight text-text">
                Architecture Diagrams
              </h2>
              <BeforeAfterCmoDiagram meta={project01.diagrams.beforeAfter} />
              <DataCorrectionAuditDiagram meta={project01.diagrams.dataCorrection} />
              <MenuLoggingDiagram meta={project01.diagrams.menuLogging} />
            </section>

            <section id="decisions" aria-labelledby="decisions-heading" className="space-y-5">
              <h2 id="decisions-heading" className="text-2xl font-semibold tracking-tight text-text">
                Important Technical Decisions
              </h2>
              <div className="space-y-4">
                {project01.decisions.map((item) => (
                  <DecisionRecordCard key={item.id} item={item} />
                ))}
              </div>
            </section>

            <section id="metrics" aria-labelledby="metrics-heading" className="space-y-5">
              <div>
                <h2 id="metrics-heading" className="text-2xl font-semibold tracking-tight text-text">
                  Results &amp; Metrics
                </h2>
                <p className="mt-1 max-w-prose text-sm text-text-muted">
                  Reported figures always display their qualifier inline. Unverified or unknown figures are omitted.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {project01.metrics.map((metric) => (
                  <MetricCard
                    key={metric.id}
                    metric={metric}
                    reportedQualifier={project01.reportedQualifier}
                  />
                ))}
              </div>
            </section>

            <section id="highlights" aria-labelledby="highlights-heading" className="space-y-8">
              <h2 id="highlights-heading" className="text-2xl font-semibold tracking-tight text-text">
                Implementation Highlights, Limitations &amp; Lessons
              </h2>

              {project01.highlights.map((highlight) => (
                <article
                  key={highlight.title}
                  className="rounded-lg border border-border bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-text">{highlight.title}</h3>
                    {highlight.codeLabel && (
                      <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-text-muted">
                        {highlight.codeLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 max-w-prose text-sm text-text-muted">{highlight.summary}</p>
                  {highlight.codeSnippet && (
                    <pre className="mt-4 overflow-x-auto rounded-md border border-border bg-surface-muted p-4 text-xs leading-relaxed text-text">
                      <code>{highlight.codeSnippet}</code>
                    </pre>
                  )}
                </article>
              ))}

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">Limitations</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project01.limitations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">What I Learned</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project01.whatILearned.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <ConfidentialNote note={project01.confidentialityNote} />
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <AtAGlance project={project01} />
            <TableOfContents items={project01.toc} />
          </aside>
        </div>
      </main>

      <SiteFooter profile={profile} />
    </div>
  );
}
