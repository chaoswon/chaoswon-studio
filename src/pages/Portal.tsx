import { useEffect, useState } from 'react';
import { fetchAlmanac, type AlmanacData } from '../api/almanac';
import { SITE_PROFILE } from '../site/profile';
import { useTheme } from '../site/useTheme';
import { shanghaiToday } from '../utils/date';

declare const __STOCK_ANALYSIS_URL__: string;
declare const __BEST_WISHES_URL__: string;
declare const __CCFINGERPRINT_URL__: string;

function resolveWorkHref(href: string): string {
  if (href === '/fancydays') return __FANCYDAYS_URL__;
  if (href === '/stock-analysis') return __STOCK_ANALYSIS_URL__;
  if (href === '/best-wishes') return __BEST_WISHES_URL__;
  if (href === '/ccfingerprint') return __CCFINGERPRINT_URL__;
  return href;
}

type ViewMode = 'grid' | 'list';
type SectionId = 'home' | 'works' | 'about';

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'home', label: '首页' },
  { id: 'works', label: '作品' },
  { id: 'about', label: '关于我' },
];

const github = SITE_PROFILE.links.find((link) => link.label === 'GitHub');

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.23 0 4.63-2.81 5.65-5.49 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M5.5 4.5h6v6" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="6" height="6" rx="1.2" />
      <rect x="11" y="3" width="6" height="6" rx="1.2" />
      <rect x="3" y="11" width="6" height="6" rx="1.2" />
      <rect x="11" y="11" width="6" height="6" rx="1.2" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <path d="M4 5.5h12M4 10h12M4 14.5h12" />
    </svg>
  );
}

export function Portal() {
  const [almanac, setAlmanac] = useState<AlmanacData | null>(null);
  const { isDark, toggleTheme } = useTheme();
  const [view, setView] = useState<ViewMode>('grid');
  const [activeSection, setActiveSection] = useState<SectionId>('home');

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

  useEffect(() => {
    const works = document.getElementById('works');
    function updateActiveSection() {
      const atBottom = window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) setActiveSection('about');
      else if (works && works.getBoundingClientRect().top <= 100) setActiveSection('works');
      else setActiveSection('home');
    }

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [view]);

  const liveWorks = SITE_PROFILE.works.filter((work) => work.status === 'live');
  const upcomingWorks = SITE_PROFILE.works.filter((work) => work.status !== 'live');
  const liveCount = liveWorks.length;
  const dateNote = almanac
    ? `${almanac.lunarYearText} · ${almanac.lunarDateText}${almanac.solarTerm ? ` · ${almanac.solarTerm}` : ''}`
    : shanghaiToday();
  const landscape = isDark ? '/portal-static/valley-night' : '/portal-static/valley';

  return (
    <div className="fd-portal" id="home">
      <header className="fd-header">
        <div className="fd-container fd-nav">
          <a className="fd-brand" href="#home">
            <img className="fd-brand-cat" src="/portal-static/cat.png" alt="" width={36} height={36} />
            <span className="fd-brand-name">{SITE_PROFILE.name}</span>
          </a>

          <nav className="fd-nav-links" aria-label="主导航">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className={`fd-nav-link fd-nav-${item.id}`}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="fd-nav-tools">
            <span className="fd-nav-divider" aria-hidden="true" />
            <a
              className="fd-icon-button fd-nav-github"
              href={github?.href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub 主页"
              title="GitHub"
            >
              <GitHubIcon />
            </a>
            <button
              type="button"
              className="fd-icon-button"
              onClick={toggleTheme}
              aria-label={isDark ? '切换到日间模式' : '切换到夜间模式'}
              aria-pressed={isDark}
              title={isDark ? '切换到日间模式' : '切换到夜间模式'}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="fd-hero" aria-labelledby="intro-title">
          <picture>
            <source media="(max-width: 700px)" srcSet={landscape + '-mobile.webp'} />
            <img
              className="fd-hero-img"
              src={landscape + '.webp'}
              alt="山谷中，开发者和橘猫坐在草地上"
              fetchPriority="high"
            />
          </picture>
          <div className="fd-container fd-hero-copy">
            <p className="fd-hero-greet">
              <span>你好，我是</span>
              <img
                className="fd-hero-wave"
                src="/portal-static/wave.png"
                alt=""
                width={30}
                height={30}
                aria-hidden="true"
              />
            </p>
            <h1 id="intro-title" className="fd-hero-name">{SITE_PROFILE.name}</h1>
            <p className="fd-hero-tagline">{SITE_PROFILE.tagline}</p>
            <div className="fd-hero-actions">
              <a className="fd-btn fd-btn-primary" href="#works">
                查看作品
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 3v14m-6-6 6 6 6-6" />
                </svg>
              </a>
              <a className="fd-btn fd-btn-secondary" href="#about">
                <EnvelopeIcon />
                <span>联系我</span>
              </a>
            </div>
          </div>
        </section>

        <section className="fd-works" id="works" aria-labelledby="works-title">
          <div className="fd-container">
            <div className="fd-works-head">
              <div className="fd-works-heading">
                <img className="fd-works-folder" src="/portal-static/folder.png" alt="" width={32} height={32} />
                <h2 className="fd-works-title" id="works-title">我的作品</h2>
                <span className="fd-works-count">已上线 {liveCount} 项</span>
              </div>
              <div className="fd-view-toggle" role="group" aria-label="作品视图">
                <button
                  type="button"
                  className="fd-view-btn"
                  aria-label="网格视图"
                  aria-pressed={view === 'grid'}
                  title="网格视图"
                  onClick={() => setView('grid')}
                >
                  <GridIcon />
                </button>
                <button
                  type="button"
                  className="fd-view-btn"
                  aria-label="列表视图"
                  aria-pressed={view === 'list'}
                  title="列表视图"
                  onClick={() => setView('list')}
                >
                  <ListIcon />
                </button>
              </div>
            </div>

            <div className={`fd-works-collection fd-works-${view}`}>
              {liveWorks.map((work) => {
                const href = work.href ? resolveWorkHref(work.href) : undefined;
                return (
                  <article key={work.slug} className={`fd-work-card fd-work-row-live fd-work-card-${work.slug}`}>
                    <img
                      className="fd-work-cover"
                      src={`/portal-static/${work.slug}.webp`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="fd-work-inner">
                      <div className="fd-work-heading">
                        <img
                          className="fd-work-icon fd-work-list-only"
                          src={work.icon}
                          alt={`${work.title} 图标`}
                          width={48}
                          height={48}
                        />
                        <div className="fd-work-heading-text">
                          <p className="fd-work-sub">{work.subtitle}</p>
                          <h3 className="fd-work-title">{work.title}</h3>
                        </div>
                      </div>
                      <p className="fd-work-short">{work.shortDesc}</p>
                      <div className="fd-work-list-only fd-work-meta">
                        <span className="fd-pill fd-pill-season">已上线</span>
                        {work.slogan && <span className="fd-work-slogan">{work.slogan}</span>}
                      </div>
                      <p className="fd-work-summary fd-work-list-only">{work.summary}</p>
                      <div className="fd-work-tags fd-work-list-only">
                        {work.tags.map((tag) => (
                          <span key={tag} className="fd-pill fd-pill-muted">
                            {tag}
                          </span>
                        ))}
                      </div>
                      {href && (
                        <a className="fd-work-link" href={href} target="_blank" rel="noreferrer">
                          <span>{work.actionLabel || '打开作品'}</span>
                          <ArrowUpRightIcon />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {upcomingWorks.map((work) => (
              <article key={work.slug} className="fd-work-upcoming">
                <h3 className="fd-work-title-muted">{work.title}</h3>
                <span className="fd-work-upcoming-sub">{work.subtitle}</span>
                <span className="fd-pill fd-pill-muted">筹备中</span>
              </article>
            ))}
          </div>
        </section>

        <section className="fd-about" id="about" aria-labelledby="about-title">
          <div className="fd-container fd-about-grid">
            <div className="fd-about-head">
              <h2 className="fd-about-title" id="about-title">关于我</h2>
            </div>
            <div className="fd-about-body">
              <p className="fd-about-text">{SITE_PROFILE.about}</p>
              <div className="fd-about-links">
                {SITE_PROFILE.links.map((item) => {
                  if (!item.href) {
                    return (
                      <span key={item.label} className="fd-about-link fd-about-link-static">
                        <span className="fd-about-link-label">{item.label}</span>
                        <span className="fd-about-link-text">{item.text}</span>
                      </span>
                    );
                  }
                  const external = item.href.startsWith('http');
                  return (
                    <a
                      key={item.label}
                      className="fd-about-link"
                      href={item.href}
                      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {item.label === 'GitHub' ? <GitHubIcon /> : <EnvelopeIcon />}
                      <span className="fd-about-link-label">{item.label}</span>
                      <span className="fd-about-link-text">{item.text}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="fd-footer">
        <div className="fd-container fd-footer-inner">
          <div className="fd-footer-meta">
            <span className="fd-footer-domain">{SITE_PROFILE.domain}</span>
            <span className="fd-footer-sep" aria-hidden="true">·</span>
            <span className="fd-footer-date">{dateNote}</span>
          </div>
          <a className="fd-footer-top" href="#home">
            <span>回到顶部</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
