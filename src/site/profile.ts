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
      slug: 'stock-analysis',
      title: '仙女座量化终端',
      subtitle: 'Andromeda',
      slogan: '看大盘 · 析自选 · 做复盘',
      summary: '股票分析 Web 工作台，提供大盘观察面板、自选股分析、历史报告、AI 回测与策略问答。',
      status: 'live',
      tags: ['股票分析', 'Web 工作台'],
      href: '/stock-analysis',
      icon: '/portal-static/stock-analysis.svg',
      actionLabel: '打开终端',
    },
    {
      slug: 'suji',
      title: '塑迹',
      subtitle: 'Suji · 健身记录',
      summary: '把一周的训练排进日历，记下每组动作的重量和次数，回看体重与腰围的变化。',
      status: 'live',
      tags: ['微信小程序', '训练计划', '体态记录'],
      href: '/suji',
      icon: '/portal-static/suji.png',
      actionLabel: '查看塑迹',
    },
    {
      slug: 'best-wishes',
      title: 'Starlit Gift',
      subtitle: '星光圣诞礼物',
      summary: '一份数字圣诞礼物单页，在星光粒子树下用摄像头手势拆封礼物、翻阅照片贺卡、收下祝福。',
      status: 'live',
      tags: ['数字礼物', '照片贺卡', '手势互动'],
      href: '/best-wishes',
      icon: '/portal-static/best-wishes.svg',
      actionLabel: '打开礼物',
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
