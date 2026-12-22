import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { createAppStore } from '../src/store';

function renderApp() {
  const store = createAppStore();
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
  return { store };
}

describe('Project 01 interactive app', () => {
  it('renders a single h1 and the required simulation disclaimer', () => {
    renderApp();
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Enterprise Operations System Optimization');
    expect(
      screen.getByText(
        'Interactive client-side simulation using mock data (Redux state, no database). Not production data.',
      ),
    ).toBeInTheDocument();
  });

  it('blocks empty Changed By / Reason, logs when On, skips when Off, and resets state', async () => {
    const user = userEvent.setup();
    renderApp();

    // Attempt submit with empty required fields.
    await user.click(screen.getByRole('button', { name: 'Apply Correction' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Changed By is required');

    // Fill changed quantity + Changed By + Reason while logging is On.
    const qtyInput = screen.getByLabelText(/Quantity \(current:/i);
    await user.clear(qtyInput);
    await user.type(qtyInput, '125');
    await user.type(screen.getByLabelText(/Changed By/i), 'auditor.one');
    await user.type(screen.getByLabelText(/Reason for Correction/i), 'Verified pallet recount.');
    await user.click(screen.getByRole('button', { name: 'Apply Correction' }));

    expect(screen.getByText(/3 entries/i)).toBeInTheDocument();
    expect(screen.getByText(/Verified pallet recount\./i)).toBeInTheDocument();

    // Toggle Menu-Level Logging Off and perform another correction.
    await user.click(screen.getByRole('switch'));
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');

    await user.clear(qtyInput);
    await user.type(qtyInput, '130');
    await user.type(screen.getByLabelText(/Reason for Correction/i), 'Unlogged follow-up edit.');
    await user.click(screen.getByRole('button', { name: 'Apply Correction' }));

    // Log count remains 3 entries and unlogged badge appears.
    expect(screen.getByText(/3 entries/i)).toBeInTheDocument();
    expect(screen.getByText(/1 unlogged update/i)).toBeInTheDocument();

    // Reset mock data restores initial seed state.
    await user.click(screen.getByRole('button', { name: 'Reset Mock Data' }));
    expect(screen.getByText(/2 entries/i)).toBeInTheDocument();
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });
});
