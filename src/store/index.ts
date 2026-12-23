import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import {
  createInitialOperationsState,
  operationsReducer,
  resetMockData,
  type OperationsState,
} from './operationsSlice';
import { createInitialUiState, uiReducer, type UiState } from './uiSlice';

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
    const mergedChannels = {
      ...base.menuChannels,
      ...(parsed.menuChannels ?? {}),
    };
    const mergedMenus = Array.isArray(parsed.managedMenus)
      ? base.managedMenus.map((baseMenu) => {
          const saved = parsed.managedMenus?.find((m) => m.id === baseMenu.id);
          if (!saved) {
            return baseMenu;
          }
          return {
            ...baseMenu,
            active: baseMenu.linkedChannel
              ? mergedChannels[baseMenu.linkedChannel]
              : saved.active,
          };
        })
      : base.managedMenus.map((baseMenu) => ({
          ...baseMenu,
          active: baseMenu.linkedChannel
            ? mergedChannels[baseMenu.linkedChannel]
            : baseMenu.active,
        }));

    return {
      ...base,
      ...parsed,
      menuChannels: mergedChannels,
      managedMenus: mergedMenus,
      cmoBatchState: {
        ...base.cmoBatchState,
        ...(parsed.cmoBatchState ?? {}),
      },
      previousSnapshot: null,
      lastValidationError: null,
      lastActionNotice: null,
    };
  } catch {
    return undefined;
  }
}

export function createAppStore(
  preloadedOperationsState?: OperationsState,
  preloadedUiState?: UiState,
) {
  return configureStore({
    reducer: {
      operations: operationsReducer,
      ui: uiReducer,
    },
    preloadedState: {
      operations: preloadedOperationsState ?? createInitialOperationsState(),
      ui: preloadedUiState ?? createInitialUiState(),
    },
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
      const serialized = JSON.stringify({
        ...current,
        previousSnapshot: null,
      });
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
