import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Col, Drawer, Input, Row, Select, Switch, Table, type TableProps } from 'antd';
import { useMemo, useState } from 'react';
import { StatusPill } from '../components/common/StatusPill';
import { AuditLogTable } from '../components/demos/AuditLogTable';
import { UI_COPY } from '../data/i18n';
import { useAppDispatch, useAppSelector } from '../store';
import {
  setMenuLoggingEnabled,
  toggleManagedMenu,
  type ManagedMenuEntry,
} from '../store/operationsSlice';

export function LogSettingsPage() {
  const dispatch = useAppDispatch();
  const locale = useAppSelector((state) => state.ui.locale);
  const copy = UI_COPY[locale];

  const { managedMenus, menuLoggingEnabled, auditLogs, unloggedChangesCount } = useAppSelector(
    (state) => state.operations,
  );

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'Y' | 'N'>('ALL');
  const [selectedMenu, setSelectedMenu] = useState<ManagedMenuEntry | null>(null);
  const [viewerChannel, setViewerChannel] = useState<string>('ALL');

  const activeCount = useMemo(
    () => (menuLoggingEnabled ? managedMenus.filter((m) => m.active).length : 0),
    [managedMenus, menuLoggingEnabled],
  );

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set(managedMenus.map((m) => m.category)));
    return [
      { value: 'ALL', label: copy.common.all },
      ...unique.map((cat) => ({ value: cat, label: cat })),
    ];
  }, [managedMenus, copy.common.all]);

  const filteredMenus = useMemo(() => {
    const q = search.trim().toLowerCase();
    return managedMenus.filter((menu) => {
      if (categoryFilter !== 'ALL' && menu.category !== categoryFilter) {
        return false;
      }
      if (statusFilter === 'Y' && !menu.active) {
        return false;
      }
      if (statusFilter === 'N' && menu.active) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        menu.nama_menu.toLowerCase().includes(q) ||
        menu.code.toLowerCase().includes(q) ||
        menu.category.toLowerCase().includes(q)
      );
    });
  }, [managedMenus, search, categoryFilter, statusFilter]);

  const logCountsByChannel = useMemo(() => {
    const counts: Record<string, number> = { cmo: 0, correction: 0, creation: 0 };
    for (const log of auditLogs) {
      counts[log.menu] = (counts[log.menu] ?? 0) + 1;
    }
    return counts;
  }, [auditLogs]);

  const viewerLogs = useMemo(() => {
    if (viewerChannel === 'ALL') {
      return auditLogs;
    }
    return auditLogs.filter((entry) => entry.menu === viewerChannel);
  }, [auditLogs, viewerChannel]);

  const drawerLogs = useMemo(() => {
    if (!selectedMenu || !selectedMenu.linkedChannel) {
      return [];
    }
    return auditLogs.filter((entry) => entry.menu === selectedMenu.linkedChannel);
  }, [selectedMenu, auditLogs]);

  const columns: TableProps<ManagedMenuEntry>['columns'] = [
    {
      title: copy.logSettingsPage.columns.menuName,
      dataIndex: 'nama_menu',
      key: 'nama_menu',
      width: 220,
      render: (_: string, record: ManagedMenuEntry) => (
        <div>
          <div className="font-semibold text-heading">{record.nama_menu}</div>
          <div className="text-xs text-text-muted">
            {locale === 'id' ? record.descriptionId : record.descriptionEn}
          </div>
        </div>
      ),
    },
    {
      title: copy.logSettingsPage.columns.code,
      dataIndex: 'code',
      key: 'code',
      width: 155,
      render: (code: string) => (
        <span className="font-mono text-xs text-text-muted tabular-nums">{code}</span>
      ),
    },
    {
      title: copy.logSettingsPage.columns.category,
      dataIndex: 'category',
      key: 'category',
      width: 115,
      render: (cat: string) => <StatusPill tone="slate">{cat}</StatusPill>,
    },
    {
      title: copy.logSettingsPage.columns.coupling,
      key: 'coupling',
      width: 145,
      render: (_: unknown, record: ManagedMenuEntry) =>
        record.linkedChannel ? (
          <StatusPill tone="emerald">{copy.logSettingsPage.coupledBadge}</StatusPill>
        ) : (
          <StatusPill tone="slate">{copy.logSettingsPage.mockConfigBadge}</StatusPill>
        ),
    },
    {
      title: copy.logSettingsPage.columns.status,
      key: 'status',
      width: 120,
      render: (_: unknown, record: ManagedMenuEntry) => {
        const effectiveActive = menuLoggingEnabled && record.active;
        return (
          <StatusPill tone={effectiveActive ? 'emerald' : 'amber'}>
            {effectiveActive ? copy.common.activeY : copy.common.inactiveN}
          </StatusPill>
        );
      },
    },
    {
      title: copy.logSettingsPage.columns.events,
      key: 'events',
      width: 110,
      align: 'right',
      render: (_: unknown, record: ManagedMenuEntry) => (
        <span className="font-mono text-xs font-semibold text-heading tabular-nums">
          {record.linkedChannel ? (logCountsByChannel[record.linkedChannel] ?? 0) : 0}
        </span>
      ),
    },
    {
      title: copy.logSettingsPage.columns.toggle,
      key: 'toggle',
      width: 115,
      align: 'center',
      render: (_: unknown, record: ManagedMenuEntry) => (
        <Switch
          checked={record.active}
          disabled={!menuLoggingEnabled}
          aria-label={`Toggle audit logging for ${record.nama_menu}`}
          checkedChildren="Y"
          unCheckedChildren="N"
          onChange={(checked) => dispatch(toggleManagedMenu({ menuId: record.id, active: checked }))}
        />
      ),
    },
    {
      title: copy.logSettingsPage.columns.inspect,
      key: 'inspect',
      width: 115,
      fixed: 'right',
      render: (_: unknown, record: ManagedMenuEntry) => (
        <Button
          size="small"
          icon={<EyeOutlined />}
          disabled={!record.linkedChannel}
          onClick={() => setSelectedMenu(record)}
        >
          {copy.common.viewLogs}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Flat Unboxed Header with Inline Master Logging Switch */}
      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="max-w-2xl space-y-1">
          <h1 className="m-0 text-2xl font-semibold tracking-tight text-heading sm:text-[26px]">
            {copy.logSettingsPage.title}
          </h1>
          <p className="m-0 text-[13px] leading-relaxed text-text-muted sm:text-sm">
            {copy.logSettingsPage.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 self-start rounded-md border border-border bg-surface px-3.5 py-2.5 md:self-auto">
          <div className="max-w-[240px]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-heading">
                {copy.logSettingsPage.masterTitle}
              </span>
            </div>
            <div className="mt-0.5 text-[11px] leading-snug text-text-muted">
              {menuLoggingEnabled ? copy.common.activeY : copy.common.inactiveN}
            </div>
          </div>
          <Switch
            checked={menuLoggingEnabled}
            aria-label={copy.logSettingsPage.masterTitle}
            checkedChildren="Y"
            unCheckedChildren="N"
            onChange={(checked) => dispatch(setMenuLoggingEnabled(checked))}
          />
        </div>
      </header>

      {/* Unified 3-cell Hairline Metric Strip */}
      <section
        aria-label="Audit logging telemetry"
        className="overflow-hidden rounded-md border border-border bg-surface"
      >
        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-4 py-3.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
              {copy.dashboard.kpis.activeMenus}
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
              <span className="text-2xl font-semibold leading-none text-heading">
                {activeCount}
              </span>
              <span className="text-xs text-text-muted">/ {managedMenus.length}</span>
            </div>
          </div>
          <div className="px-4 py-3.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
              {copy.dashboard.kpis.auditEvents}
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold leading-none text-heading tabular-nums">
              {auditLogs.length}
            </div>
          </div>
          <div className="px-4 py-3.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
              {copy.common.unloggedSuffix.toUpperCase()}
            </div>
            <div
              className={`mt-1.5 font-mono text-2xl font-semibold leading-none tabular-nums ${
                unloggedChangesCount > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-heading'
              }`}
            >
              {unloggedChangesCount}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet border-l-2 Inline Coupling Note */}
      <p
        className={`m-0 border-l-2 pl-3 text-xs leading-relaxed text-text-muted ${
          menuLoggingEnabled ? 'border-accent' : 'border-amber-500'
        }`}
      >
        <strong className="font-semibold text-heading">
          {copy.logSettingsPage.couplingBannerTitle}:
        </strong>{' '}
        {copy.logSettingsPage.couplingBannerDesc}
      </p>

      {/* Fused Table Frame 1: Search/Filters + Module Directory Table */}
      <section className="overflow-hidden rounded-md border border-border bg-surface">
        <div className="border-b border-border bg-surface-muted/50 px-4 py-3">
          <Row gutter={[10, 10]} align="middle">
            <Col xs={24} md={12}>
              <Input
                allowClear
                prefix={<SearchOutlined className="text-text-muted" />}
                placeholder={copy.common.searchPlaceholder}
                aria-label={copy.common.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </Col>
            <Col xs={12} md={6}>
              <Select
                aria-label={copy.logSettingsPage.filterCategory}
                className="w-full"
                value={categoryFilter}
                onChange={(val) => setCategoryFilter(val)}
                options={categoryOptions}
              />
            </Col>
            <Col xs={12} md={6}>
              <Select<'ALL' | 'Y' | 'N'>
                aria-label={copy.logSettingsPage.filterStatus}
                className="w-full"
                value={statusFilter}
                onChange={(val) => setStatusFilter(val)}
                options={[
                  { value: 'ALL', label: copy.common.allStatuses },
                  { value: 'Y', label: copy.common.activeY },
                  { value: 'N', label: copy.common.inactiveN },
                ]}
              />
            </Col>
          </Row>
        </div>

        <Table<ManagedMenuEntry>
          rowKey="id"
          columns={columns}
          dataSource={filteredMenus}
          scroll={{ x: 960 }}
          pagination={false}
        />
      </section>

      {/* Fused Table Frame 2: Module Filter + Audit Log Table */}
      <section className="overflow-hidden rounded-md border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-muted/50 px-4 py-3">
          <div>
            <h2 className="m-0 text-sm font-semibold text-heading">
              {copy.logSettingsPage.viewerTitle}
            </h2>
            <p className="m-0 text-xs text-text-muted">{copy.logSettingsPage.viewerSubtitle}</p>
          </div>
          <Select
            size="small"
            value={viewerChannel}
            onChange={(val) => setViewerChannel(val)}
            aria-label="Filter audit logs by module"
            className="w-44"
            options={[
              { value: 'ALL', label: copy.logSettingsPage.filterAllModules },
              { value: 'cmo', label: 'CMO Batch' },
              { value: 'correction', label: 'Data Correction' },
              { value: 'creation', label: 'Data Creation' },
            ]}
          />
        </div>

        <AuditLogTable
          logs={viewerLogs}
          locale={locale}
          emptyText={copy.logSettingsPage.emptyLogs}
        />
      </section>

      <Drawer
        open={selectedMenu !== null}
        onClose={() => setSelectedMenu(null)}
        width={680}
        title={
          selectedMenu
            ? `${copy.logSettingsPage.drawerTitle} — ${selectedMenu.nama_menu}`
            : copy.logSettingsPage.drawerTitle
        }
      >
        {selectedMenu && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
              <StatusPill tone="slate" mono>
                {selectedMenu.code}
              </StatusPill>
              <StatusPill tone={menuLoggingEnabled && selectedMenu.active ? 'emerald' : 'amber'}>
                {menuLoggingEnabled && selectedMenu.active
                  ? copy.common.activeY
                  : copy.common.inactiveN}
              </StatusPill>
              <span className="text-xs text-text-muted">
                {locale === 'id' ? selectedMenu.descriptionId : selectedMenu.descriptionEn}
              </span>
            </div>
            <div className="overflow-hidden rounded-md border border-border">
              <AuditLogTable
                logs={drawerLogs}
                locale={locale}
                emptyText={copy.logSettingsPage.emptyLogs}
              />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
