import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Descriptions, Modal, Typography } from 'antd';
import { UI_COPY } from '../../data/i18n';
import type { Locale } from '../../store/uiSlice';
import type { CmoRunMode } from '../../types/domain';
import { StatusPill } from '../common/StatusPill';

const { Text } = Typography;

export interface CmoModalSummary {
  mode: Exclude<CmoRunMode, 'none'>;
  processedCount: number;
  durationLabel: string;
  auditWritten: boolean;
  triggeredBy: string;
  timestamp: string;
}

interface CmoBatchModalProps {
  open: boolean;
  summary: CmoModalSummary | null;
  locale: Locale;
  onClose: () => void;
}

export function CmoBatchModal({ open, summary, locale, onClose }: CmoBatchModalProps) {
  const copy = UI_COPY[locale];

  return (
    <Modal
      open={open && summary !== null}
      onCancel={onClose}
      title={
        <div className="flex items-center gap-2">
          <CheckCircleOutlined style={{ color: 'var(--accent)' }} />
          <span>{copy.dashboard.cmoPanel.modalTitle}</span>
        </div>
      }
      footer={[
        <Button key="close" type="primary" onClick={onClose}>
          {copy.common.close}
        </Button>,
      ]}
    >
      {summary && (
        <div className="space-y-4 pt-2">
          <Text type="secondary" className="block text-xs">
            {copy.dashboard.cmoPanel.modalSubtitle}
          </Text>
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label={copy.dashboard.cmoPanel.modalProcessed}>
              <span className="font-mono font-semibold text-heading tabular-nums">
                {summary.processedCount}
              </span>
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.modalMode}>
              <StatusPill tone={summary.mode === 'on-demand-endpoint' ? 'emerald' : 'amber'}>
                {summary.mode === 'on-demand-endpoint'
                  ? copy.dashboard.cmoPanel.modeEndpoint
                  : copy.dashboard.cmoPanel.modeLegacy}
              </StatusPill>
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.modalDuration}>
              <span className="tabular-nums">{summary.durationLabel}</span>
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.triggeredByLabel}>
              <span className="font-mono text-xs">{summary.triggeredBy}</span> ·{' '}
              <span className="font-mono text-xs text-text-muted tabular-nums">
                {summary.timestamp}
              </span>
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.modalAudit}>
              <StatusPill tone={summary.auditWritten ? 'emerald' : 'amber'}>
                {summary.auditWritten
                  ? copy.dashboard.cmoPanel.modalAuditWritten
                  : copy.dashboard.cmoPanel.modalAuditSkipped}
              </StatusPill>
            </Descriptions.Item>
          </Descriptions>
        </div>
      )}
    </Modal>
  );
}
