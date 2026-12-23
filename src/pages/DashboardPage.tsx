import {
  ArrowRightOutlined,
  AuditOutlined,
  BookOutlined,
  EditOutlined,
  PlayCircleOutlined,
  RollbackOutlined,
} from '@ant-design/icons';
import { App as AntdApp, Button, Input, Progress, Select } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusPill, type StatusTone } from '../components/common/StatusPill';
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
import type { AuditLogEntry, CmoRunMode } from '../types/domain';

const ACTION_DOT_COLOR: Record<AuditLogEntry['action'], string> = {
  DATA_CORRECTION: 'var(--dot-emerald)',
  CMO_PROCESS: 'var(--dot-sky)',
  DATA_CREATION: 'var(--dot-slate)',
};

function stripStepPrefix(title: string): string {
  return title.replace(/^\d+\.\s*/, '');
}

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

  const cmoStepDone = cmoBatchState.pendingRecords === 0;
  const correctionStepDone = useMemo(
    () => auditLogs.some((entry) => entry.action === 'DATA_CORRECTION' && entry.id !== 'LOG-0001'),
    [auditLogs],
  );
  const loggingStepDone =
    !menuLoggingEnabled || !menuChannels.cmo || !menuChannels.correction || !menuChannels.creation;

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

  const quickTrySteps: Array<{
    index: string;
    title: string;
    desc: string;
    cta: string;
    icon: React.ReactNode;
    done: boolean;
    primary?: boolean;
    loading?: boolean;
    onClick: () => void;
  }> = [
    {
      index: '01',
      title: stripStepPrefix(copy.dashboard.steps.cmoTitle),
      desc: copy.dashboard.steps.cmoDesc,
      cta: copy.dashboard.steps.cmoCta,
      icon: <PlayCircleOutlined />,
      done: cmoStepDone,
      primary: true,
      loading: running,
      onClick: handleRunCmo,
    },
    {
      index: '02',
      title: stripStepPrefix(copy.dashboard.steps.correctTitle),
      desc: copy.dashboard.steps.correctDesc,
      cta: copy.dashboard.steps.correctCta,
      icon: <EditOutlined />,
      done: correctionStepDone,
      onClick: () => navigate('/data-correction'),
    },
    {
      index: '03',
      title: stripStepPrefix(copy.dashboard.steps.logTitle),
      desc: copy.dashboard.steps.logDesc,
      cta: copy.dashboard.steps.logCta,
      icon: <AuditOutlined />,
      done: loggingStepDone,
      onClick: () => navigate('/log-settings'),
    },
  ];

  const cmoChannelTone: StatusTone = cmoLoggingActive ? 'emerald' : 'amber';

  return (
    <div className="space-y-5">
      {/* Flat Unboxed Editorial Header */}
      <header className="space-y-3 pb-1">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
          <div className="max-w-3xl space-y-1">
            <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
              {copy.dashboard.eyebrow}
            </div>
            <h1 className="m-0 text-2xl font-semibold tracking-tight text-heading sm:text-[26px] sm:leading-tight">
              {copy.dashboard.heroTitle}
            </h1>
            <p className="m-0 max-w-2xl text-[13px] leading-relaxed text-text-muted sm:text-sm">
              {copy.dashboard.heroSubtitle}
            </p>
          </div>
          <Button
            type="default"
            icon={<BookOutlined />}
            onClick={() => navigate('/case-study')}
            className="shrink-0 self-start"
          >
            {copy.dashboard.recentActivity.readCaseStudy}
          </Button>
        </div>

        <p className="m-0 border-l-2 border-accent pl-3 text-xs leading-relaxed text-text-muted">
          {copy.footer.disclaimer}
        </p>
      </header>

      {/* Slim Horizontal Task-Runner Quick-Try Bar */}
      <section
        aria-label={copy.dashboard.quickTryTitle}
        className="overflow-hidden rounded-md border border-border bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-4 py-2">
          <span className="text-xs font-semibold text-heading">
            {copy.dashboard.quickTryTitle}
          </span>
          <span className="text-[11px] text-text-muted">{copy.dashboard.quickTrySubtitle}</span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {quickTrySteps.map((step) => (
            <div key={step.index} className="flex flex-col justify-between gap-3 px-4 py-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-semibold text-text-muted tabular-nums">
                      {step.index}
                    </span>
                    <span className="truncate text-[13px] font-semibold text-heading">
                      {step.title}
                    </span>
                  </div>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: step.done ? 'var(--dot-emerald)' : 'var(--border)',
                    }}
                    title={step.done ? 'Completed' : 'Pending'}
                    aria-hidden="true"
                  />
                </div>
                <p className="m-0 text-xs leading-snug text-text-muted">{step.desc}</p>
              </div>
              <Button
                type={step.primary ? 'primary' : 'default'}
                size="small"
                icon={step.icon}
                loading={step.loading}
                onClick={step.onClick}
                className="self-start"
              >
                {step.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Unified 4-cell Hairline Telemetry Bar */}
      <section
        aria-label="Console telemetry"
        className="overflow-hidden rounded-md border border-border bg-surface"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-r border-border px-4 py-3.5 lg:border-b-0">
            <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
              {copy.dashboard.kpis.pendingBatch}
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
              <span
                className={`text-2xl font-semibold leading-none ${
                  cmoBatchState.pendingRecords === 0 ? 'text-accent' : 'text-heading'
                }`}
              >
                {cmoBatchState.pendingRecords}
              </span>
              <span className="text-xs text-text-muted">/ {cmoBatchState.totalRecords}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-text-muted">
              <span className="truncate">
                {cmoBatchState.pendingRecords === 0
                  ? copy.dashboard.kpis.processedBatchSub
                  : copy.dashboard.kpis.pendingBatchSub}
              </span>
              {cmoBatchState.pendingRecords === 0 && (
                <StatusPill tone="emerald" mono>
                  300
                </StatusPill>
              )}
            </div>
          </div>

          <div className="border-b border-border px-4 py-3.5 lg:border-b-0 lg:border-r">
            <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
              {copy.dashboard.kpis.correctedRecords}
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
              <span className="text-2xl font-semibold leading-none text-heading">
                {adjustedCount}
              </span>
              <span className="text-xs text-text-muted">/ {records.length}</span>
            </div>
            <div className="mt-1.5 truncate text-[11px] text-text-muted">
              {copy.dashboard.kpis.correctedRecordsSub}
            </div>
          </div>

          <div className="border-r border-border px-4 py-3.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
              {copy.dashboard.kpis.activeMenus}
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
              <span className="text-2xl font-semibold leading-none text-heading">
                {activeMenusCount}
              </span>
              <span className="text-xs text-text-muted">/ {managedMenus.length}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-text-muted">
              <span className="truncate">{copy.dashboard.kpis.activeMenusSub}</span>
              <StatusPill tone={menuLoggingEnabled ? 'emerald' : 'amber'}>
                {menuLoggingEnabled ? copy.common.activeY : copy.common.inactiveN}
              </StatusPill>
            </div>
          </div>

          <div className="px-4 py-3.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
              {copy.dashboard.kpis.auditEvents}
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold leading-none text-heading tabular-nums">
              {auditLogs.length}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1 text-[11px] text-text-muted">
              <span className="truncate">{copy.dashboard.kpis.auditEventsSub}</span>
              {unloggedChangesCount > 0 && (
                <StatusPill tone="amber" mono>
                  {unloggedChangesCount} {copy.common.unloggedSuffix}
                </StatusPill>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric 12-col Workbench */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 7-col CMO Batch Execution Console */}
        <section className="flex flex-col overflow-hidden rounded-md border border-border bg-surface lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
            <h2 className="m-0 text-sm font-semibold text-heading">
              {copy.dashboard.cmoPanel.title}
            </h2>
            <StatusPill tone={cmoChannelTone}>
              {cmoLoggingActive
                ? copy.dashboard.cmoPanel.loggingStateOn
                : copy.dashboard.cmoPanel.loggingStateOff}
            </StatusPill>
          </div>

          <div className="flex-1 space-y-4 p-4">
            <p className="m-0 text-[13px] leading-relaxed text-text-muted">
              {copy.dashboard.cmoPanel.subtitle}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="dash-year-filter"
                  className="mb-1 block font-mono text-[11px] font-medium uppercase tracking-wide text-text-muted"
                >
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
              </div>
              <div>
                <label
                  htmlFor="dash-month-filter"
                  className="mb-1 block font-mono text-[11px] font-medium uppercase tracking-wide text-text-muted"
                >
                  {copy.common.month}
                </label>
                <Select
                  id="dash-month-filter"
                  className="w-full"
                  value={monthFilter}
                  onChange={(val) => dispatch(setMonthFilter(val))}
                  options={monthOptions}
                />
              </div>
              <div>
                <label
                  htmlFor="dash-status-filter"
                  className="mb-1 block font-mono text-[11px] font-medium uppercase tracking-wide text-text-muted"
                >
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
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <label
                  htmlFor="dash-cmo-mode"
                  className="mb-1 block font-mono text-[11px] font-medium uppercase tracking-wide text-text-muted"
                >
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
              </div>
              <div className="sm:col-span-5">
                <label
                  htmlFor="dash-cmo-actor"
                  className="mb-1 block font-mono text-[11px] font-medium uppercase tracking-wide text-text-muted"
                >
                  {copy.dashboard.cmoPanel.triggeredByLabel}
                </label>
                <Input
                  id="dash-cmo-actor"
                  value={triggeredBy}
                  onChange={(e) => setTriggeredBy(e.target.value)}
                  placeholder="ops.operator"
                  className="font-mono text-xs"
                />
              </div>
            </div>

            {running && (
              <Progress
                percent={progress}
                status="active"
                strokeColor="var(--accent)"
                format={() => copy.dashboard.cmoPanel.runningLabel}
              />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-muted/60 px-4 py-3 text-xs">
            <div className="space-y-0.5">
              <div className="text-text-muted">
                {copy.dashboard.cmoPanel.matchingRecords}:{' '}
                <span className="font-mono font-semibold text-heading tabular-nums">
                  {filteredRecords.length} / {records.length}
                </span>
              </div>
              <div className="text-text-muted">
                {copy.dashboard.cmoPanel.lastRunLabel}:{' '}
                <span className="font-mono font-medium text-text tabular-nums">
                  {cmoBatchState.lastRunAt
                    ? `${cmoBatchState.lastRunAt} · ${cmoBatchState.lastRunMode}`
                    : copy.dashboard.cmoPanel.notRunYet}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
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
            </div>
          </div>
        </section>

        {/* 5-col Structured Audit Diff Stream */}
        <section className="flex flex-col overflow-hidden rounded-md border border-border bg-surface lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <h2 className="m-0 text-sm font-semibold text-heading">
              {copy.dashboard.recentActivity.title}
            </h2>
            <button
              type="button"
              onClick={() => navigate('/log-settings')}
              className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <span>{copy.dashboard.recentActivity.viewAllLogs}</span>
              <ArrowRightOutlined className="text-[10px]" />
            </button>
          </div>

          <div className="flex-1 divide-y divide-border">
            {auditLogs.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-text-muted">
                {copy.dashboard.recentActivity.empty}
              </div>
            ) : (
              auditLogs.slice(0, 6).map((entry) => (
                <div key={entry.id} className="space-y-1.5 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: ACTION_DOT_COLOR[entry.action] }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-heading">
                      {copy.actionLabels[entry.action]}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted tabular-nums">
                      {entry.recordId}
                    </span>
                    <span className="ml-auto font-mono text-[11px] text-text-muted tabular-nums">
                      {entry.timestamp}
                    </span>
                  </div>
                  <div className="pl-3.5 text-xs leading-snug text-text">{entry.reason}</div>
                  <div className="flex flex-wrap items-center gap-1.5 pl-3.5 font-mono text-[11px] text-text-muted tabular-nums">
                    <span className="text-text">{entry.actor}</span>
                    {entry.changes.map((chg, idx) => (
                      <span
                        key={`${entry.id}-${chg.field}-${idx}`}
                        className="rounded border border-border bg-surface-muted px-1.5 py-0.5"
                      >
                        {chg.field}: {chg.before} → <span className="text-accent">{chg.after}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-border bg-surface-muted/60 px-4 py-2.5">
            <Button
              type="default"
              size="small"
              block
              icon={<EditOutlined />}
              onClick={() => navigate('/data-correction')}
            >
              {copy.dashboard.recentActivity.goToCorrection}
            </Button>
          </div>
        </section>
      </div>

      <CmoBatchModal
        open={modalOpen}
        summary={modalSummary}
        locale={locale}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
