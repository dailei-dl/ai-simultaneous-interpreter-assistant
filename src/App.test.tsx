// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the interpreter workspace title', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'AI 同声传译助手' })).toBeInTheDocument();
  });
});
