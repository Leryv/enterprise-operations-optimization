import { App as AntdApp, ConfigProvider, theme as antdTheme } from 'antd';
import enUS from 'antd/locale/en_US';
import idID from 'antd/locale/id_ID';
import { useEffect, useMemo, type ReactNode } from 'react';
import { BrowserRouter, MemoryRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { DashboardPage } from './pages/DashboardPage';
import { DataCorrectionPage } from './pages/DataCorrectionPage';
import { LogSettingsPage } from './pages/LogSettingsPage';
import { useAppSelector } from './store';

interface AppProps {
  initialEntries?: string[];
}

function RouterWrapper({
  initialEntries,
  children,
}: {
  initialEntries?: string[];
  children: ReactNode;
}) {
  const futureFlags = {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  };
  if (initialEntries && initialEntries.length > 0) {
    return (
      <MemoryRouter initialEntries={initialEntries} future={futureFlags}>
        {children}
      </MemoryRouter>
    );
  }
  return <BrowserRouter future={futureFlags}>{children}</BrowserRouter>;
}

export function App({ initialEntries }: AppProps) {
  const locale = useAppSelector((state) => state.ui.locale);
  const themeMode = useAppSelector((state) => state.ui.theme);
  const isDark = themeMode === 'dark';

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const themeConfig = useMemo(
    () => ({
      algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      token: isDark
        ? {
            colorPrimary: '#22C55E',
            colorPrimaryHover: '#16A34A',
            colorBgLayout: '#071209',
            colorBgContainer: '#0F1F13',
            colorBgElevated: '#162B1B',
            colorText: '#ECFDF0',
            colorTextHeading: '#F3FEF5',
            colorTextSecondary: '#93B89B',
            colorBorder: '#1F3B26',
            colorBorderSecondary: '#1F3B26',
            borderRadius: 6,
            borderRadiusSM: 4,
            borderRadiusLG: 6,
            boxShadow: 'none',
            boxShadowSecondary: '0 4px 12px rgba(0, 0, 0, 0.35)',
            fontFamily:
              "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, -apple-system, sans-serif",
            fontFamilyCode:
              "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace",
          }
        : {
            colorPrimary: '#1AAC32',
            colorPrimaryHover: '#127C24',
            colorBgLayout: '#F4F7F4',
            colorBgContainer: '#FFFFFF',
            colorBgElevated: '#FFFFFF',
            colorText: '#1B2C1E',
            colorTextHeading: '#0B170D',
            colorTextSecondary: '#526D57',
            colorBorder: '#D9E8DC',
            colorBorderSecondary: '#D9E8DC',
            borderRadius: 6,
            borderRadiusSM: 4,
            borderRadiusLG: 6,
            boxShadow: 'none',
            boxShadowSecondary: '0 4px 12px rgba(11, 23, 13, 0.08)',
            fontFamily:
              "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, -apple-system, sans-serif",
            fontFamilyCode:
              "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace",
          },
      components: {
        Layout: {
          headerBg: isDark ? '#0F1F13' : '#FFFFFF',
          siderBg: isDark ? '#0B180E' : '#FAFDFA',
          bodyBg: isDark ? '#071209' : '#F4F7F4',
          footerBg: isDark ? '#0F1F13' : '#FFFFFF',
          headerHeight: 48,
        },
        Menu: {
          itemSelectedBg: isDark ? '#162B1B' : '#EDF6EE',
          itemSelectedColor: isDark ? '#ECFDF0' : '#0B170D',
          itemHoverBg: isDark ? '#122416' : '#F0F5F1',
          activeBarBorderWidth: 0,
        },
        Card: {
          colorBgContainer: isDark ? '#0F1F13' : '#FFFFFF',
          colorBorderSecondary: isDark ? '#1F3B26' : '#D9E8DC',
          borderRadiusLG: 6,
          boxShadowTertiary: 'none',
        },
        Button: {
          borderRadius: 6,
          borderRadiusSM: 5,
          primaryShadow: 'none',
          defaultShadow: 'none',
          dangerShadow: 'none',
          controlHeight: 34,
          controlHeightSM: 28,
        },
        Input: {
          borderRadius: 6,
        },
        Select: {
          borderRadius: 6,
        },
        Table: {
          colorBgContainer: isDark ? '#0F1F13' : '#FFFFFF',
          headerBg: isDark ? '#132618' : '#F7FAF7',
          rowHoverBg: isDark ? '#132618' : '#F4F8F5',
          borderColor: isDark ? '#1F3B26' : '#D9E8DC',
          headerBorderRadius: 0,
        },
        Drawer: {
          colorBgElevated: isDark ? '#0F1F13' : '#FFFFFF',
        },
        Modal: {
          borderRadiusLG: 6,
          contentBg: isDark ? '#0F1F13' : '#FFFFFF',
          headerBg: isDark ? '#0F1F13' : '#FFFFFF',
        },
        Tabs: {
          itemSelectedColor: isDark ? '#22C55E' : '#127C24',
          inkBarColor: isDark ? '#22C55E' : '#1AAC32',
        },
      },
    }),
    [isDark],
  );

  return (
    <ConfigProvider locale={locale === 'id' ? idID : enUS} theme={themeConfig}>
      <AntdApp>
        <RouterWrapper initialEntries={initialEntries}>
          <AppShell>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/data-correction" element={<DataCorrectionPage />} />
              <Route path="/log-settings" element={<LogSettingsPage />} />
              <Route path="/case-study" element={<CaseStudyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppShell>
        </RouterWrapper>
      </AntdApp>
    </ConfigProvider>
  );
}
