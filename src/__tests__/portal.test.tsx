import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

function jsonResponse(data: unknown, status = 200) {
  return Promise.resolve(
    new Response(
      JSON.stringify(
        status < 400
          ? { code: 0, message: 'ok', data }
          : { code: 'ERR', message: 'fail' },
      ),
      {
        status,
        headers: { 'content-type': 'application/json' },
      },
    ),
  );
}

const SAMPLE_ALMANAC = {
  date: '2026-12-29',
  lunarDateText: '冬月廿一',
  lunarYearText: '丙午马年',
  solarTerm: '冬至',
  yi: ['订盟', '纳采', '祈福', '出行'],
  ji: ['破土', '安葬'],
  ganZhi: { year: '丙午', month: '庚子', day: '丁丑' },
  source: 'lunar-javascript',
};

describe('Personal Portal (WF-20261229-site-desktop)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('AC-1: renders Personal Portal on / with FancyDays card linking to /fancydays and no login form', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.includes('/api/almanac')) return jsonResponse(SAMPLE_ALMANAC);
      return jsonResponse({});
    });

    render(<App />);

    expect(await screen.findByRole('heading', { name: 'chaoswon' })).toBeInTheDocument();
    expect(screen.getAllByText('chaoswon.club').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { name: 'FancyDays' })).toBeInTheDocument();
    const openLink = screen.getByRole('link', { name: '打开桌面' });
    expect(openLink).toHaveAttribute('href', '/fancydays');
    expect(screen.getByText('下一个作品')).toBeInTheDocument();
    expect(screen.queryByLabelText('登录密码')).not.toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(await screen.findAllByText(/丙午马年 · 冬月廿一 · 冬至/)).not.toHaveLength(0);

    const calls = fetchSpy.mock.calls;
    expect(calls.some(([u]) => String(u).includes('/api/auth'))).toBe(false);
    const almanacCall = calls.find(([u]) => String(u).includes('/api/almanac'));
    expect(almanacCall?.[1]).toMatchObject({ credentials: 'omit' });
  });

  it('falls back to local Shanghai solar date when /api/almanac fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.includes('/api/almanac')) return jsonResponse(null, 500);
      return jsonResponse({});
    });

    render(<App />);

    expect(await screen.findByText(/^\d{4}-\d{2}-\d{2}$/)).toBeInTheDocument();
  });
});
