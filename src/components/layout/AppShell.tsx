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
  Space,
  Tag,
  Tooltip,
  Typography,
  type MenuProps,
} from 'antd';
import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UI_COPY } from '../../data/i18n';
import { profile } from '../../data/profile';
import { getVisibleChannels } from '../../lib/visibility';
import { resetAndClearMockData, useAppDispatch, useAppSelector } from '../../store';
import { setLocale, toggleTheme, type Locale } from '../../store/uiSlice';
import { ContactLinks } from './ContactLinks';

const { Header, Sider, Content, Footer } = Layout;
const { Text } = Typography;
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
          className={`flex h-16 items-center gap-3 border-b border-border px-4 ${
            collapsed && !isDrawer ? 'justify-center px-2' : ''
          }`}
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold text-white"
            style={{ backgroundColor: isDark ? '#22C55E' : '#1AAC32' }}
            aria-hidden="true"
          >
            OC
          </div>
          {(!collapsed || isDrawer) && (
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-semibold text-heading">{copy.brandName}</div>
              <div className="truncate text-xs text-text-muted">{copy.brandSubtitle}</div>
            </div>
          )}
        </div>

        <Menu
          mode="inline"
          theme={isDark ? 'dark' : 'light'}
          selectedKeys={[activeRoute.path]}
          items={menuItems}
          onClick={handleMenuClick}
          className="ops-sider-menu mt-2 border-r-0 bg-transparent px-2"
          style={{ backgroundColor: 'transparent' }}
        />
      </div>

      {(!collapsed || isDrawer) && (
        <div className="m-3 rounded-lg border border-border bg-surface-muted p-3">
          <p className="text-xs font-medium text-text">{copy.sidebarBadge}</p>
          <div className="mt-2">
            <Tag color={menuLoggingEnabled ? 'success' : 'warning'} className="m-0">
              {menuLoggingEnabled ? copy.common.activeY : copy.common.masterLoggingOff}
            </Tag>
          </div>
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
          width={248}
          collapsedWidth={72}
          theme={isDark ? 'dark' : 'light'}
          className="border-r border-border"
          style={{
            backgroundColor: isDark ? '#0F1F13' : '#FAFDFA',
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
        width={260}
        closable={false}
        styles={{
          body: {
            padding: 0,
            backgroundColor: isDark ? '#0F1F13' : '#FAFDFA',
          },
        }}
      >
        {sidebarContent(true)}
      </Drawer>

      <Layout className="min-w-0 bg-bg">
        <Header
          className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-border px-3 sm:px-6"
          style={{
            backgroundColor: isDark ? '#0F1F13' : '#FFFFFF',
            lineHeight: 'normal',
            paddingInline: undefined,
          }}
        >
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Button
              type="text"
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
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-heading sm:text-base">
                {copy.routeTitles[activeRoute.key]}
              </div>
              {!isMobile && (
                <Text type="secondary" className="text-xs">
                  {copy.brandName} / {copy.nav[activeRoute.key]}
                </Text>
              )}
            </div>
          </div>

          <Space size={8} wrap={false} className="shrink-0">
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
          </Space>
        </Header>

        <Content id="main-content" className="mx-auto w-full max-w-page flex-1 px-4 py-6 sm:px-6">
          {children}
        </Content>

        <Footer
          className="border-t border-border px-4 py-6 sm:px-6"
          style={{
            backgroundColor: isDark ? '#0F1F13' : '#FFFFFF',
          }}
        >
          <div className="mx-auto flex max-w-page flex-col gap-4">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-heading">{profile.name}</p>
                <p className="text-xs text-text-muted">{profile.targetRole}</p>
              </div>
              <p className="text-xs text-text-muted">{copy.footer.disclaimer}</p>
            </div>
            <ContactLinks channels={visibleChannels} />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-text-muted">
              <span>
                © {year} {profile.name}
              </span>
              <span>{profile.education}</span>
            </div>
          </div>
        </Footer>
      </Layout>
    </Layout>
  );
}
