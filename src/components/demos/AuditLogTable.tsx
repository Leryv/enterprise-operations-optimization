import { Empty, Table, type TableProps } from 'antd';
import { UI_COPY } from '../../data/i18n';
import type { Locale } from '../../store/uiSlice';
import type { AuditLogEntry } from '../../types/domain';
import { StatusPill, type StatusTone } from '../common/StatusPill';

interface AuditLogTableProps {
  logs: AuditLogEntry[];
  locale: Locale;
  pageSize?: number;
  emptyText?: string;
}

const ACTION_TONE: Record<AuditLogEntry['action'], StatusTone> = {
  DATA_CORRECTION: 'emerald',
  CMO_PROCESS: 'sky',
  DATA_CREATION: 'slate',
};

export function AuditLogTable({ logs, locale, pageSize = 6, emptyText }: AuditLogTableProps) {
  const copy = UI_COPY[locale];

  const columns: TableProps<AuditLogEntry>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 105,
      render: (id: string) => (
        <span className="font-mono text-xs font-medium text-heading tabular-nums">{id}</span>
      ),
    },
    {
      title: locale === 'id' ? 'Aksi' : 'Action',
      dataIndex: 'action',
      key: 'action',
      width: 155,
      render: (action: AuditLogEntry['action']) => (
        <StatusPill tone={ACTION_TONE[action]}>{copy.actionLabels[action]}</StatusPill>
      ),
    },
    {
      title: locale === 'id' ? 'Target' : 'Record',
      dataIndex: 'recordId',
      key: 'recordId',
      width: 130,
      render: (val: string) => (
        <span className="font-mono text-xs text-text tabular-nums">{val}</span>
      ),
    },
    {
      title: locale === 'id' ? 'Alasan & Perubahan' : 'Reason & Field Diff',
      key: 'details',
      render: (_: unknown, record: AuditLogEntry) => (
        <div className="space-y-1">
          <div className="text-[13px] text-text">{record.reason}</div>
          <div className="flex flex-wrap gap-1.5">
            {record.changes.map((chg, index) => (
              <span
                key={`${record.id}-${chg.field}-${index}`}
                className="inline-flex items-center rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] text-text-muted tabular-nums"
              >
                <span className="text-heading">{chg.field}</span>: {chg.before} →{' '}
                <span className="text-accent">{chg.after}</span>
              </span>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: locale === 'id' ? 'Aktor' : 'Actor',
      dataIndex: 'actor',
      key: 'actor',
      width: 125,
      render: (actor: string) => <span className="font-mono text-xs text-text">{actor}</span>,
    },
    {
      title: locale === 'id' ? 'Waktu' : 'Timestamp',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 145,
      render: (ts: string) => (
        <span className="font-mono text-xs text-text-muted tabular-nums">{ts}</span>
      ),
    },
  ];

  return (
    <Table<AuditLogEntry>
      rowKey="id"
      columns={columns}
      dataSource={logs}
      size="small"
      scroll={{ x: 760 }}
      pagination={logs.length > pageSize ? { pageSize, showSizeChanger: false } : false}
      locale={{
        emptyText: (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={emptyText ?? copy.dashboard.recentActivity.empty}
          />
        ),
      }}
    />
  );
}
