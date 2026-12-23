import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { createAppStore } from '../src/store';

function renderApp(initialEntries: string[] = ['/']) {
  const store = createAppStore();
  render(
    <Provider store={store}>
      <App initialEntries={initialEntries} />
    </Provider>,
  );
  return { store };
}

describe('Project 01 multi-route enterprise console', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.lang = 'en';
  });

  it('renders dashboard hero, single h1, disclaimer, and quick-try guide', () => {
    renderApp(['/']);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Enterprise Operations System Optimization');
    expect(
      screen.getAllByText(
        'Interactive client-side simulation using mock data (Redux state, no database). Not production data.',
      ).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Recruiter Quick-Try Guide')).toBeInTheDocument();
  });

  it('toggles EN/ID language and light/dark theme via Redux and DOM', async () => {
    const user = userEvent.setup();
    const { store } = renderApp(['/']);

    await user.click(screen.getByText('ID'));
    expect(store.getState().ui.locale).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(screen.getByText('Panduan Uji Cepat Rekruter')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ganti ke mode gelap' }));
    expect(store.getState().ui.theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('couples log-settings switch with CMO batch execution audit entries', async () => {
    const user = userEvent.setup();
    const { store } = renderApp(['/log-settings']);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Audit Log Settings');
    const cmoSwitch = screen.getByRole('switch', { name: 'Toggle audit logging for CMO Batch' });
    expect(cmoSwitch).toHaveAttribute('aria-checked', 'true');

    await user.click(cmoSwitch);
    expect(cmoSwitch).toHaveAttribute('aria-checked', 'false');
    expect(store.getState().operations.menuChannels.cmo).toBe(false);

    // Run CMO batch from Dashboard after navigating via sidebar click.
    await user.click(screen.getByRole('menuitem', { name: /Operations Dashboard/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Run CMO Batch/i })).toBeInTheDocument();
    });
    await user.click(screen.getByRole('button', { name: /Run CMO Batch/i }));

    await waitFor(() => {
      expect(store.getState().operations.cmoBatchState.pendingRecords).toBe(0);
    });

    // Audit log count stays at initial 2 because CMO logging was turned off.
    expect(store.getState().operations.auditLogs.length).toBe(2);
    expect(store.getState().operations.unloggedChangesCount).toBe(1);
  }, 60000);

  it('renders /data-correction table and opens correction drawer with live validation', async () => {
    const user = userEvent.setup();
    renderApp(['/data-correction']);

    expect(
      screen.getByRole('heading', { level: 1 }),
    ).toHaveTextContent('Data Correction & Batch Console');
    expect(screen.getByText('OPS-1042')).toBeInTheDocument();

    const correctButtons = screen.getAllByRole('button', { name: /Correct/i });
    expect(correctButtons.length).toBeGreaterThan(0);
    await user.click(correctButtons[0]!);

    await waitFor(() => {
      expect(screen.getByText(/Correct Operational Record/i)).toBeInTheDocument();
    });
  });

  it('renders /case-study with sanitized overview and architecture tabs', async () => {
    const user = userEvent.setup();
    renderApp(['/case-study']);

    expect(
      screen.getByRole('heading', { level: 1 }),
    ).toHaveTextContent('Enterprise Operations System Optimization');
    await user.click(screen.getByRole('tab', { name: 'Architecture Diagrams' }));

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 3,
          name: /Before vs\. After — CMO 300-Record Processing/i,
        }),
      ).toBeInTheDocument();
    });
  });
});
