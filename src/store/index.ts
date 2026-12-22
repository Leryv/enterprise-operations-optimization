import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import {
  createInitialOperationsState,
  operationsReducer,
  resetMockData,
  type OperationsState,
} from './operationsSlice';

export const STORAGE_KEY = 'andika_p01_redux_state_v1';

function loadPersistedOperationsState(): OperationsState | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return undefined;
    }
    const parsed = JSON.parse(raw) as Partial<OperationsState>;
    if (!Array.isArray(parsed.records) || !Array.isArray(parsed.auditLogs)) {
      return undefined;
    }
    const base = createInitialOperationsState();
    return {
      ...base,
      ...parsed,
      menuChannels: {
        ...base.menuChannels,
        ...(parsed.menuChannels ?? {}),
      },
      cmoBatchState: {
        ...base.cmoBatchState,
        ...(parsed.cmoBatchState ?? {}),
      },
      lastValidationError: null,
      lastActionNotice: null,
    };
  } catch {
    return undefined;
  }
}

export function createAppStore(preloadedOperationsState?: OperationsState) {
  return configureStore({
    reducer: {
      operations: operationsReducer,
    },
    preloadedState: preloadedOperationsState
      ? { operations: preloadedOperationsState }
      : undefined,
  });
}

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const store = createAppStore(loadPersistedOperationsState());

if (typeof window !== 'undefined') {
  let lastSaved = '';
  store.subscribe(() => {
    try {
      const current = store.getState().operations;
      const serialized = JSON.stringify(current);
      if (serialized === lastSaved) {
        return;
      }
      lastSaved = serialized;
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore quota or privacy-mode storage errors.
    }
  });
}

export function clearPersistedDemoState(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors.
  }
}

export function resetAndClearMockData(dispatch: AppDispatch): void {
  clearPersistedDemoState();
  dispatch(resetMockData());
}

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
