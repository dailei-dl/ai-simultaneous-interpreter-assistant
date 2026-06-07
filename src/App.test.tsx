// @vitest-environment jsdom

import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the interpreter workspace title', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'AI 同声传译助手' })).toBeInTheDocument();
  });

  it('streams translated subtitles and shows automatic corrections', async () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '开始传译' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(6200);
    });

    expect(screen.getByText('大家早上好，今天我们讨论实时 AI 系统。')).toBeInTheDocument();
    expect(screen.getAllByText('最重要的挑战是让缓存保持在本地。').length).toBeGreaterThan(0);
    expect(screen.getByText('术语修正：cash 被上下文纠正为 cache')).toBeInTheDocument();
    expect(screen.getByText('修正 1')).toBeInTheDocument();
  });

  it('can pause and reset an active demo session', async () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '开始传译' }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    fireEvent.click(screen.getByRole('button', { name: '暂停' }));

    expect(screen.getByText('已暂停')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '重置' }));

    expect(screen.getByText('等待开始')).toBeInTheDocument();
    expect(screen.queryByText('大家早上好，今天我们讨论实时 AI 系统。')).not.toBeInTheDocument();
  });

  it('auto-starts the demo when autoplay is requested', async () => {
    vi.useFakeTimers();
    window.history.pushState({}, '', '/?autoplay=1');
    render(<App />);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    expect(screen.getByText('大家早上好，今天我们讨论实时 AI 系统。')).toBeInTheDocument();
  });
});
