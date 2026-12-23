import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Locale = 'en' | 'id';
export type ThemeMode = 'light' | 'dark';

export const LOCALE_STORAGE_KEY = 'andika_locale';
export const THEME_STORAGE_KEY = 'andika_theme';

export interface UiState {
  locale: Locale;
  theme: ThemeMode;
}

export function loadInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'en' || stored === 'id') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  return 'en';
}

export function loadInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  return 'light';
}

export function persistLocale(locale: Locale): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota or privacy errors.
  }
}

export function persistTheme(theme: ThemeMode): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota or privacy errors.
  }
}

export function createInitialUiState(): UiState {
  return {
    locale: loadInitialLocale(),
    theme: loadInitialTheme(),
  };
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: createInitialUiState,
  reducers: {
    setLocale(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
      persistLocale(action.payload);
    },
    toggleLocale(state) {
      const next: Locale = state.locale === 'en' ? 'id' : 'en';
      state.locale = next;
      persistLocale(next);
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
      persistTheme(action.payload);
    },
    toggleTheme(state) {
      const next: ThemeMode = state.theme === 'light' ? 'dark' : 'light';
      state.theme = next;
      persistTheme(next);
    },
  },
});

export const { setLocale, toggleLocale, setTheme, toggleTheme } = uiSlice.actions;

export const uiReducer = uiSlice.reducer;
