import { Empty, Table, Tag, Typography, type TableProps } from 'antd';
import { UI_COPY } from '../../data/i18n';
import type { Locale } from '../../store/uiSlice';
import type { AuditLogEntry } from '../../types/domain';

const { Text } = Typography;

interface AuditLogTableProps {
  logs: AuditLogEntry[];
  locale: Locale;
  pageSize?: number;
  emptyText?: string;
}

export function AuditLogTable({ logs, locale, pageSize = 6, emptyText }: AuditLogTableProps) {
  const copy = UI_COPY[locale];

  const columns: TableProps<AuditLogEntry>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 105,
      render: (id: string) => <span className="font-mono text-xs font-medium">{id}</span>,
    },
    {
      title: locale === 'id' ? 'Aksi' : 'Action',
      dataIndex: 'action',
      key: 'action',
      width: 155,
      render: (action: AuditLogEntry['action']) => {
        const color =
          action === 'DATA_CORRECTION'
            ? 'green'
            : action === 'CMO_PROCESS'
              ? 'cyan'
              : 'blue';
        return <Tag color={color}>{copy.actionLabels[action]}</Tag>;
      },
    },
    {
      title: locale === 'id' ? 'Target' : 'Record',
      dataIndex: 'recordId',
      key: 'recordId',
      width: 135,
      render: (val: string) => <span className="font-mono text-xs">{val}</span>,
    },
    {
      title: locale === 'id' ? 'Alasan & Perubahan' : 'Reason & Field Diff',
      key: 'details',
      render: (_: unknown, record: AuditLogEntry) => (
        <div className="space-y-1">
          <div className="text-sm">{record.reason}</div>
          <div className="flex flex-wrap gap-1.5">
            {record.changes.map((chg, index) => (
              <span
                key={`${record.id}-${chg.field}-${index}`}
                className="inline-flex items-center rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs"
              >
                {chg.field}: {chg.before} → {chg.after}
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
      width: 130,
      render: (actor: string) => <Text className="font-mono text-xs">{actor}</Text>,
    },
    {
      title: locale === 'id' ? 'Waktu' : 'Timestamp',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 140,
      render: (ts: string) => <Text type="secondary" className="font-mono text-xs">{ts}</Text>,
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
