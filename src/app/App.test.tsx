import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders the heading and the simulation canvas', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /simuni/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/projectile simulation/i)).toBeInTheDocument();
  });
});
