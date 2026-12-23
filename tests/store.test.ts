import { beforeEach, describe, expect, it } from 'vitest';
import { createAppStore } from '../src/store';
import {
  correctRecord,
  createRecord,
  resetMockData,
  runCmoEndpointSimulation,
  setMenuChannelLogging,
  setMenuLoggingEnabled,
  toggleManagedMenu,
  undoLastAction,
} from '../src/store/operationsSlice';
import {
  LOCALE_STORAGE_KEY,
  setLocale,
  setTheme,
  THEME_STORAGE_KEY,
  toggleLocale,
  toggleTheme,
} from '../src/store/uiSlice';

describe('operationsSlice', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('blocks correction when Changed By is empty', () => {
    const store = createAppStore();
    const beforeQty = store.getState().operations.records.find((r) => r.id === 'OPS-1042')?.quantity;
    const beforeLogCount = store.getState().operations.auditLogs.length;

    store.dispatch(
      correctRecord({
        recordId: 'OPS-1042',
        updates: {
          facilityZone: 'Zone West',
          quantity: 115,
          processingState: 'Adjusted',
          referenceNote: 'Adjusted recount',
        },
        changedBy: '   ',
        reason: 'Recount completed',
        timestamp: '2026-12-22 14:00',
      }),
    );

    const state = store.getState().operations;
    expect(state.lastValidationError).toContain('Changed By');
    expect(state.records.find((r) => r.id === 'OPS-1042')?.quantity).toBe(beforeQty);
    expect(state.auditLogs.length).toBe(beforeLogCount);
  });

  it('blocks correction when Reason is empty', () => {
    const store = createAppStore();
    store.dispatch(
      correctRecord({
        recordId: 'OPS-1042',
        updates: {
          facilityZone: 'Zone West',
          quantity: 115,
          processingState: 'Adjusted',
          referenceNote: 'Adjusted recount',
        },
        changedBy: 'ops.auditor',
        reason: '',
        timestamp: '2026-12-22 14:00',
      }),
    );

    expect(store.getState().operations.lastValidationError).toContain('Reason');
    expect(store.getState().operations.records.find((r) => r.id === 'OPS-1042')?.quantity).toBe(120);
  });

  it('updates record and writes structured audit log when logging is On', () => {
    const store = createAppStore();
    const initialLogs = store.getState().operations.auditLogs.length;

    store.dispatch(
      correctRecord({
        recordId: 'OPS-1042',
        updates: {
          facilityZone: 'Zone West',
          quantity: 118,
          processingState: 'Adjusted',
          referenceNote: 'Recount confirmed',
        },
        changedBy: 'ops.reviewer',
        reason: 'Physical pallet recount confirmed two damaged cartons.',
        timestamp: '2026-12-22 14:15',
      }),
    );

    const state = store.getState().operations;
    const updated = state.records.find((r) => r.id === 'OPS-1042');
    expect(updated?.quantity).toBe(118);
    expect(updated?.updatedBy).toBe('ops.reviewer');
    expect(state.auditLogs.length).toBe(initialLogs + 1);
    expect(state.auditLogs[0]?.action).toBe('DATA_CORRECTION');
    expect(state.auditLogs[0]?.actor).toBe('ops.reviewer');
    expect(state.auditLogs[0]?.changes).toContainEqual({
      field: 'Quantity',
      before: '120',
      after: '118',
    });
  });

  it('updates record without writing audit log when master logging is Off', () => {
    const store = createAppStore();
    const initialLogs = store.getState().operations.auditLogs.length;

    store.dispatch(setMenuLoggingEnabled(false));
    store.dispatch(
      correctRecord({
        recordId: 'OPS-1042',
        updates: {
          facilityZone: 'Zone West',
          quantity: 119,
          processingState: 'Adjusted',
          referenceNote: 'Silent adjustment test',
        },
        changedBy: 'ops.reviewer',
        reason: 'Testing paused audit logging.',
        timestamp: '2026-12-22 14:20',
      }),
    );

    const state = store.getState().operations;
    expect(state.records.find((r) => r.id === 'OPS-1042')?.quantity).toBe(119);
    expect(state.auditLogs.length).toBe(initialLogs);
    expect(state.unloggedChangesCount).toBe(1);
  });

  it('respects individual per-menu channel toggle and managed menu coupling', () => {
    const store = createAppStore();
    const initialLogs = store.getState().operations.auditLogs.length;

    store.dispatch(setMenuChannelLogging({ menu: 'creation', enabled: false }));
    store.dispatch(
      createRecord({
        batchCode: 'BATCH-Z99',
        facilityZone: 'Zone South',
        recordType: 'Inbound Receipt',
        quantity: 40,
        referenceNote: 'Channel off test',
        createdBy: 'ops.entry',
        timestamp: '2026-12-22 14:30',
      }),
    );

    let state = store.getState().operations;
    expect(state.records.some((r) => r.batchCode === 'BATCH-Z99')).toBe(true);
    expect(state.auditLogs.length).toBe(initialLogs);
    expect(state.managedMenus.find((m) => m.id === 'menu-creation')?.active).toBe(false);

    // Toggle CMO via managedMenus and verify menuChannels.cmo updates.
    store.dispatch(toggleManagedMenu({ menuId: 'menu-cmo', active: false }));
    state = store.getState().operations;
    expect(state.menuChannels.cmo).toBe(false);
  });

  it('runs the 300-record CMO on-demand endpoint simulation, logs it, and supports undo', () => {
    const store = createAppStore();
    store.dispatch(
      runCmoEndpointSimulation({
        mode: 'on-demand-endpoint',
        triggeredBy: 'ops.operator',
        timestamp: '2026-12-22 15:00',
      }),
    );

    let state = store.getState().operations;
    expect(state.cmoBatchState.lastProcessedCount).toBe(300);
    expect(state.cmoBatchState.pendingRecords).toBe(0);
    expect(state.cmoBatchState.lastRunMode).toBe('on-demand-endpoint');
    expect(state.auditLogs[0]?.action).toBe('CMO_PROCESS');

    store.dispatch(undoLastAction());
    state = store.getState().operations;
    expect(state.cmoBatchState.pendingRecords).toBe(300);
    expect(state.cmoBatchState.lastProcessedCount).toBe(0);
    expect(state.auditLogs.length).toBe(2);
  });

  it('resets state back to deterministic initial seed data', () => {
    const store = createAppStore();
    store.dispatch(setMenuLoggingEnabled(false));
    store.dispatch(
      createRecord({
        batchCode: 'TEMP-01',
        facilityZone: 'Zone East',
        recordType: 'Stock Transfer',
        quantity: 12,
        referenceNote: 'Temporary record',
        createdBy: 'tester',
        timestamp: '2026-12-22 15:10',
      }),
    );

    store.dispatch(resetMockData());
    const state = store.getState().operations;
    expect(state.menuLoggingEnabled).toBe(true);
    expect(state.records.length).toBe(6);
    expect(state.auditLogs.length).toBe(2);
    expect(state.unloggedChangesCount).toBe(0);
    expect(state.cmoBatchState.pendingRecords).toBe(300);
  });
});

describe('uiSlice', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('persists EN/ID locale and light/dark theme in localStorage', () => {
    const store = createAppStore();
    expect(store.getState().ui.locale).toBe('en');
    expect(store.getState().ui.theme).toBe('light');

    store.dispatch(toggleLocale());
    expect(store.getState().ui.locale).toBe('id');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('id');

    store.dispatch(setLocale('en'));
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');

    store.dispatch(toggleTheme());
    expect(store.getState().ui.theme).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    store.dispatch(setTheme('light'));
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });
});
