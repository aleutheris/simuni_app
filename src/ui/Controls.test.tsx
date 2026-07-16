import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Controls } from './Controls';
import { DEFAULT_PARAMS } from '../sim';

const noop = (): void => {};

const renderControls = (overrides: Partial<Parameters<typeof Controls>[0]> = {}) =>
  render(
    <Controls
      params={DEFAULT_PARAMS}
      onChange={noop}
      onLaunch={noop}
      onReset={noop}
      showTrace
      onToggleTrace={noop}
      {...overrides}
    />,
  );

describe('Controls', () => {
  it('invokes onLaunch when Launch is clicked', async () => {
    const onLaunch = vi.fn();
    renderControls({ onLaunch });
    await userEvent.click(screen.getByRole('button', { name: /launch/i }));
    expect(onLaunch).toHaveBeenCalledTimes(1);
  });

  it('applies a gravity preset through onChange', async () => {
    const onChange = vi.fn();
    renderControls({ onChange });
    await userEvent.click(screen.getByRole('button', { name: 'Moon' }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ gravity: 1.62 }));
  });

  it('toggles the trajectory trace off', async () => {
    const onToggleTrace = vi.fn();
    renderControls({ onToggleTrace });
    await userEvent.click(screen.getByRole('checkbox', { name: /trajectory trace/i }));
    expect(onToggleTrace).toHaveBeenCalledWith(false);
  });
});
