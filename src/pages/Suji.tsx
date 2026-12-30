import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTheme } from '../site/useTheme';

type TabId = 'plan' | 'sets' | 'body';

const SUJI_TITLE = '塑迹 · Suji 健身记录 · chaoswon.club';

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'plan', label: '训练计划' },
  { id: 'sets', label: '组次记录' },
  { id: 'body', label: '体态变化' },
];

const WEEK_PLAN = [
  { day: '周一', focus: '胸部 + 三头', detail: '杠铃卧推 · 上斜哑铃推举 · 绳索下压' },
  { day: '周二', focus: '背部 + 二头', detail: '引体向上 · 高位下拉 · 哑铃弯举' },
  { day: '周三', focus: '休息', detail: '散步与拉伸，让身体恢复', rest: true },
  { day: '周四', focus: '肩部 + 核心', detail: '哑铃推举 · 侧平举 · 平板支撑' },
  { day: '周五', focus: '腿部', detail: '深蹲 · 罗马尼亚硬拉 · 腿举' },
  { day: '周六', focus: '有氧 + 拉伸', detail: '慢跑 30 分钟 · 全身拉伸' },
  { day: '周日', focus: '休息', detail: '整理本周记录，准备下周计划', rest: true },
];

const SET_LOG = [
  { set: '第 1 组', weight: '60 kg', reps: '10 次' },
  { set: '第 2 组', weight: '60 kg', reps: '10 次' },
  { set: '第 3 组', weight: '62.5 kg', reps: '8 次' },
  { set: '第 4 组', weight: '62.5 kg', reps: '8 次' },
];

const BODY_LOG = [
  { date: '2026-11-02', weight: '72.4 kg', waist: '82 cm' },
  { date: '2026-11-16', weight: '71.6 kg', waist: '81 cm' },
  { date: '2026-11-30', weight: '71.0 kg', waist: '80 cm' },
  { date: '2026-12-14', weight: '70.4 kg', waist: '79 cm' },
];

export function Suji() {
  const [active, setActive] = useState<TabId>('plan');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = SUJI_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useTheme();

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <main className="fd-suji-wrap">
      <a className="fd-suji-back" href="/">
        <span aria-hidden="true">←</span> 返回作品目录
      </a>

      <header className="fd-suji-hero">
        <div className="fd-suji-hero-main">
          <div className="fd-suji-brand">
            <img className="fd-work-icon" src="/portal-static/suji.png" alt="" />
            <div>
              <h1 className="fd-suji-title">塑迹</h1>
              <p className="fd-suji-sub">Suji · 健身记录</p>
            </div>
          </div>
          <p className="fd-suji-lead">
            按周安排训练，记下每组重量和次数，再对照体重与腰围的变化。
          </p>
          <p className="fd-suji-scan">微信扫码或搜索「塑迹健身记录」</p>
        </div>
        <div className="fd-suji-code">
          <img
            src="/portal-static/suji-code.jpg"
            alt="塑迹健身记录微信小程序码"
            width={150}
            height={150}
          />
        </div>
      </header>

      <section className="fd-suji-demo" aria-labelledby="suji-demo-title">
        <h2 id="suji-demo-title" className="fd-suji-demo-title">示例数据</h2>
        <div className="fd-suji-card">
          <div className="fd-suji-tabs" role="tablist" aria-label="选择功能示例">
            {TABS.map((tab, index) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`suji-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls="suji-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`fd-suji-tab${selected ? ' fd-suji-tab-active' : ''}`}
                  onClick={() => setActive(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="suji-panel"
            aria-labelledby={`suji-tab-${active}`}
            className="fd-suji-panel"
            tabIndex={0}
          >
            {active === 'plan' && (
              <>
                <div className="fd-suji-panel-head">
                  <h2 className="fd-suji-panel-title">本周训练计划</h2>
                </div>
                <ul className="fd-suji-plan">
                  {WEEK_PLAN.map((item) => (
                    <li
                      key={item.day}
                      className={`fd-suji-plan-item${item.rest ? ' fd-suji-plan-rest' : ''}`}
                    >
                      <span className="fd-suji-day">{item.day}</span>
                      <span className="fd-suji-focus">{item.focus}</span>
                      <span className="fd-suji-detail">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {active === 'sets' && (
              <>
                <div className="fd-suji-panel-head">
                  <h2 className="fd-suji-panel-title">组次记录 · 杠铃卧推</h2>
                  <span className="fd-suji-panel-date">2026-12-14 周一</span>
                </div>
                <table className="fd-suji-table">
                  <thead>
                    <tr>
                      <th scope="col">组次</th>
                      <th scope="col">重量</th>
                      <th scope="col">次数</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SET_LOG.map((row) => (
                      <tr key={row.set}>
                        <th scope="row">{row.set}</th>
                        <td>{row.weight}</td>
                        <td>{row.reps}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

            {active === 'body' && (
              <>
                <div className="fd-suji-panel-head">
                  <h2 className="fd-suji-panel-title">体态变化</h2>
                </div>
                <div className="fd-suji-delta" aria-label="区间变化">
                  <span>区间变化</span>
                  <strong>体重 -2.0 kg</strong>
                  <strong>腰围 -3 cm</strong>
                </div>
                <table className="fd-suji-table">
                  <thead>
                    <tr>
                      <th scope="col">日期</th>
                      <th scope="col">体重</th>
                      <th scope="col">腰围</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BODY_LOG.map((row) => (
                      <tr key={row.date}>
                        <th scope="row">{row.date}</th>
                        <td>{row.weight}</td>
                        <td>{row.waist}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
