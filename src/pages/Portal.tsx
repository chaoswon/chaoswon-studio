import { useEffect, useState } from 'react';
import { fetchAlmanac, type AlmanacData } from '../api/almanac';
import { SITE_PROFILE } from '../site/profile';
import { shanghaiToday } from '../utils/date';

declare const __STOCK_ANALYSIS_URL__: string;
declare const __BEST_WISHES_URL__: string;

function resolveWorkHref(href: string): string {
  if (href === '/fancydays') return __FANCYDAYS_URL__;
  if (href === '/stock-analysis') return __STOCK_ANALYSIS_URL__;
  if (href === '/best-wishes') return __BEST_WISHES_URL__;
  return href;
}

export function Portal() {
  const [almanac, setAlmanac] = useState<AlmanacData | null>(null);

  useEffect(() => {
    let active = true;
    fetchAlmanac()
      .then((res) => {
        if (active) setAlmanac(res);
      })
      .catch(() => {
        if (active) setAlmanac(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const liveCount = SITE_PROFILE.works.filter((w) => w.status === 'live').length;
  const dateNote = almanac
    ? `${almanac.lunarYearText} · ${almanac.lunarDateText}${almanac.solarTerm ? ` · ${almanac.solarTerm}` : ''}`
    : shanghaiToday();

  return (
    <main className="fd-portal-wrap">
      <div>
        <header className="fd-portal-top">
          <span className="fd-portal-domain">{SITE_PROFILE.domain}</span>
          <span className="fd-portal-date">{dateNote}</span>
        </header>

        <section className="fd-portal-hero">
          <h1 className="fd-portal-name">{SITE_PROFILE.name}</h1>
          <p className="fd-portal-bio">{SITE_PROFILE.tagline}</p>
        </section>

        <section aria-label="作品目录">
          <div className="fd-works-head">
            <h2 className="fd-works-title">作品目录</h2>
            <span className="fd-works-count">已上线 {liveCount} 项</span>
          </div>

          {SITE_PROFILE.works.map((work) => {
            const isLive = work.status === 'live' && Boolean(work.href);
            const href = work.href ? resolveWorkHref(work.href) : undefined;
            return (
              <article
                key={work.slug}
                className={`fd-work-row${isLive ? ' fd-work-row-live' : ''}`}
                onClick={isLive && href ? () => { window.location.href = href; } : undefined}
              >
                <div className="fd-work-brand">
                  {work.icon ? (
                    <img className="fd-work-icon" src={work.icon} alt={`${work.title} 图标`} />
                  ) : (
                    <div className="fd-work-icon-placeholder" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="4" y="4" width="16" height="16" rx="4" />
                        <path d="M9 12h6" />
                      </svg>
                    </div>
                  )}
                  <div>
                    <h3 className={work.icon ? 'fd-work-title fd-cute' : 'fd-work-title-muted'}>{work.title}</h3>
                    <div className="fd-work-sub">{work.subtitle}</div>
                  </div>
                </div>

                <div>
                  <p className="fd-work-desc" style={isLive ? undefined : { color: 'var(--fd-muted)' }}>
                    {work.slogan ? `${work.slogan}。` : ''}
                    {work.summary}
                  </p>
                  {(isLive || work.tags.length > 0) && (
                    <div className="fd-work-tags">
                      {isLive && <span className="fd-pill fd-pill-season">已上线</span>}
                      {work.tags.map((tag) => (
                        <span key={tag} className="fd-pill fd-pill-muted">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div onClick={(e) => e.stopPropagation()}>
                  {isLive && href ? (
                    <a href={href} className="fd-btn-primary fd-work-cta">
                      {work.actionLabel || '打开作品'}
                    </a>
                  ) : (
                    <span className="fd-pill fd-pill-muted">筹备中</span>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </div>

      <footer className="fd-portal-footer">
        <div className="fd-portal-links">
          {SITE_PROFILE.links.map((item) => (
            <span key={item.label}>
              {item.label}：
              {item.href ? (
                <a className="fd-portal-link" href={item.href} target="_blank" rel="noreferrer">
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </span>
          ))}
        </div>
        <span>{SITE_PROFILE.domain}</span>
      </footer>
    </main>
  );
}
