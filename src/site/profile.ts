export interface WorkItem {
  slug: string;
  title: string;
  subtitle: string;
  slogan?: string;
  summary: string;
  status: 'live' | 'building';
  tags: string[];
  href?: string;
  icon?: string;
  actionLabel?: string;
}

export interface ContactLink {
  label: string;
  text: string;
  href?: string;
}

export interface SiteProfile {
  domain: string;
  name: string;
  tagline: string;
  avatar: string | null;
  works: WorkItem[];
  links: ContactLink[];
}

export const SITE_PROFILE: SiteProfile = {
  domain: 'chaoswon.club',
  name: 'chaoswon',
  tagline: '独立开发者，做让日子更好过的小工具。',
  avatar: null,
  works: [
    {
      slug: 'fancydays',
      title: 'FancyDays',
      subtitle: '暖纸书桌',
      slogan: '记日子 · 写日记 · 顺节令',
      summary: '把家人的农历生日、周期账单与长篇日记铺在电脑大屏书桌上，免登录即可浏览桌面，与微信小程序实时同步。',
      status: 'live',
      tags: ['微信小程序', 'Web 系统桌面', 'ICS 日历订阅'],
      href: '/fancydays',
      icon: '/portal-static/favicon.png',
      actionLabel: '打开桌面',
    },
    {
      slug: 'next-tool',
      title: '下一个作品',
      subtitle: '独立工具',
      summary: '筹备中，仍在打磨第一个可用版本。',
      status: 'building',
      tags: [],
    },
  ],
  links: [
    {
      label: 'GitHub',
      text: 'github.com/chaoswon',
      href: 'https://github.com/chaoswon',
    },
    {
      label: '联系邮箱',
      text: 'chaos.w1618@gmail.com',
    },
  ],
};
