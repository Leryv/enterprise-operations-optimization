import {
  AuditOutlined,
  BookOutlined,
  DashboardOutlined,
  EditOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  ReloadOutlined,
  SunOutlined,
} from '@ant-design/icons';
import {
  App as AntdApp,
  Button,
  Drawer,
  Grid,
  Layout,
  Menu,
  Segmented,
  Tooltip,
  type MenuProps,
} from 'antd';
import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UI_COPY } from '../../data/i18n';
import { profile } from '../../data/profile';
import { getVisibleChannels } from '../../lib/visibility';
import { resetAndClearMockData, useAppDispatch, useAppSelector } from '../../store';
import { setLocale, toggleTheme, type Locale } from '../../store/uiSlice';
import { BrandMark } from '../common/BrandMark';
import { StatusPill } from '../common/StatusPill';
import { ContactLinks } from './ContactLinks';

const { Header, Sider, Content, Footer } = Layout;
const { useBreakpoint } = Grid;

interface AppShellProps {
  children: ReactNode;
}

const ROUTE_META: Array<{
  path: string;
  key: 'dashboard' | 'dataCorrection' | 'logSettings' | 'caseStudy';
  icon: ReactNode;
}> = [
  { path: '/', key: 'dashboard', icon: <DashboardOutlined /> },
  { path: '/data-correction', key: 'dataCorrection', icon: <EditOutlined /> },
  { path: '/log-settings', key: 'logSettings', icon: <AuditOutlined /> },
  { path: '/case-study', key: 'caseStudy', icon: <BookOutlined /> },
];

export function AppShell({ children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const screens = useBreakpoint();
  const isMobile = !screens.lg;

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { message } = AntdApp.useApp();

  const locale = useAppSelector((state) => state.ui.locale);
  const themeMode = useAppSelector((state) => state.ui.theme);
  const menuLoggingEnabled = useAppSelector((state) => state.operations.menuLoggingEnabled);
  const copy = UI_COPY[locale];
  const isDark = themeMode === 'dark';

  const activeRoute =
    ROUTE_META.find((item) => item.path === location.pathname) ?? ROUTE_META[0]!;

  const menuItems: MenuProps['items'] = ROUTE_META.map((item) => ({
    key: item.path,
    icon: item.icon,
    label: copy.nav[item.key],
  }));

  const handleMenuClick: MenuProps['onClick'] = (info) => {
    navigate(info.key);
    setMobileOpen(false);
  };

  const handleLocaleChange = (value: string | number) => {
    const next: Locale = value === 'id' ? 'id' : 'en';
    dispatch(setLocale(next));
  };

  const handleReset = () => {
    resetAndClearMockData(dispatch);
    void message.success(copy.resetSuccess);
  };

  const visibleChannels = getVisibleChannels(profile);
  const year = new Date().getFullYear();

  const sidebarContent = (isDrawer: boolean) => (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div
          className={`flex h-12 items-center gap-2.5 border-b border-border px-4 ${
            collapsed && !isDrawer ? 'justify-center px-2' : ''
          }`}
        >
          <BrandMark />
          {(!collapsed || isDrawer) && (
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[13px] font-semibold tracking-tight text-heading">
                {copy.brandName}
              </div>
              <div className="truncate font-mono text-[10px] text-text-muted">
                {copy.brandSubtitle}
              </div>
            </div>
          )}
        </div>

        {(!collapsed || isDrawer) && (
          <div className="px-4 pb-1 pt-4 font-mono text-[10px] font-medium uppercase tracking-wider text-text-muted">
            Console
          </div>
        )}

        <Menu
          mode="inline"
          theme={isDark ? 'dark' : 'light'}
          selectedKeys={[activeRoute.path]}
          items={menuItems}
          onClick={handleMenuClick}
          className="ops-sider-menu mt-1 border-r-0 bg-transparent"
          style={{ backgroundColor: 'transparent' }}
        />
      </div>

      {(!collapsed || isDrawer) && (
        <div className="border-t border-border px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Logging
            </span>
            <StatusPill tone={menuLoggingEnabled ? 'emerald' : 'amber'}>
              {menuLoggingEnabled ? copy.common.activeY : copy.common.inactiveN}
            </StatusPill>
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-text-muted">{copy.sidebarBadge}</p>
        </div>
      )}
    </div>
  );

  return (
    <Layout className="min-h-screen bg-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {copy.skipToContent}
      </a>

      {!isMobile && (
        <Sider
          collapsible
          collapsed={collapsed}
          trigger={null}
          width={220}
          collapsedWidth={64}
          theme={isDark ? 'dark' : 'light'}
          className="border-r border-border"
          style={{
            backgroundColor: isDark ? '#0B180E' : '#FAFDFA',
            position: 'sticky',
            top: 0,
            height: '100vh',
            overflow: 'auto',
          }}
        >
          {sidebarContent(false)}
        </Sider>
      )}

      <Drawer
        placement="left"
        open={isMobile && mobileOpen}
        onClose={() => setMobileOpen(false)}
        width={240}
        closable={false}
        styles={{
          body: {
            padding: 0,
            backgroundColor: isDark ? '#0B180E' : '#FAFDFA',
          },
        }}
      >
        {sidebarContent(true)}
      </Drawer>

      <Layout className="min-w-0 bg-bg">
        <Header
          className="sticky top-0 z-30 flex h-12 items-center justify-between gap-2 border-b border-border px-3 sm:px-5"
          style={{
            backgroundColor: isDark ? '#0F1F13' : '#FFFFFF',
            height: 48,
            lineHeight: 'normal',
            paddingInline: undefined,
          }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <Button
              type="text"
              size="small"
              icon={
                isMobile ? (
                  <MenuUnfoldOutlined />
                ) : collapsed ? (
                  <MenuUnfoldOutlined />
                ) : (
                  <MenuFoldOutlined />
                )
              }
              aria-label={
                isMobile
                  ? 'Open navigation menu'
                  : collapsed
                    ? 'Expand sidebar'
                    : 'Collapse sidebar'
              }
              onClick={() => (isMobile ? setMobileOpen(true) : setCollapsed((prev) => !prev))}
            />
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-1.5 text-[13px]"
            >
              <span className="hidden text-text-muted sm:inline">Console</span>
              <span className="hidden text-text-muted/60 sm:inline">/</span>
              <span className="truncate font-semibold text-heading">
                {copy.nav[activeRoute.key]}
              </span>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <StatusPill
              tone={menuLoggingEnabled ? 'emerald' : 'amber'}
              className="hidden md:inline-flex"
            >
              {menuLoggingEnabled ? copy.common.activeY : copy.common.masterLoggingOff}
            </StatusPill>

            <Segmented
              size="small"
              aria-label="Language switcher"
              value={locale}
              onChange={handleLocaleChange}
              options={[
                { label: 'EN', value: 'en' },
                { label: 'ID', value: 'id' },
              ]}
            />

            <Tooltip title={isDark ? copy.themeToLight : copy.themeToDark}>
              <Button
                type="default"
                size="small"
                icon={isDark ? <SunOutlined /> : <MoonOutlined />}
                aria-label={isDark ? copy.themeToLight : copy.themeToDark}
                onClick={() => dispatch(toggleTheme())}
              />
            </Tooltip>

            <Tooltip title={copy.resetDemo}>
              <Button
                type="default"
                size="small"
                icon={<ReloadOutlined />}
                onClick={handleReset}
                aria-label={copy.resetDemo}
              >
                {!isMobile && copy.resetDemo}
              </Button>
            </Tooltip>
          </div>
        </Header>

        <Content id="main-content" className="mx-auto w-full max-w-page flex-1 px-4 py-6 sm:px-6">
          {children}
        </Content>

        <Footer
          className="border-t border-border px-4 py-5 sm:px-6"
          style={{
            backgroundColor: isDark ? '#0F1F13' : '#FFFFFF',
            paddingBlock: 20,
          }}
        >
          <div className="mx-auto flex max-w-page flex-col gap-3">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-sm font-semibold text-heading">{profile.name}</span>
                <span className="text-xs text-text-muted">{profile.targetRole}</span>
              </div>
              <p className="text-xs text-text-muted">{copy.footer.disclaimer}</p>
            </div>
            <ContactLinks channels={visibleChannels} />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[11px] text-text-muted">
              <span className="tabular-nums">
                © {year} {profile.name}
              </span>
              <span className="font-sans">{profile.education}</span>
            </div>
          </div>
        </Footer>
      </Layout>
    </Layout>
  );
}
