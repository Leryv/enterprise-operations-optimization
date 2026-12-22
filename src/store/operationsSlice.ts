import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  AuditLogEntry,
  CmoBatchState,
  CmoRunMode,
  FieldChange,
  MenuLoggingKey,
  OperationalRecord,
  RecordProcessingState,
} from '../types/domain';

export type StatusFilterValue = 'ALL' | RecordProcessingState;

export interface OperationsState {
  records: OperationalRecord[];
  auditLogs: AuditLogEntry[];
  menuLoggingEnabled: boolean;
  menuChannels: Record<MenuLoggingKey, boolean>;
  unloggedChangesCount: number;
  cmoBatchState: CmoBatchState;
  searchQuery: string;
  statusFilter: StatusFilterValue;
  selectedRecordId: string | null;
  lastValidationError: string | null;
  lastActionNotice: string | null;
  nextRecordSeq: number;
  nextLogSeq: number;
}

export const INITIAL_OPERATIONAL_RECORDS: OperationalRecord[] = [
  {
    id: 'OPS-1041',
    batchCode: 'BATCH-A12',
    facilityZone: 'Zone North',
    recordType: 'Dispatch Manifest',
    quantity: 48,
    processingState: 'Verified',
    referenceNote: 'Standard morning manifest verified against tally.',
    updatedAt: '2026-12-20 08:40',
    updatedBy: 'ops.admin',
  },
  {
    id: 'OPS-1042',
    batchCode: 'BATCH-B07',
    facilityZone: 'Zone West',
    recordType: 'Inbound Receipt',
    quantity: 120,
    processingState: 'Pending',
    referenceNote: 'Awaiting quantity confirmation after pallet recount.',
    updatedAt: '2026-12-20 09:15',
    updatedBy: 'entry.clerk',
  },
  {
    id: 'OPS-1043',
    batchCode: 'BATCH-C19',
    facilityZone: 'Zone Central',
    recordType: 'Stock Transfer',
    quantity: 64,
    processingState: 'Adjusted',
    referenceNote: 'Corrected unit count after duplicate scan removal.',
    updatedAt: '2026-12-21 10:05',
    updatedBy: 'ops.lead',
  },
  {
    id: 'OPS-1044',
    batchCode: 'BATCH-D03',
    facilityZone: 'Zone East',
    recordType: 'Dispatch Manifest',
    quantity: 32,
    processingState: 'Pending',
    referenceNote: 'Staged for afternoon handoff check.',
    updatedAt: '2026-12-21 13:20',
    updatedBy: 'entry.clerk',
  },
  {
    id: 'OPS-1045',
    batchCode: 'BATCH-E11',
    facilityZone: 'Zone South',
    recordType: 'Return Intake',
    quantity: 15,
    processingState: 'Verified',
    referenceNote: 'Inspection cleared; ready for archival.',
    updatedAt: '2026-12-22 08:50',
    updatedBy: 'ops.admin',
  },
  {
    id: 'OPS-1046',
    batchCode: 'BATCH-F04',
    facilityZone: 'Zone North',
    recordType: 'Inbound Receipt',
    quantity: 95,
    processingState: 'Pending',
    referenceNote: 'Initial entry created with active menu logging.',
    updatedAt: '2026-12-22 11:10',
    updatedBy: 'entry.clerk',
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'LOG-0002',
    action: 'DATA_CORRECTION',
    menu: 'correction',
    recordId: 'OPS-1043',
    actor: 'ops.lead',
    reason: 'Duplicate handheld scan inflated transfer quantity.',
    timestamp: '2026-12-21 10:05',
    changes: [{ field: 'Quantity', before: '68', after: '64' }],
  },
  {
    id: 'LOG-0001',
    action: 'DATA_CREATION',
    menu: 'creation',
    recordId: 'OPS-1046',
    actor: 'entry.clerk',
    reason: 'Created inbound receipt record for Zone North.',
    timestamp: '2026-12-22 11:10',
    changes: [{ field: 'Batch', before: '—', after: 'BATCH-F04 (95 units)' }],
  },
];

export function createInitialOperationsState(): OperationsState {
  return {
    records: INITIAL_OPERATIONAL_RECORDS.map((r) => ({ ...r })),
    auditLogs: INITIAL_AUDIT_LOGS.map((l) => ({
      ...l,
      changes: l.changes.map((c) => ({ ...c })),
    })),
    menuLoggingEnabled: true,
    menuChannels: {
      correction: true,
      creation: true,
      cmo: true,
    },
    unloggedChangesCount: 0,
    cmoBatchState: {
      batchLabel: 'CMO-BATCH-300',
      totalRecords: 300,
      pendingRecords: 300,
      lastRunMode: 'none',
      lastProcessedCount: 0,
      lastReportedDurationLabel: 'Not yet executed in this simulation',
      lastTriggeredBy: null,
      lastRunAt: null,
    },
    searchQuery: '',
    statusFilter: 'ALL',
    selectedRecordId: 'OPS-1042',
    lastValidationError: null,
    lastActionNotice: null,
    nextRecordSeq: 1047,
    nextLogSeq: 3,
  };
}

export interface CorrectRecordPayload {
  recordId: string;
  updates: {
    facilityZone: string;
    quantity: number;
    processingState: RecordProcessingState;
    referenceNote: string;
  };
  changedBy: string;
  reason: string;
  timestamp: string;
}

export interface CreateRecordPayload {
  batchCode: string;
  facilityZone: string;
  recordType: string;
  quantity: number;
  referenceNote: string;
  createdBy: string;
  timestamp: string;
}

export interface RunCmoPayload {
  mode: Exclude<CmoRunMode, 'none'>;
  triggeredBy: string;
  timestamp: string;
}

function formatLogId(seq: number): string {
  return `LOG-${String(seq).padStart(4, '0')}`;
}

function shouldWriteLog(state: OperationsState, menu: MenuLoggingKey): boolean {
  return state.menuLoggingEnabled && state.menuChannels[menu];
}

const operationsSlice = createSlice({
  name: 'operations',
  initialState: createInitialOperationsState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<StatusFilterValue>) {
      state.statusFilter = action.payload;
    },
    selectRecord(state, action: PayloadAction<string | null>) {
      state.selectedRecordId = action.payload;
      state.lastValidationError = null;
      state.lastActionNotice = null;
    },
    setMenuLoggingEnabled(state, action: PayloadAction<boolean>) {
      state.menuLoggingEnabled = action.payload;
      state.lastActionNotice = action.payload
        ? 'Menu-Level Logging is now On. Eligible actions will be appended to the Audit Log.'
        : 'Menu-Level Logging is now Off. State updates will proceed without writing Audit Log entries.';
    },
    setMenuChannelLogging(
      state,
      action: PayloadAction<{ menu: MenuLoggingKey; enabled: boolean }>,
    ) {
      state.menuChannels[action.payload.menu] = action.payload.enabled;
    },
    clearValidationError(state) {
      state.lastValidationError = null;
    },
    clearActionNotice(state) {
      state.lastActionNotice = null;
    },
    correctRecord(state, action: PayloadAction<CorrectRecordPayload>) {
      const { recordId, updates, changedBy, reason, timestamp } = action.payload;
      const actor = changedBy.trim();
      const trimmedReason = reason.trim();

      if (!actor) {
        state.lastValidationError = 'Changed By is required before submitting a correction.';
        state.lastActionNotice = null;
        return;
      }
      if (!trimmedReason) {
        state.lastValidationError = 'Reason is required before submitting a correction.';
        state.lastActionNotice = null;
        return;
      }
      if (!Number.isFinite(updates.quantity) || updates.quantity <= 0) {
        state.lastValidationError = 'Quantity must be a positive number.';
        state.lastActionNotice = null;
        return;
      }

      const target = state.records.find((record) => record.id === recordId);
      if (!target) {
        state.lastValidationError = `Record ${recordId} was not found.`;
        state.lastActionNotice = null;
        return;
      }

      const nextZone = updates.facilityZone.trim();
      const nextNote = updates.referenceNote.trim();
      const changes: FieldChange[] = [];

      if (target.facilityZone !== nextZone) {
        changes.push({ field: 'Facility Zone', before: target.facilityZone, after: nextZone });
      }
      if (target.quantity !== updates.quantity) {
        changes.push({
          field: 'Quantity',
          before: String(target.quantity),
          after: String(updates.quantity),
        });
      }
      if (target.processingState !== updates.processingState) {
        changes.push({
          field: 'Processing State',
          before: target.processingState,
          after: updates.processingState,
        });
      }
      if (target.referenceNote !== nextNote) {
        changes.push({
          field: 'Reference Note',
          before: target.referenceNote || '—',
          after: nextNote || '—',
        });
      }

      if (changes.length === 0) {
        state.lastValidationError =
          'Modify at least one field value before submitting a correction.';
        state.lastActionNotice = null;
        return;
      }

      target.facilityZone = nextZone;
      target.quantity = updates.quantity;
      target.processingState = updates.processingState;
      target.referenceNote = nextNote;
      target.updatedAt = timestamp;
      target.updatedBy = actor;
      state.lastValidationError = null;

      if (shouldWriteLog(state, 'correction')) {
        state.auditLogs.unshift({
          id: formatLogId(state.nextLogSeq),
          action: 'DATA_CORRECTION',
          menu: 'correction',
          recordId: target.id,
          actor,
          reason: trimmedReason,
          timestamp,
          changes,
        });
        state.nextLogSeq += 1;
        state.lastActionNotice = `Updated ${target.id} and recorded an audit entry.`;
      } else {
        state.unloggedChangesCount += 1;
        state.lastActionNotice = `Updated ${target.id} without writing an audit entry (Menu-Level Logging is Off).`;
      }
    },
    createRecord(state, action: PayloadAction<CreateRecordPayload>) {
      const { batchCode, facilityZone, recordType, quantity, referenceNote, createdBy, timestamp } =
        action.payload;
      const trimmedBatch = batchCode.trim();
      const actor = createdBy.trim();

      if (!trimmedBatch) {
        state.lastValidationError = 'Batch Code is required to create a record.';
        state.lastActionNotice = null;
        return;
      }
      if (!actor) {
        state.lastValidationError = 'Created By is required to create a record.';
        state.lastActionNotice = null;
        return;
      }
      if (!Number.isFinite(quantity) || quantity <= 0) {
        state.lastValidationError = 'Quantity must be a positive number.';
        state.lastActionNotice = null;
        return;
      }

      const id = `OPS-${state.nextRecordSeq}`;
      state.nextRecordSeq += 1;

      const newRecord: OperationalRecord = {
        id,
        batchCode: trimmedBatch.toUpperCase(),
        facilityZone: facilityZone.trim() || 'Zone North',
        recordType: recordType.trim() || 'Inbound Receipt',
        quantity,
        processingState: 'Pending',
        referenceNote: referenceNote.trim() || 'Created in client-side simulation.',
        updatedAt: timestamp,
        updatedBy: actor,
      };

      state.records.unshift(newRecord);
      state.selectedRecordId = id;
      state.lastValidationError = null;

      if (shouldWriteLog(state, 'creation')) {
        state.auditLogs.unshift({
          id: formatLogId(state.nextLogSeq),
          action: 'DATA_CREATION',
          menu: 'creation',
          recordId: id,
          actor,
          reason: `Created ${newRecord.recordType.toLowerCase()} record in ${newRecord.facilityZone}.`,
          timestamp,
          changes: [
            {
              field: 'Batch',
              before: '—',
              after: `${newRecord.batchCode} (${newRecord.quantity} units)`,
            },
          ],
        });
        state.nextLogSeq += 1;
        state.lastActionNotice = `Created ${id} and recorded an audit entry.`;
      } else {
        state.unloggedChangesCount += 1;
        state.lastActionNotice = `Created ${id} without writing an audit entry (Menu-Level Logging is Off).`;
      }
    },
    runCmoEndpointSimulation(state, action: PayloadAction<RunCmoPayload>) {
      const { mode, triggeredBy, timestamp } = action.payload;
      const actor = triggeredBy.trim() || 'ops.operator';
      const durationLabel =
        mode === 'on-demand-endpoint'
          ? '~5–10 s (reported; measurement details pending)'
          : '~30 min manual loop (reported; measurement details pending)';

      state.cmoBatchState = {
        batchLabel: 'CMO-BATCH-300',
        totalRecords: 300,
        pendingRecords: 0,
        lastRunMode: mode,
        lastProcessedCount: 300,
        lastReportedDurationLabel: durationLabel,
        lastTriggeredBy: actor,
        lastRunAt: timestamp,
      };
      state.lastValidationError = null;

      if (shouldWriteLog(state, 'cmo')) {
        state.auditLogs.unshift({
          id: formatLogId(state.nextLogSeq),
          action: 'CMO_PROCESS',
          menu: 'cmo',
          recordId: 'CMO-BATCH-300',
          actor,
          reason:
            mode === 'on-demand-endpoint'
              ? 'Triggered on-demand CMO endpoint for 300 mock records.'
              : 'Simulated legacy manual CMO background loop for 300 mock records.',
          timestamp,
          changes: [
            { field: 'Processed Records', before: '0', after: '300' },
            { field: 'Execution Mode', before: 'Manual queue', after: mode },
          ],
        });
        state.nextLogSeq += 1;
        state.lastActionNotice = `Processed 300 CMO records via ${mode} and logged the run.`;
      } else {
        state.unloggedChangesCount += 1;
        state.lastActionNotice = `Processed 300 CMO records via ${mode} without writing an audit entry (Menu-Level Logging is Off).`;
      }
    },
    resetMockData() {
      return createInitialOperationsState();
    },
  },
});

export const {
  setSearchQuery,
  setStatusFilter,
  selectRecord,
  setMenuLoggingEnabled,
  setMenuChannelLogging,
  clearValidationError,
  clearActionNotice,
  correctRecord,
  createRecord,
  runCmoEndpointSimulation,
  resetMockData,
} = operationsSlice.actions;

export const operationsReducer = operationsSlice.reducer;
