import { CheckCircleOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Button, Descriptions, Modal, Tag, Typography } from 'antd';
import { UI_COPY } from '../../data/i18n';
import type { Locale } from '../../store/uiSlice';
import type { CmoRunMode } from '../../types/domain';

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
          <CheckCircleOutlined style={{ color: '#1AAC32' }} />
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
              <span className="font-mono font-semibold">{summary.processedCount}</span>
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.modalMode}>
              <Tag color={summary.mode === 'on-demand-endpoint' ? 'success' : 'warning'}>
                {summary.mode === 'on-demand-endpoint'
                  ? copy.dashboard.cmoPanel.modeEndpoint
                  : copy.dashboard.cmoPanel.modeLegacy}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.modalDuration}>
              {summary.durationLabel}
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.triggeredByLabel}>
              {summary.triggeredBy} · <span className="font-mono text-xs">{summary.timestamp}</span>
            </Descriptions.Item>
            <Descriptions.Item label={copy.dashboard.cmoPanel.modalAudit}>
              {summary.auditWritten ? (
                <Tag color="success">{copy.dashboard.cmoPanel.modalAuditWritten}</Tag>
              ) : (
                <Tag color="warning" icon={<InfoCircleOutlined />}>
                  {copy.dashboard.cmoPanel.modalAuditSkipped}
                </Tag>
              )}
            </Descriptions.Item>
          </Descriptions>
        </div>
      )}
    </Modal>
  );
}
