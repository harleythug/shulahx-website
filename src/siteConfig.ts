export type RouteView =
  | 'home'
  | 'story'
  | 'story-detail'
  | 'lessons'
  | 'lesson-detail'
  | 'projects'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'transparency'
  | 'contact';

export interface ParsedRoute {
  view: RouteView;
  stationNumber?: number;
  lessonSlug?: string;
}

export const SITE_INFO = {
  brandName: 'شعلة المجهول',
  motto: 'المثابرة = النجاح',
  domain: 'shulahx.com',
  url: 'https://shulahx.com/',
  email: 'mohamedaq@gmail.com',
  phoneDisplay: '+966 59 655 6688',
  phoneTel: '+966596556688',
  whatsappUrl: 'https://wa.me/966596556688',
  location: 'الدمام، المملكة العربية السعودية',
  workStatus: 'عمل حر مستقل بموجب وثيقة عمل حر — بدون سجل تجاري',
  separateProject: {
    name: 'مِحداق',
    url: 'https://mihdaq.shulahx.com',
    domain: 'mihdaq.shulahx.com',
    mobileAppsNotice:
      'تطبيقات الجوال: قريباً على متجر Google Play ومتجر Apple App Store',
  },
  adsenseClient: 'ca-pub-4876676631020168',
  lastUpdated: 'ديسمبر 2026',
} as const;

export const SITE_IMAGES = {
  logoPrimary: '/shulahx_logo.png',
  logoFallback: '/assets/aistudio/_____________c8362fb4.jpeg',
  heroFlame: '/src/assets/images/hero_flame_editorial_1797084922102.jpg',
  mihdaqCoast: '/mihdaq_project.jpg',
} as const;

export interface NavItem {
  label: string;
  path: string;
  matchViews: RouteView[];
}

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', path: '/', matchViews: ['home'] },
  { label: 'قصتي', path: '/story', matchViews: ['story', 'story-detail'] },
  {
    label: 'الدروس والمقالات',
    path: '/lessons',
    matchViews: ['lessons', 'lesson-detail'],
  },
  { label: 'المشاريع', path: '/projects', matchViews: ['projects'] },
  { label: 'من نحن', path: '/about', matchViews: ['about'] },
];

export const FOOTER_LEGAL_LINKS: Array<{ label: string; path: string }> = [
  { label: 'من نحن', path: '/about' },
  { label: 'سياسة الخصوصية', path: '/privacy' },
  { label: 'اتصل بنا', path: '/contact' },
  { label: 'الشروط والأحكام', path: '/terms' },
  { label: 'الشفافية وبيان الهوية', path: '/transparency' },
];

export function parsePathname(pathname: string, hash: string): ParsedRoute {
  // Support legacy hash URLs smoothly if visited directly
  let target = pathname;
  if ((!target || target === '/') && hash && hash.length > 1) {
    const cleanHash = hash.replace(/^#\/?/, '');
    if (cleanHash && cleanHash !== 'home') {
      target = `/${cleanHash}`;
    }
  }

  const normalized = target.replace(/\/+$/, '') || '/';

  if (normalized === '/' || normalized === '/home') {
    return { view: 'home' };
  }

  if (normalized === '/story') {
    return { view: 'story' };
  }

  const storyMatch = normalized.match(/^\/story\/([1-9])$/);
  if (storyMatch) {
    return { view: 'story-detail', stationNumber: Number(storyMatch[1]) };
  }

  if (normalized === '/lessons') {
    return { view: 'lessons' };
  }

  const lessonMatch = normalized.match(/^\/lessons\/([a-z0-9-]+)$/);
  if (lessonMatch) {
    return { view: 'lesson-detail', lessonSlug: lessonMatch[1] };
  }

  if (normalized === '/projects') {
    return { view: 'projects' };
  }

  if (normalized === '/about') {
    return { view: 'about' };
  }

  if (normalized === '/privacy') {
    return { view: 'privacy' };
  }

  if (normalized === '/terms') {
    return { view: 'terms' };
  }

  if (normalized === '/transparency') {
    return { view: 'transparency' };
  }

  if (normalized === '/contact') {
    return { view: 'contact' };
  }

  return { view: 'home' };
}
