import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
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
    window.history.replaceState({}, '', '/');
    localStorage.clear();
    sessionStorage.clear();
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

  it('renders the live stock-analysis work card with its external studio URL and live count', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.includes('/api/almanac')) return jsonResponse(SAMPLE_ALMANAC);
      return jsonResponse({});
    });

    render(<App />);

    expect(screen.getByRole('heading', { name: '仙女座量化终端' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '打开终端' })).toHaveAttribute(
      'href',
      'https://stock.chaoswon.club',
    );
    expect(screen.getByText('已上线 5 项')).toBeInTheDocument();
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

  it('renders the live suji card between Andromeda and the next work and counts it as live', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.includes('/api/almanac')) return jsonResponse(SAMPLE_ALMANAC);
      return jsonResponse({});
    });

    render(<App />);

    const sujiHeading = screen.getByRole('heading', { name: '塑迹' });
    const card = sujiHeading.closest('article');
    expect(card).not.toBeNull();
    expect(card).toHaveClass('fd-work-row-live');
    expect(within(card!).getByText('Suji · 健身记录')).toBeInTheDocument();
    expect(
      within(card!).getByText('把一周的训练排进日历，记下每组动作的重量和次数，回看体重与腰围的变化。'),
    ).toBeInTheDocument();
    expect(within(card!).getByText('已上线')).toBeInTheDocument();
    expect(within(card!).queryByText('小程序预览')).not.toBeInTheDocument();
    expect(within(card!).getByText('微信小程序')).toBeInTheDocument();
    expect(within(card!).getByText('训练计划')).toBeInTheDocument();
    expect(within(card!).getByText('体态记录')).toBeInTheDocument();
    expect(within(card!).getByRole('img', { name: '塑迹 图标' })).toHaveAttribute(
      'src',
      '/portal-static/suji.png',
    );
    expect(within(card!).getByRole('link', { name: '查看塑迹' })).toHaveAttribute('href', '/suji');

    const workHeadings = screen.getAllByRole('heading', { level: 3 }).map((node) => node.textContent);
    expect(workHeadings).toEqual(['FancyDays', '仙女座量化终端', '塑迹', 'Starlit Gift', 'CCFingerprint', '下一个作品']);
    expect(screen.getByText('筹备中')).toBeInTheDocument();
    expect(screen.getByText('已上线 5 项')).toBeInTheDocument();
  });

  it('renders the live Starlit Gift card after suji with its external gift URL, tags and live count', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.includes('/api/almanac')) return jsonResponse(SAMPLE_ALMANAC);
      return jsonResponse({});
    });

    render(<App />);

    const giftHeading = screen.getByRole('heading', { name: 'Starlit Gift' });
    const card = giftHeading.closest('article');
    expect(card).not.toBeNull();
    expect(card).toHaveClass('fd-work-row-live');
    expect(within(card!).getByText('星光圣诞礼物')).toBeInTheDocument();
    expect(within(card!).getByText('已上线')).toBeInTheDocument();
    expect(within(card!).getByText('数字礼物')).toBeInTheDocument();
    expect(within(card!).getByText('照片贺卡')).toBeInTheDocument();
    expect(within(card!).getByText('手势互动')).toBeInTheDocument();
    expect(within(card!).getByRole('img', { name: 'Starlit Gift 图标' })).toHaveAttribute(
      'src',
      '/portal-static/best-wishes.svg',
    );
    expect(giftHeading).toHaveClass('fd-work-title');
    expect(giftHeading).not.toHaveClass('fd-work-title-muted');
    expect(within(card!).getByRole('link', { name: '打开礼物' })).toHaveAttribute(
      'href',
      'https://best-wishes.chaoswon.club',
    );
    expect(screen.getByText('已上线 5 项')).toBeInTheDocument();
  });

  it('renders the live CCFingerprint card after Starlit Gift with its external panel URL, tags and live count', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (url.includes('/api/almanac')) return jsonResponse(SAMPLE_ALMANAC);
      return jsonResponse({});
    });

    render(<App />);

    const giftHeading = screen.getByRole('heading', { name: 'Starlit Gift' });
    const fpHeading = screen.getByRole('heading', { name: 'CCFingerprint' });
    const card = fpHeading.closest('article');
    expect(card).not.toBeNull();
    expect(card).toHaveClass('fd-work-row-live');
    expect(
      giftHeading.compareDocumentPosition(fpHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(within(card!).getByText('AI 模型指纹检测')).toBeInTheDocument();
    expect(within(card!).getByText('已上线')).toBeInTheDocument();
    expect(within(card!).getByText('模型指纹')).toBeInTheDocument();
    expect(within(card!).getByText('降级监控')).toBeInTheDocument();
    expect(within(card!).getByText('Web 工作台')).toBeInTheDocument();
    expect(within(card!).getByRole('img', { name: 'CCFingerprint 图标' })).toHaveAttribute(
      'src',
      '/portal-static/ccfingerprint.svg',
    );
    expect(within(card!).getByRole('link', { name: '打开面板' })).toHaveAttribute(
      'href',
      'https://llm.chaoswon.club',
    );
    expect(screen.getByText('已上线 5 项')).toBeInTheDocument();
  });

  it.each(['/suji', '/suji/'])(
    'renders the suji official mini-program code directly at %s with title, back link and no requests or storage writes',
    (path) => {
      window.history.replaceState({}, '', path);
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() => jsonResponse({}));
      const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

      render(<App />);

      expect(screen.getByRole('heading', { level: 1, name: '塑迹' })).toBeInTheDocument();
      expect(screen.queryByText('微信小程序 · 示例数据')).not.toBeInTheDocument();
      expect(screen.getByText('Suji · 健身记录')).toBeInTheDocument();
      expect(
        screen.getByText('按周安排训练，记下每组重量和次数，再对照体重与腰围的变化。'),
      ).toBeInTheDocument();
      expect(screen.getByText('微信扫码或搜索「塑迹健身记录」')).toBeInTheDocument();
      const codeImage = screen.getByRole('img', { name: '塑迹健身记录微信小程序码' });
      expect(codeImage).toHaveAttribute('src', '/portal-static/suji-code.jpg');
      expect(codeImage).toHaveAttribute('width', '150');
      expect(codeImage).toHaveAttribute('height', '150');
      expect(screen.getByRole('region', { name: '示例数据' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2, name: '示例数据' })).toBeInTheDocument();
      expect(screen.queryByText(/v?\d+\.\d+\.\d+/)).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: '返回作品目录' })).toHaveAttribute('href', '/');
      expect(document.title).toContain('塑迹');
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(setItemSpy).not.toHaveBeenCalled();
      expect(localStorage.length).toBe(0);
    },
  );

  it('switches between the three suji examples by click and keyboard without fetching or writing storage', () => {
    window.history.replaceState({}, '', '/suji');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() => jsonResponse({}));
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

    render(<App />);

    const demoRegion = screen.getByRole('region', { name: '示例数据' });
    const planTab = within(demoRegion).getByRole('tab', { name: '训练计划' });
    const setsTab = within(demoRegion).getByRole('tab', { name: '组次记录' });
    const bodyTab = within(demoRegion).getByRole('tab', { name: '体态变化' });

    for (const tab of [planTab, setsTab, bodyTab]) {
      expect(tab).toHaveAttribute('aria-controls', 'suji-panel');
    }
    expect(document.getElementById('suji-panel')).toBeInTheDocument();

    expect(planTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: '本周训练计划' })).toBeInTheDocument();
    expect(screen.getByText('胸部 + 三头')).toBeInTheDocument();

    fireEvent.click(setsTab);
    expect(setsTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: '组次记录 · 杠铃卧推' })).toBeInTheDocument();
    expect(screen.getByText('2026-12-14 周一')).toBeInTheDocument();
    expect(screen.getAllByText('62.5 kg')).toHaveLength(2);
    expect(screen.getByRole('columnheader', { name: '次数' })).toBeInTheDocument();

    fireEvent.click(bodyTab);
    expect(bodyTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: '体态变化' })).toBeInTheDocument();
    expect(screen.getByText('2026-12-14')).toBeInTheDocument();
    expect(screen.getByText('79 cm')).toBeInTheDocument();
    expect(screen.getByText('体重 -2.0 kg')).toBeInTheDocument();

    bodyTab.focus();
    fireEvent.keyDown(bodyTab, { key: 'Home' });
    expect(planTab).toHaveAttribute('aria-selected', 'true');
    expect(planTab).toHaveFocus();
    expect(screen.getByRole('heading', { name: '本周训练计划' })).toBeInTheDocument();

    fireEvent.keyDown(planTab, { key: 'ArrowRight' });
    expect(setsTab).toHaveAttribute('aria-selected', 'true');
    expect(setsTab).toHaveFocus();

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(setItemSpy).not.toHaveBeenCalled();
    expect(localStorage.length).toBe(0);
  });
});
