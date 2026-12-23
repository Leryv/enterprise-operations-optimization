import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
  Col,
  Drawer,
  Input,
  Row,
  Select,
  Statistic,
  Switch,
  Table,
  Tag,
  Typography,
  type TableProps,
} from 'antd';
import { useMemo, useState } from 'react';
import { AuditLogTable } from '../components/demos/AuditLogTable';
import { UI_COPY } from '../data/i18n';
import { useAppDispatch, useAppSelector } from '../store';
import {
  setMenuLoggingEnabled,
  toggleManagedMenu,
  type ManagedMenuEntry,
} from '../store/operationsSlice';

const { Paragraph, Text } = Typography;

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
      width: 210,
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
      render: (code: string) => <span className="font-mono text-xs">{code}</span>,
    },
    {
      title: copy.logSettingsPage.columns.category,
      dataIndex: 'category',
      key: 'category',
      width: 115,
      render: (cat: string) => <Tag>{cat}</Tag>,
    },
    {
      title: copy.logSettingsPage.columns.coupling,
      key: 'coupling',
      width: 145,
      render: (_: unknown, record: ManagedMenuEntry) =>
        record.linkedChannel ? (
          <Tag color="green">{copy.logSettingsPage.coupledBadge}</Tag>
        ) : (
          <Tag color="default">{copy.logSettingsPage.mockConfigBadge}</Tag>
        ),
    },
    {
      title: copy.logSettingsPage.columns.status,
      key: 'status',
      width: 120,
      render: (_: unknown, record: ManagedMenuEntry) => {
        const effectiveActive = menuLoggingEnabled && record.active;
        return (
          <Tag color={effectiveActive ? 'success' : 'warning'}>
            {effectiveActive ? copy.common.activeY : copy.common.inactiveN}
          </Tag>
        );
      },
    },
    {
      title: copy.logSettingsPage.columns.events,
      key: 'events',
      width: 115,
      align: 'center',
      render: (_: unknown, record: ManagedMenuEntry) => (
        <span className="font-mono text-xs font-semibold">
          {record.linkedChannel ? (logCountsByChannel[record.linkedChannel] ?? 0) : 0}
        </span>
      ),
    },
    {
      title: copy.logSettingsPage.columns.toggle,
      key: 'toggle',
      width: 120,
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
      <Card className="border-border shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h1 className="m-0 text-xl font-semibold tracking-tight text-heading sm:text-2xl">
              {copy.logSettingsPage.title}
            </h1>
            <Paragraph type="secondary" className="!mb-0 mt-1 text-sm">
              {copy.logSettingsPage.subtitle}
            </Paragraph>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-muted px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-heading">
                {copy.logSettingsPage.masterTitle}
              </div>
              <div className="text-xs text-text-muted">{copy.logSettingsPage.masterDesc}</div>
            </div>
            <Switch
              checked={menuLoggingEnabled}
              aria-label={copy.logSettingsPage.masterTitle}
              checkedChildren="Y"
              unCheckedChildren="N"
              onChange={(checked) => dispatch(setMenuLoggingEnabled(checked))}
            />
          </div>
        </div>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card className="border-border shadow-sm">
            <Statistic
              title={copy.dashboard.kpis.activeMenus}
              value={activeCount}
              suffix={`/ ${managedMenus.length}`}
              valueStyle={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="border-border shadow-sm">
            <Statistic
              title={copy.dashboard.kpis.auditEvents}
              value={auditLogs.length}
              valueStyle={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="border-border shadow-sm">
            <Statistic
              title={copy.common.unloggedSuffix.toUpperCase()}
              value={unloggedChangesCount}
              valueStyle={{
                color: unloggedChangesCount > 0 ? '#92400e' : undefined,
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              }}
            />
          </Card>
        </Col>
      </Row>

      <Alert
        type={menuLoggingEnabled ? 'info' : 'warning'}
        showIcon
        message={copy.logSettingsPage.couplingBannerTitle}
        description={copy.logSettingsPage.couplingBannerDesc}
      />

      <Card className="border-border shadow-sm">
        <Row gutter={[12, 12]} className="mb-4">
          <Col xs={24} md={12}>
            <Input
              allowClear
              prefix={<SearchOutlined />}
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

        <Table<ManagedMenuEntry>
          rowKey="id"
          columns={columns}
          dataSource={filteredMenus}
          scroll={{ x: 960 }}
          pagination={false}
        />
      </Card>

      <Card
        className="border-border shadow-sm"
        title={copy.logSettingsPage.viewerTitle}
        extra={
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
        }
      >
        <Paragraph type="secondary" className="!mb-4 text-xs">
          {copy.logSettingsPage.viewerSubtitle}
        </Paragraph>
        <AuditLogTable
          logs={viewerLogs}
          locale={locale}
          emptyText={copy.logSettingsPage.emptyLogs}
        />
      </Card>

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
            <div className="flex flex-wrap items-center gap-2">
              <Tag>{selectedMenu.code}</Tag>
              <Tag color={menuLoggingEnabled && selectedMenu.active ? 'success' : 'warning'}>
                {menuLoggingEnabled && selectedMenu.active
                  ? copy.common.activeY
                  : copy.common.inactiveN}
              </Tag>
              <Text type="secondary" className="text-xs">
                {locale === 'id' ? selectedMenu.descriptionId : selectedMenu.descriptionEn}
              </Text>
            </div>
            <AuditLogTable
              logs={drawerLogs}
              locale={locale}
              emptyText={copy.logSettingsPage.emptyLogs}
            />
          </div>
        )}
      </Drawer>
    </div>
  );
}
