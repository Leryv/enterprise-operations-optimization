import {
  ArrowRightOutlined,
  AuditOutlined,
  BookOutlined,
  CheckCircleOutlined,
  EditOutlined,
  PlayCircleOutlined,
  RollbackOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Alert,
  App as AntdApp,
  Button,
  Card,
  Col,
  Input,
  Progress,
  Row,
  Select,
  Space,
  Statistic,
  Tag,
  Timeline,
  Typography,
} from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CmoBatchModal, type CmoModalSummary } from '../components/demos/CmoBatchModal';
import { formatNowTimestamp, getMonthOptions, UI_COPY } from '../data/i18n';
import { useAppDispatch, useAppSelector } from '../store';
import {
  runCmoEndpointSimulation,
  setMonthFilter,
  setStatusFilter,
  setYearFilter,
  undoLastAction,
  type StatusFilterValue,
} from '../store/operationsSlice';
import type { CmoRunMode } from '../types/domain';

const { Paragraph, Text, Title } = Typography;

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();

  const locale = useAppSelector((state) => state.ui.locale);
  const copy = UI_COPY[locale];

  const {
    records,
    auditLogs,
    menuLoggingEnabled,
    menuChannels,
    managedMenus,
    unloggedChangesCount,
    cmoBatchState,
    yearFilter,
    monthFilter,
    statusFilter,
    previousSnapshot,
  } = useAppSelector((state) => state.operations);

  const [runMode, setRunMode] = useState<Exclude<CmoRunMode, 'none'>>('on-demand-endpoint');
  const [triggeredBy, setTriggeredBy] = useState('ops.operator');
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [modalSummary, setModalSummary] = useState<CmoModalSummary | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const cmoLoggingActive = menuLoggingEnabled && menuChannels.cmo;
  const adjustedCount = useMemo(
    () => records.filter((r) => r.processingState === 'Adjusted').length,
    [records],
  );
  const activeMenusCount = useMemo(
    () => (menuLoggingEnabled ? managedMenus.filter((m) => m.active).length : 0),
    [managedMenus, menuLoggingEnabled],
  );

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      if (statusFilter !== 'ALL' && record.processingState !== statusFilter) {
        return false;
      }
      if (yearFilter !== 'ALL' && !record.updatedAt.startsWith(yearFilter)) {
        return false;
      }
      if (monthFilter !== 'ALL') {
        const monthPart = record.updatedAt.slice(5, 7);
        if (monthPart !== monthFilter) {
          return false;
        }
      }
      return true;
    });
  }, [records, statusFilter, yearFilter, monthFilter]);

  const monthOptions = useMemo(() => getMonthOptions(locale), [locale]);

  const handleRunCmo = () => {
    if (running) {
      return;
    }
    setRunning(true);
    setProgress(35);
    const actor = triggeredBy.trim() || 'ops.operator';
    const timestamp = formatNowTimestamp();
    const chosenMode = runMode;

    window.setTimeout(() => {
      setProgress(100);
      dispatch(
        runCmoEndpointSimulation({
          mode: chosenMode,
          triggeredBy: actor,
          timestamp,
        }),
      );
      const durationLabel =
        chosenMode === 'on-demand-endpoint'
          ? locale === 'id'
            ? '~5–10 detik (dilaporkan; detail pengukuran menyusul)'
            : '~5–10 s (reported; measurement details pending)'
          : locale === 'id'
            ? '~30 menit loop manual (dilaporkan; detail pengukuran menyusul)'
            : '~30 min manual loop (reported; measurement details pending)';
      setModalSummary({
        mode: chosenMode,
        processedCount: 300,
        durationLabel,
        auditWritten: cmoLoggingActive,
        triggeredBy: actor,
        timestamp,
      });
      setModalOpen(true);
      setRunning(false);
    }, 280);
  };

  const handleUndo = () => {
    dispatch(undoLastAction());
    void message.info(copy.common.undoSuccess);
  };

  return (
    <div className="space-y-6">
      {/* Compact Hero + Recruiter Quick-Try Guide */}
      <Card
        className="border-border shadow-sm"
        styles={{ body: { padding: '20px 24px' } }}
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
            <div className="max-w-3xl space-y-1.5">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {copy.dashboard.eyebrow}
              </div>
              <h1 className="m-0 text-2xl font-semibold tracking-tight text-heading sm:text-3xl">
                {copy.dashboard.heroTitle}
              </h1>
              <Paragraph type="secondary" className="!mb-0 text-sm sm:text-base">
                {copy.dashboard.heroSubtitle}
              </Paragraph>
            </div>
            <Button
              type="default"
              icon={<BookOutlined />}
              onClick={() => navigate('/case-study')}
              className="self-start shrink-0"
            >
              {copy.dashboard.recentActivity.readCaseStudy}
            </Button>
          </div>

          <Alert
            type="info"
            showIcon
            message={copy.footer.disclaimer}
            className="text-xs sm:text-sm"
          />

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <Text strong className="text-sm text-heading">
                <ThunderboltOutlined className="mr-1.5 text-accent" />
                {copy.dashboard.quickTryTitle}
              </Text>
              <Text type="secondary" className="text-xs">
                {copy.dashboard.quickTrySubtitle}
              </Text>
            </div>
            <Row gutter={[12, 12]}>
              <Col xs={24} md={8}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-border bg-surface-muted p-3.5">
                  <div>
                    <div className="text-sm font-semibold text-heading">
                      {copy.dashboard.steps.cmoTitle}
                    </div>
                    <p className="mt-1 text-xs text-text-muted">
                      {copy.dashboard.steps.cmoDesc}
                    </p>
                  </div>
                  <Button
                    type="primary"
                    size="small"
                    icon={<PlayCircleOutlined />}
                    onClick={handleRunCmo}
                    loading={running}
                    className="mt-3 self-start"
                  >
                    {copy.dashboard.steps.cmoCta}
                  </Button>
                </div>
              </Col>
              <Col xs={24} md={8}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-border bg-surface-muted p-3.5">
                  <div>
                    <div className="text-sm font-semibold text-heading">
                      {copy.dashboard.steps.correctTitle}
                    </div>
                    <p className="mt-1 text-xs text-text-muted">
                      {copy.dashboard.steps.correctDesc}
                    </p>
                  </div>
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => navigate('/data-correction')}
                    className="mt-3 self-start"
                  >
                    {copy.dashboard.steps.correctCta}
                  </Button>
                </div>
              </Col>
              <Col xs={24} md={8}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-border bg-surface-muted p-3.5">
                  <div>
                    <div className="text-sm font-semibold text-heading">
                      {copy.dashboard.steps.logTitle}
                    </div>
                    <p className="mt-1 text-xs text-text-muted">
                      {copy.dashboard.steps.logDesc}
                    </p>
                  </div>
                  <Button
                    size="small"
                    icon={<AuditOutlined />}
                    onClick={() => navigate('/log-settings')}
                    className="mt-3 self-start"
                  >
                    {copy.dashboard.steps.logCta}
                  </Button>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </Card>

      {/* Interactive KPI Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} xl={6}>
          <Card className="h-full border-border shadow-sm">
            <Statistic
              title={copy.dashboard.kpis.pendingBatch}
              value={cmoBatchState.pendingRecords}
              suffix={`/ ${cmoBatchState.totalRecords}`}
              valueStyle={{
                color: cmoBatchState.pendingRecords === 0 ? '#127C24' : undefined,
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              }}
            />
            <div className="mt-2 flex items-center justify-between text-xs text-text-muted">
              <span>
                {cmoBatchState.pendingRecords === 0
                  ? copy.dashboard.kpis.processedBatchSub
                  : copy.dashboard.kpis.pendingBatchSub}
              </span>
              {cmoBatchState.pendingRecords === 0 && (
                <Tag color="success" icon={<CheckCircleOutlined />} className="m-0">
                  300
                </Tag>
              )}
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card className="h-full border-border shadow-sm">
            <Statistic
              title={copy.dashboard.kpis.correctedRecords}
              value={adjustedCount}
              suffix={`/ ${records.length}`}
              valueStyle={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
            />
            <div className="mt-2 text-xs text-text-muted">
              {copy.dashboard.kpis.correctedRecordsSub}
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card className="h-full border-border shadow-sm">
            <Statistic
              title={copy.dashboard.kpis.activeMenus}
              value={activeMenusCount}
              suffix={`/ ${managedMenus.length}`}
              valueStyle={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
            />
            <div className="mt-2 flex items-center justify-between text-xs text-text-muted">
              <span>{copy.dashboard.kpis.activeMenusSub}</span>
              <Tag color={menuLoggingEnabled ? 'success' : 'warning'} className="m-0">
                {menuLoggingEnabled ? copy.common.activeY : copy.common.inactiveN}
              </Tag>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card className="h-full border-border shadow-sm">
            <Statistic
              title={copy.dashboard.kpis.auditEvents}
              value={auditLogs.length}
              valueStyle={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-xs text-text-muted">
              <span>{copy.dashboard.kpis.auditEventsSub}</span>
              {unloggedChangesCount > 0 && (
                <Tag color="warning" className="m-0">
                  {unloggedChangesCount} {copy.common.unloggedSuffix}
                </Tag>
              )}
            </div>
          </Card>
        </Col>
      </Row>

      {/* CMO Batch Processing Panel + Recent Audit Activity */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={13}>
          <Card
            className="h-full border-border shadow-sm"
            title={copy.dashboard.cmoPanel.title}
            extra={
              <Tag color={cmoLoggingActive ? 'success' : 'warning'}>
                {cmoLoggingActive
                  ? copy.dashboard.cmoPanel.loggingStateOn
                  : copy.dashboard.cmoPanel.loggingStateOff}
              </Tag>
            }
          >
            <div className="space-y-4">
              <Paragraph type="secondary" className="!mb-0 text-sm">
                {copy.dashboard.cmoPanel.subtitle}
              </Paragraph>

              <Row gutter={[12, 12]}>
                <Col xs={24} sm={8}>
                  <label htmlFor="dash-year-filter" className="mb-1 block text-xs font-medium text-text-muted">
                    {copy.common.year}
                  </label>
                  <Select
                    id="dash-year-filter"
                    className="w-full"
                    value={yearFilter}
                    onChange={(val) => dispatch(setYearFilter(val))}
                    options={[
                      { value: 'ALL', label: copy.common.allYears },
                      { value: '2026', label: '2026' },
                      { value: '2025', label: '2025' },
                    ]}
                  />
                </Col>
                <Col xs={24} sm={8}>
                  <label htmlFor="dash-month-filter" className="mb-1 block text-xs font-medium text-text-muted">
                    {copy.common.month}
                  </label>
                  <Select
                    id="dash-month-filter"
                    className="w-full"
                    value={monthFilter}
                    onChange={(val) => dispatch(setMonthFilter(val))}
                    options={monthOptions}
                  />
                </Col>
                <Col xs={24} sm={8}>
                  <label htmlFor="dash-status-filter" className="mb-1 block text-xs font-medium text-text-muted">
                    {copy.common.status}
                  </label>
                  <Select<StatusFilterValue>
                    id="dash-status-filter"
                    className="w-full"
                    value={statusFilter}
                    onChange={(val) => dispatch(setStatusFilter(val))}
                    options={[
                      { value: 'ALL', label: copy.common.allStatuses },
                      { value: 'Pending', label: copy.statusLabels.Pending },
                      { value: 'Verified', label: copy.statusLabels.Verified },
                      { value: 'Adjusted', label: copy.statusLabels.Adjusted },
                    ]}
                  />
                </Col>
              </Row>

              <Row gutter={[12, 12]}>
                <Col xs={24} sm={14}>
                  <label htmlFor="dash-cmo-mode" className="mb-1 block text-xs font-medium text-text-muted">
                    {copy.dashboard.cmoPanel.modeLabel}
                  </label>
                  <Select<Exclude<CmoRunMode, 'none'>>
                    id="dash-cmo-mode"
                    className="w-full"
                    value={runMode}
                    onChange={(val) => setRunMode(val)}
                    options={[
                      {
                        value: 'on-demand-endpoint',
                        label: copy.dashboard.cmoPanel.modeEndpoint,
                      },
                      {
                        value: 'legacy-loop',
                        label: copy.dashboard.cmoPanel.modeLegacy,
                      },
                    ]}
                  />
                </Col>
                <Col xs={24} sm={10}>
                  <label htmlFor="dash-cmo-actor" className="mb-1 block text-xs font-medium text-text-muted">
                    {copy.dashboard.cmoPanel.triggeredByLabel}
                  </label>
                  <Input
                    id="dash-cmo-actor"
                    value={triggeredBy}
                    onChange={(e) => setTriggeredBy(e.target.value)}
                    placeholder="ops.operator"
                  />
                </Col>
              </Row>

              {running && (
                <Progress
                  percent={progress}
                  status="active"
                  strokeColor="#1AAC32"
                  format={() => copy.dashboard.cmoPanel.runningLabel}
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface-muted p-3 text-xs">
                <div className="space-y-0.5">
                  <div>
                    <Text type="secondary">{copy.dashboard.cmoPanel.matchingRecords}: </Text>
                    <Text strong className="font-mono">
                      {filteredRecords.length} / {records.length}
                    </Text>
                  </div>
                  <div>
                    <Text type="secondary">{copy.dashboard.cmoPanel.lastRunLabel}: </Text>
                    <Text strong>
                      {cmoBatchState.lastRunAt
                        ? `${cmoBatchState.lastRunAt} · ${cmoBatchState.lastRunMode}`
                        : copy.dashboard.cmoPanel.notRunYet}
                    </Text>
                  </div>
                </div>
                <Space wrap>
                  {previousSnapshot && (
                    <Button icon={<RollbackOutlined />} onClick={handleUndo}>
                      {copy.common.undo}
                    </Button>
                  )}
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    loading={running}
                    onClick={handleRunCmo}
                  >
                    {copy.dashboard.cmoPanel.runButton}
                  </Button>
                </Space>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={11}>
          <Card
            className="h-full border-border shadow-sm"
            title={copy.dashboard.recentActivity.title}
            extra={
              <Button
                type="link"
                size="small"
                onClick={() => navigate('/log-settings')}
                icon={<ArrowRightOutlined />}
                iconPosition="end"
              >
                {copy.dashboard.recentActivity.viewAllLogs}
              </Button>
            }
          >
            <Paragraph type="secondary" className="!mb-4 text-xs">
              {copy.dashboard.recentActivity.subtitle}
            </Paragraph>

            {auditLogs.length === 0 ? (
              <Text type="secondary" className="text-sm">
                {copy.dashboard.recentActivity.empty}
              </Text>
            ) : (
              <Timeline
                items={auditLogs.slice(0, 5).map((entry) => ({
                  color:
                    entry.action === 'DATA_CORRECTION'
                      ? 'green'
                      : entry.action === 'CMO_PROCESS'
                        ? 'cyan'
                        : 'blue',
                  children: (
                    <div className="space-y-1 pb-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Tag
                          color={
                            entry.action === 'DATA_CORRECTION'
                              ? 'green'
                              : entry.action === 'CMO_PROCESS'
                                ? 'cyan'
                                : 'blue'
                          }
                          className="m-0 text-[11px]"
                        >
                          {copy.actionLabels[entry.action]}
                        </Tag>
                        <span className="font-mono text-xs font-medium text-heading">
                          {entry.recordId}
                        </span>
                        <Text type="secondary" className="ml-auto font-mono text-[11px]">
                          {entry.timestamp}
                        </Text>
                      </div>
                      <div className="text-xs text-text">{entry.reason}</div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-text-muted">
                        <span className="font-mono">{entry.actor}</span>
                        {entry.changes.map((chg, idx) => (
                          <span
                            key={`${entry.id}-${chg.field}-${idx}`}
                            className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono"
                          >
                            {chg.field}: {chg.before} → {chg.after}
                          </span>
                        ))}
                      </div>
                    </div>
                  ),
                }))}
              />
            )}

            <div className="mt-2 border-t border-border pt-3">
              <Button
                type="default"
                block
                icon={<EditOutlined />}
                onClick={() => navigate('/data-correction')}
              >
                {copy.dashboard.recentActivity.goToCorrection}
              </Button>
            </div>
          </Card>
        </Col>
      </Row>

      <CmoBatchModal
        open={modalOpen}
        summary={modalSummary}
        locale={locale}
        onClose={() => setModalOpen(false)}
      />

      {/* Keep Title unused-lint safe if needed */}
      <Title level={5} className="sr-only">
        {copy.routeTitles.dashboard}
      </Title>
    </div>
  );
}
