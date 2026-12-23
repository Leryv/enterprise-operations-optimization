import { SafetyCertificateOutlined } from '@ant-design/icons';
import {
  Alert,
  Card,
  Col,
  Collapse,
  Descriptions,
  Row,
  Tabs,
  Tag,
  Typography,
} from 'antd';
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

const { Paragraph, Text } = Typography;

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
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-heading">
              {copy.caseStudyPage.overviewHeading}
            </h2>
            {study.overview.map((paragraph) => (
              <Paragraph key={paragraph} className="max-w-prose text-sm text-text sm:text-base">
                {paragraph}
              </Paragraph>
            ))}
          </div>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudyPage.problemsHeading} className="h-full border-border">
                <Paragraph type="secondary" className="text-xs">
                  {study.businessContext}
                </Paragraph>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-text">
                  {study.problems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudyPage.challengesHeading} className="h-full border-border">
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-text">
                  {study.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card
                size="small"
                title={copy.caseStudyPage.responsibilitiesHeading}
                className="h-full border-border"
              >
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-text">
                  {study.myResponsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs italic text-text-muted">{study.teamScopeNote}</p>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card
                size="small"
                title={copy.caseStudyPage.approachHeading}
                className="h-full border-border"
              >
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-text">
                  {study.solutionApproach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </Card>
            </Col>
          </Row>
        </div>
      ),
    },
    {
      key: 'diagrams',
      label: copy.caseStudyPage.tabs.diagrams,
      children: (
        <div className="space-y-6">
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
            <h2 className="mb-3 text-lg font-semibold text-heading">
              {copy.caseStudyPage.decisionsHeading}
            </h2>
            <Collapse
              defaultActiveKey={study.decisions.map((d) => d.id)}
              items={study.decisions.map((item) => ({
                key: item.id,
                label: <span className="font-semibold text-heading">{item.decision}</span>,
                children: (
                  <div className="space-y-3 text-sm">
                    <div>
                      <Text strong>{copy.caseStudyPage.contextHeading}: </Text>
                      <Text className="text-text-muted">{item.context}</Text>
                    </div>
                    <div>
                      <Text strong>{copy.caseStudyPage.alternativesLabel}:</Text>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-text-muted">
                        {item.alternatives.map((alt) => (
                          <li key={alt}>{alt}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <Text strong>{copy.caseStudyPage.whyLabel}: </Text>
                      <Text className="text-text-muted">{item.why}</Text>
                    </div>
                    <div>
                      <Text strong>{copy.caseStudyPage.tradeOffLabel}: </Text>
                      <Text className="text-text-muted">{item.tradeOff}</Text>
                    </div>
                  </div>
                ),
              }))}
            />
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-heading">
              {copy.caseStudyPage.highlightsHeading}
            </h2>
            {study.highlights.map((highlight) => (
              <Card
                key={highlight.title}
                size="small"
                title={highlight.title}
                extra={highlight.codeLabel ? <Tag>{highlight.codeLabel}</Tag> : undefined}
                className="border-border"
              >
                <Paragraph className="max-w-prose text-sm text-text-muted">
                  {highlight.summary}
                </Paragraph>
                {highlight.codeSnippet && (
                  <pre className="overflow-x-auto rounded-md border border-border bg-surface-muted p-4 text-xs leading-relaxed text-text">
                    <code>{highlight.codeSnippet}</code>
                  </pre>
                )}
              </Card>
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
            <h2 className="text-lg font-semibold text-heading">
              {copy.caseStudyPage.metricsHeading}
            </h2>
            <Paragraph type="secondary" className="text-sm">
              {copy.caseStudyPage.metricsSub}
            </Paragraph>
            <Row gutter={[16, 16]}>
              {study.metrics.map((metric) => {
                const { visible, needsQualifier } = isMetricVisible(metric);
                if (!visible) {
                  return null;
                }
                return (
                  <Col xs={24} sm={12} key={metric.id}>
                    <Card className="h-full border-border">
                      <div className="text-xs font-medium uppercase tracking-wide text-text-muted">
                        {metric.label}
                      </div>
                      <div className="mt-2 font-mono text-xl font-semibold text-heading">
                        {metric.value}
                      </div>
                      <p className="mt-2 text-sm text-text-muted">{metric.detail}</p>
                      <div className="mt-3 border-t border-border pt-3">
                        {needsQualifier ? (
                          <Tag color="warning">{study.reportedQualifier}</Tag>
                        ) : (
                          <Tag color="success">{copy.caseStudyPage.verifiedLabel}</Tag>
                        )}
                      </div>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </div>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudyPage.limitationsHeading} className="h-full border-border">
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                  {study.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudyPage.learnedHeading} className="h-full border-border">
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                  {study.whatILearned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
          </Row>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <Card className="border-border shadow-sm">
        <div className="space-y-2">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            {copy.caseStudyPage.eyebrow}
          </div>
          <h1 className="m-0 text-2xl font-semibold tracking-tight text-heading sm:text-3xl">
            {study.title}
          </h1>
          <Paragraph type="secondary" className="!mb-0 max-w-3xl text-sm sm:text-base">
            {study.summary}
          </Paragraph>
        </div>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={17}>
          <Card className="border-border shadow-sm">
            <Tabs defaultActiveKey="overview" items={tabItems} />
          </Card>
        </Col>
        <Col xs={24} lg={7}>
          <div className="space-y-4">
            <Card size="small" title={copy.caseStudyPage.atAGlanceHeading} className="border-border shadow-sm">
              <Descriptions column={1} size="small" layout="vertical">
                {visibleStatus && (
                  <Descriptions.Item label={copy.common.status}>{visibleStatus}</Descriptions.Item>
                )}
                {visibleContribution && (
                  <Descriptions.Item label="Contribution">{visibleContribution}</Descriptions.Item>
                )}
                <Descriptions.Item label={copy.caseStudyPage.categoriesLabel}>
                  <div className="flex flex-wrap gap-1">
                    {study.categories.map((cat) => (
                      <Tag key={cat} className="m-0 text-xs">
                        {cat}
                      </Tag>
                    ))}
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label={copy.caseStudyPage.caseStudyStackLabel}>
                  {study.caseStudyStack.join(', ')}
                </Descriptions.Item>
                <Descriptions.Item label={copy.caseStudyPage.simStackLabel}>
                  {study.simulationStack.join(', ')}
                </Descriptions.Item>
                <Descriptions.Item label={copy.caseStudyPage.availabilityLabel}>
                  <span className="text-xs text-text-muted">{study.availabilityNote}</span>
                </Descriptions.Item>
              </Descriptions>
            </Card>

            <Alert
              type="info"
              showIcon
              icon={<SafetyCertificateOutlined />}
              message={copy.caseStudyPage.confidentialLabel}
              description={<span className="text-xs">{study.confidentialityNote}</span>}
            />
          </div>
        </Col>
      </Row>
    </div>
  );
}
