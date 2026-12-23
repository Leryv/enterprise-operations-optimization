import {
  EditOutlined,
  PlayCircleOutlined,
  PlusOutlined,
  RollbackOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import {
  Alert,
  App as AntdApp,
  Button,
  Col,
  Drawer,
  Form,
  Input,
  InputNumber,
  Modal,
  Progress,
  Row,
  Select,
  Space,
  Table,
  type TableProps,
} from 'antd';
import { useMemo, useState } from 'react';
import { StatusPill, type StatusTone } from '../components/common/StatusPill';
import { CmoBatchModal, type CmoModalSummary } from '../components/demos/CmoBatchModal';
import { formatNowTimestamp, getMonthOptions, UI_COPY } from '../data/i18n';
import { useAppDispatch, useAppSelector } from '../store';
import {
  correctRecord,
  createRecord,
  runCmoEndpointSimulation,
  setMonthFilter,
  setSearchQuery,
  setStatusFilter,
  setYearFilter,
  undoLastAction,
  type StatusFilterValue,
} from '../store/operationsSlice';
import type { OperationalRecord, RecordProcessingState } from '../types/domain';

interface CorrectionFormValues {
  facilityZone: string;
  quantity: number;
  processingState: RecordProcessingState;
  referenceNote: string;
  changedBy: string;
  reason: string;
}

interface CreateFormValues {
  batchCode: string;
  facilityZone: string;
  recordType: string;
  quantity: number;
  referenceNote?: string;
  createdBy: string;
}

const ZONE_OPTIONS = ['Zone North', 'Zone South', 'Zone East', 'Zone West', 'Zone Central'];
const RECORD_TYPES = ['Dispatch Manifest', 'Inbound Receipt', 'Stock Transfer', 'Return Intake'];

const RECORD_STATUS_TONE: Record<RecordProcessingState, StatusTone> = {
  Verified: 'emerald',
  Adjusted: 'sky',
  Pending: 'amber',
};

export function DataCorrectionPage() {
  const dispatch = useAppDispatch();
  const { message } = AntdApp.useApp();

  const locale = useAppSelector((state) => state.ui.locale);
  const copy = UI_COPY[locale];

  const {
    records,
    searchQuery,
    statusFilter,
    yearFilter,
    monthFilter,
    menuLoggingEnabled,
    menuChannels,
    previousSnapshot,
  } = useAppSelector((state) => state.operations);

  const [correctionForm] = Form.useForm<CorrectionFormValues>();
  const [createForm] = Form.useForm<CreateFormValues>();

  const [editingRecord, setEditingRecord] = useState<OperationalRecord | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [runningCmo, setRunningCmo] = useState(false);
  const [cmoProgress, setCmoProgress] = useState(0);
  const [cmoModalOpen, setCmoModalOpen] = useState(false);
  const [cmoSummary, setCmoSummary] = useState<CmoModalSummary | null>(null);

  const watchedValues = Form.useWatch([], correctionForm);

  const correctionLoggingOn = menuLoggingEnabled && menuChannels.correction;
  const creationLoggingOn = menuLoggingEnabled && menuChannels.creation;
  const cmoLoggingOn = menuLoggingEnabled && menuChannels.cmo;

  const monthOptions = useMemo(() => getMonthOptions(locale), [locale]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((record) => {
      if (statusFilter !== 'ALL' && record.processingState !== statusFilter) {
        return false;
      }
      if (yearFilter !== 'ALL' && !record.updatedAt.startsWith(yearFilter)) {
        return false;
      }
      if (monthFilter !== 'ALL' && record.updatedAt.slice(5, 7) !== monthFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        record.id.toLowerCase().includes(q) ||
        record.batchCode.toLowerCase().includes(q) ||
        record.facilityZone.toLowerCase().includes(q) ||
        record.recordType.toLowerCase().includes(q) ||
        record.updatedBy.toLowerCase().includes(q) ||
        record.referenceNote.toLowerCase().includes(q)
      );
    });
  }, [records, searchQuery, statusFilter, yearFilter, monthFilter]);

  const diffPreview = useMemo(() => {
    if (!editingRecord || !watchedValues) {
      return [];
    }
    const diffs: Array<{ field: string; before: string; after: string }> = [];
    const nextZone = (watchedValues.facilityZone ?? editingRecord.facilityZone).trim();
    const nextQty = watchedValues.quantity ?? editingRecord.quantity;
    const nextState = watchedValues.processingState ?? editingRecord.processingState;
    const nextNote = (watchedValues.referenceNote ?? editingRecord.referenceNote).trim();

    if (nextZone !== editingRecord.facilityZone) {
      diffs.push({
        field: copy.correctionPage.fields.zone,
        before: editingRecord.facilityZone,
        after: nextZone,
      });
    }
    if (nextQty !== editingRecord.quantity) {
      diffs.push({
        field: copy.correctionPage.fields.quantity,
        before: String(editingRecord.quantity),
        after: String(nextQty),
      });
    }
    if (nextState !== editingRecord.processingState) {
      diffs.push({
        field: copy.correctionPage.fields.state,
        before: copy.statusLabels[editingRecord.processingState],
        after: copy.statusLabels[nextState],
      });
    }
    if (nextNote !== editingRecord.referenceNote) {
      diffs.push({
        field: copy.correctionPage.fields.note,
        before: editingRecord.referenceNote || '—',
        after: nextNote || '—',
      });
    }
    return diffs;
  }, [editingRecord, watchedValues, copy]);

  const openCorrectionDrawer = (record: OperationalRecord) => {
    setFormError(null);
    setEditingRecord(record);
    correctionForm.setFieldsValue({
      facilityZone: record.facilityZone,
      quantity: record.quantity,
      processingState: record.processingState,
      referenceNote: record.referenceNote,
      changedBy: '',
      reason: '',
    });
  };

  const handleSubmitCorrection = (values: CorrectionFormValues) => {
    if (!editingRecord) {
      return;
    }
    const actor = (values.changedBy ?? '').trim();
    const reason = (values.reason ?? '').trim();
    if (!actor) {
      setFormError(copy.correctionPage.validation.changedByRequired);
      return;
    }
    if (!reason) {
      setFormError(copy.correctionPage.validation.reasonRequired);
      return;
    }
    if (!Number.isFinite(values.quantity) || values.quantity <= 0) {
      setFormError(copy.correctionPage.validation.quantityPositive);
      return;
    }
    if (diffPreview.length === 0) {
      setFormError(copy.correctionPage.validation.noChange);
      return;
    }

    dispatch(
      correctRecord({
        recordId: editingRecord.id,
        updates: {
          facilityZone: values.facilityZone,
          quantity: values.quantity,
          processingState: values.processingState,
          referenceNote: values.referenceNote ?? '',
        },
        changedBy: actor,
        reason,
        timestamp: formatNowTimestamp(),
      }),
    );

    void message.success(
      correctionLoggingOn
        ? `${editingRecord.id} — ${locale === 'id' ? 'diperbarui & dicatat di log audit' : 'updated & logged'}`
        : `${editingRecord.id} — ${locale === 'id' ? 'diperbarui tanpa log audit' : 'updated without audit log'}`,
    );
    setEditingRecord(null);
    setFormError(null);
  };

  const handleSubmitCreate = (values: CreateFormValues) => {
    dispatch(
      createRecord({
        batchCode: values.batchCode,
        facilityZone: values.facilityZone,
        recordType: values.recordType,
        quantity: values.quantity,
        referenceNote: values.referenceNote ?? '',
        createdBy: values.createdBy,
        timestamp: formatNowTimestamp(),
      }),
    );
    void message.success(
      creationLoggingOn
        ? locale === 'id'
          ? 'Data baru dibuat & dicatat ke log audit.'
          : 'Record created & written to audit log.'
        : locale === 'id'
          ? 'Data baru dibuat tanpa log audit.'
          : 'Record created without audit log.',
    );
    createForm.resetFields();
    setCreateOpen(false);
  };

  const handleRunCmo = () => {
    if (runningCmo) {
      return;
    }
    setRunningCmo(true);
    setCmoProgress(40);
    const timestamp = formatNowTimestamp();

    window.setTimeout(() => {
      setCmoProgress(100);
      dispatch(
        runCmoEndpointSimulation({
          mode: 'on-demand-endpoint',
          triggeredBy: 'ops.operator',
          timestamp,
        }),
      );
      setCmoSummary({
        mode: 'on-demand-endpoint',
        processedCount: 300,
        durationLabel:
          locale === 'id'
            ? '~5–10 detik (dilaporkan; detail pengukuran menyusul)'
            : '~5–10 s (reported; measurement details pending)',
        auditWritten: cmoLoggingOn,
        triggeredBy: 'ops.operator',
        timestamp,
      });
      setCmoModalOpen(true);
      setRunningCmo(false);
    }, 260);
  };

  const handleUndo = () => {
    dispatch(undoLastAction());
    void message.info(copy.common.undoSuccess);
  };

  const columns: TableProps<OperationalRecord>['columns'] = [
    {
      title: copy.correctionPage.tableColumns.id,
      dataIndex: 'id',
      key: 'id',
      width: 115,
      render: (id: string) => (
        <span className="font-mono text-xs font-semibold text-heading tabular-nums">{id}</span>
      ),
    },
    {
      title: copy.correctionPage.tableColumns.batch,
      dataIndex: 'batchCode',
      key: 'batchCode',
      width: 120,
      render: (batch: string) => (
        <span className="font-mono text-xs text-text-muted tabular-nums">{batch}</span>
      ),
    },
    {
      title: copy.correctionPage.tableColumns.zone,
      dataIndex: 'facilityZone',
      key: 'facilityZone',
      width: 130,
    },
    {
      title: copy.correctionPage.tableColumns.type,
      dataIndex: 'recordType',
      key: 'recordType',
      width: 155,
    },
    {
      title: copy.correctionPage.tableColumns.quantity,
      dataIndex: 'quantity',
      key: 'quantity',
      width: 95,
      align: 'right',
      sorter: (a, b) => a.quantity - b.quantity,
      render: (qty: number) => (
        <span className="font-mono text-xs font-semibold text-heading tabular-nums">{qty}</span>
      ),
    },
    {
      title: copy.correctionPage.tableColumns.status,
      dataIndex: 'processingState',
      key: 'processingState',
      width: 125,
      render: (state: RecordProcessingState) => (
        <StatusPill tone={RECORD_STATUS_TONE[state]}>{copy.statusLabels[state]}</StatusPill>
      ),
    },
    {
      title: copy.correctionPage.tableColumns.updatedAt,
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 145,
      render: (ts: string) => (
        <span className="font-mono text-xs text-text-muted tabular-nums">{ts}</span>
      ),
    },
    {
      title: copy.correctionPage.tableColumns.updatedBy,
      dataIndex: 'updatedBy',
      key: 'updatedBy',
      width: 120,
      render: (actor: string) => <span className="font-mono text-xs text-text">{actor}</span>,
    },
    {
      title: copy.correctionPage.tableColumns.action,
      key: 'action',
      width: 110,
      fixed: 'right',
      render: (_: unknown, record: OperationalRecord) => (
        <Button
          size="small"
          type="default"
          icon={<EditOutlined />}
          onClick={() => openCorrectionDrawer(record)}
        >
          {copy.correctionPage.correctBtn}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Flat Unboxed Page Header */}
      <header className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-1">
          <h1 className="m-0 text-2xl font-semibold tracking-tight text-heading sm:text-[26px]">
            {copy.correctionPage.title}
          </h1>
          <p className="m-0 text-[13px] leading-relaxed text-text-muted sm:text-sm">
            {copy.correctionPage.subtitle}
          </p>
        </div>
        <Space wrap size={8}>
          {previousSnapshot && (
            <Button icon={<RollbackOutlined />} onClick={handleUndo}>
              {copy.correctionPage.undoButton}
            </Button>
          )}
          <Button icon={<PlayCircleOutlined />} loading={runningCmo} onClick={handleRunCmo}>
            {copy.correctionPage.runCmoButton}
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              createForm.setFieldsValue({
                facilityZone: 'Zone North',
                recordType: 'Inbound Receipt',
                quantity: 50,
                createdBy: 'entry.clerk',
              });
              setCreateOpen(true);
            }}
          >
            {copy.correctionPage.createButton}
          </Button>
        </Space>
      </header>

      {runningCmo && (
        <Progress percent={cmoProgress} status="active" strokeColor="var(--accent)" />
      )}

      {/* Single Fused Bordered Table Frame */}
      <section className="overflow-hidden rounded-md border border-border bg-surface">
        <div className="border-b border-border bg-surface-muted/50 px-4 py-3">
          <Row gutter={[10, 10]} align="middle">
            <Col xs={24} md={10}>
              <Input
                allowClear
                prefix={<SearchOutlined className="text-text-muted" />}
                placeholder={copy.common.searchPlaceholder}
                aria-label={copy.common.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              />
            </Col>
            <Col xs={12} md={4}>
              <Select
                aria-label={copy.common.year}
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
            <Col xs={12} md={5}>
              <Select
                aria-label={copy.common.month}
                className="w-full"
                value={monthFilter}
                onChange={(val) => dispatch(setMonthFilter(val))}
                options={monthOptions}
              />
            </Col>
            <Col xs={24} md={5}>
              <Select<StatusFilterValue>
                aria-label={copy.common.status}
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
        </div>

        <Table<OperationalRecord>
          rowKey="id"
          columns={columns}
          dataSource={filteredRecords}
          scroll={{ x: 960 }}
          pagination={{ pageSize: 8, showSizeChanger: false }}
        />
      </section>

      {/* Sharp 6px Data Correction Drawer */}
      <Drawer
        open={editingRecord !== null}
        onClose={() => {
          setEditingRecord(null);
          setFormError(null);
        }}
        width={480}
        title={
          editingRecord ? (
            <span className="font-semibold text-heading">
              {copy.correctionPage.drawerTitle} —{' '}
              <span className="font-mono text-sm tabular-nums">{editingRecord.id}</span>
            </span>
          ) : (
            copy.correctionPage.drawerTitle
          )
        }
        destroyOnClose={false}
      >
        {editingRecord && (
          <div className="space-y-4">
            <div
              className={`border-l-2 py-1 pl-3 text-xs leading-relaxed text-text-muted ${
                correctionLoggingOn ? 'border-accent' : 'border-amber-500'
              }`}
            >
              <StatusPill tone={correctionLoggingOn ? 'emerald' : 'amber'} className="mb-1">
                {correctionLoggingOn ? copy.common.activeY : copy.common.inactiveN}
              </StatusPill>
              <div>
                {correctionLoggingOn
                  ? copy.correctionPage.drawerLoggingOn
                  : copy.correctionPage.drawerLoggingOff}
              </div>
            </div>

            {formError && (
              <Alert
                type="error"
                showIcon
                role="alert"
                message={formError}
                closable
                onClose={() => setFormError(null)}
              />
            )}

            <Form<CorrectionFormValues>
              form={correctionForm}
              layout="vertical"
              onFinish={handleSubmitCorrection}
            >
              <Form.Item
                label={copy.correctionPage.fields.zone}
                name="facilityZone"
                rules={[{ required: true }]}
              >
                <Select options={ZONE_OPTIONS.map((z) => ({ value: z, label: z }))} />
              </Form.Item>

              <Row gutter={12}>
                <Col span={12}>
                  <Form.Item
                    label={copy.correctionPage.fields.quantity}
                    name="quantity"
                    rules={[
                      {
                        required: true,
                        type: 'number',
                        min: 1,
                        message: copy.correctionPage.validation.quantityPositive,
                      },
                    ]}
                  >
                    <InputNumber min={1} className="w-full font-mono tabular-nums" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label={copy.correctionPage.fields.state}
                    name="processingState"
                    rules={[{ required: true }]}
                  >
                    <Select
                      options={[
                        { value: 'Pending', label: copy.statusLabels.Pending },
                        { value: 'Verified', label: copy.statusLabels.Verified },
                        { value: 'Adjusted', label: copy.statusLabels.Adjusted },
                      ]}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label={copy.correctionPage.fields.note} name="referenceNote">
                <Input.TextArea rows={2} placeholder={copy.correctionPage.placeholders.note} />
              </Form.Item>

              <div className="mb-4 rounded-md border border-border bg-surface-muted/60 p-3">
                <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                  {copy.correctionPage.diffTitle}
                </div>
                {diffPreview.length === 0 ? (
                  <div className="text-xs text-text-muted">{copy.correctionPage.diffEmpty}</div>
                ) : (
                  <div className="space-y-1.5">
                    {diffPreview.map((diff) => (
                      <div
                        key={diff.field}
                        className="flex flex-wrap items-center justify-between gap-1 text-xs"
                      >
                        <span className="font-medium text-heading">{diff.field}</span>
                        <span className="font-mono tabular-nums">
                          <span className="text-text-muted line-through">{diff.before}</span> →{' '}
                          <span className="font-semibold text-accent">{diff.after}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Form.Item
                label={copy.correctionPage.fields.changedBy}
                name="changedBy"
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: copy.correctionPage.validation.changedByRequired,
                  },
                ]}
              >
                <Input
                  placeholder={copy.correctionPage.placeholders.changedBy}
                  className="font-mono text-xs"
                />
              </Form.Item>

              <Form.Item
                label={copy.correctionPage.fields.reason}
                name="reason"
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: copy.correctionPage.validation.reasonRequired,
                  },
                ]}
              >
                <Input.TextArea rows={3} placeholder={copy.correctionPage.placeholders.reason} />
              </Form.Item>

              <Space className="w-full justify-end border-t border-border pt-3">
                <Button
                  onClick={() => {
                    setEditingRecord(null);
                    setFormError(null);
                  }}
                >
                  {copy.common.cancel}
                </Button>
                <Button type="primary" htmlType="submit">
                  {copy.correctionPage.submitCorrection}
                </Button>
              </Space>
            </Form>
          </div>
        )}
      </Drawer>

      {/* Create Record Modal */}
      <Modal
        open={createOpen}
        onCancel={() => setCreateOpen(false)}
        title={copy.correctionPage.createModalTitle}
        footer={null}
      >
        <div
          className={`mb-4 border-l-2 py-1 pl-3 text-xs leading-relaxed text-text-muted ${
            creationLoggingOn ? 'border-accent' : 'border-amber-500'
          }`}
        >
          {creationLoggingOn
            ? copy.correctionPage.drawerLoggingOn
            : copy.correctionPage.drawerLoggingOff}
        </div>
        <Form<CreateFormValues> form={createForm} layout="vertical" onFinish={handleSubmitCreate}>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                label={copy.correctionPage.fields.batchCode}
                name="batchCode"
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: copy.correctionPage.validation.batchRequired,
                  },
                ]}
              >
                <Input
                  placeholder={copy.correctionPage.placeholders.batchCode}
                  className="font-mono text-xs"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label={copy.correctionPage.fields.quantity}
                name="quantity"
                rules={[
                  {
                    required: true,
                    type: 'number',
                    min: 1,
                    message: copy.correctionPage.validation.quantityPositive,
                  },
                ]}
              >
                <InputNumber min={1} className="w-full font-mono tabular-nums" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                label={copy.correctionPage.fields.zone}
                name="facilityZone"
                rules={[{ required: true }]}
              >
                <Select options={ZONE_OPTIONS.map((z) => ({ value: z, label: z }))} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label={copy.correctionPage.fields.recordType}
                name="recordType"
                rules={[{ required: true }]}
              >
                <Select options={RECORD_TYPES.map((t) => ({ value: t, label: t }))} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label={copy.correctionPage.fields.createdBy}
            name="createdBy"
            rules={[
              {
                required: true,
                whitespace: true,
                message: copy.correctionPage.validation.createdByRequired,
              },
            ]}
          >
            <Input
              placeholder={copy.correctionPage.placeholders.createdBy}
              className="font-mono text-xs"
            />
          </Form.Item>

          <Form.Item label={copy.correctionPage.fields.note} name="referenceNote">
            <Input.TextArea rows={2} placeholder={copy.correctionPage.placeholders.note} />
          </Form.Item>

          <Space className="w-full justify-end border-t border-border pt-3">
            <Button onClick={() => setCreateOpen(false)}>{copy.common.cancel}</Button>
            <Button type="primary" htmlType="submit">
              {copy.correctionPage.submitCreate}
            </Button>
          </Space>
        </Form>
      </Modal>

      <CmoBatchModal
        open={cmoModalOpen}
        summary={cmoSummary}
        locale={locale}
        onClose={() => setCmoModalOpen(false)}
      />
    </div>
  );
}
