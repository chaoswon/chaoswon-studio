export interface WorkItem {
  slug: string;
  title: string;
  subtitle: string;
  slogan?: string;
  shortDesc: string;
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
  about: string;
  avatar: string | null;
  works: WorkItem[];
  links: ContactLink[];
}

export const SITE_PROFILE: SiteProfile = {
  domain: 'chaoswon.club',
  name: 'chaoswon',
  tagline: '独立开发者，做让日子更好过的小工具。',
  about:
    '我喜欢把生活里的小麻烦做成工具。用 FancyDays 记住家人的农历生日，用塑迹记下上次卧推的重量。你用这些作品时遇到了什么问题，或者有想做的小工具，都欢迎写信告诉我。',
  avatar: null,
  works: [
    {
      slug: 'fancydays',
      title: 'FancyDays',
      subtitle: '暖纸书桌',
      slogan: '记日子 · 写日记 · 顺节令',
      shortDesc: '纪念日、日历与日记',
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
      shortDesc: '股票分析与策略回测',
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
      shortDesc: '训练计划与体态记录',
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
      shortDesc: '星光树下的数字礼物',
      summary: '一份数字圣诞礼物单页，在星光粒子树下用摄像头手势拆封礼物、翻阅照片贺卡、收下祝福。',
      status: 'live',
      tags: ['数字礼物', '照片贺卡', '手势互动'],
      href: '/best-wishes',
      icon: '/portal-static/best-wishes.svg',
      actionLabel: '打开礼物',
    },
    {
      slug: 'ccfingerprint',
      title: 'CCFingerprint',
      subtitle: 'AI 模型指纹检测',
      slogan: '辨真伪 · 盯降级 · 看走势',
      shortDesc: 'AI 模型身份识别与降级巡检',
      summary: 'AI 模型指纹识别与降级巡检工作台，用数字指纹探针与接口信号检测中转站换模型与降级，提供实时总览、自适应巡检、历史走势与群机器人告警。',
      status: 'live',
      tags: ['模型指纹', '降级监控', 'Web 工作台'],
      href: '/ccfingerprint',
      icon: '/portal-static/ccfingerprint.svg',
      actionLabel: '打开面板',
    },
    {
      slug: 'next-tool',
      title: '下一个作品',
      subtitle: '独立工具',
      shortDesc: '筹备中的下一件作品',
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
      href: 'mailto:chaos.w1618@gmail.com',
    },
  ],
};
