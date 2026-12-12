export type SiteView =
  | 'home'
  | 'about'
  | 'projects'
  | 'transparency'
  | 'privacy'
  | 'terms'
  | 'contact';

export const SITE_INFO = {
  brandName: 'شعلة المجهول',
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
  },
  adsenseClient: 'ca-pub-4876676631020168',
  adsTxtLine: 'google.com, pub-4876676631020168, DIRECT, f08c47fec0942fa0',
  lastUpdated: 'ديسمبر 2026',
} as const;

export const SITE_IMAGES = {
  heroFlame: '/src/assets/images/hero_flame_editorial_1797084922102.jpg',
  mihdaqCoast: '/src/assets/images/mihdaq_coastal_horizon_1797084921167.jpg',
} as const;

export const VIEW_META: Record<
  SiteView,
  {
    label: string;
    hash: string;
    shortDescription: string;
  }
> = {
  home: {
    label: 'الرئيسية',
    hash: 'home',
    shortDescription: 'الواجهة التعريفية لموقع شعلة المجهول ومجالاته المستقلة.',
  },
  about: {
    label: 'عن الموقع',
    hash: 'about',
    shortDescription: 'رؤية شعلة المجهول وطبيعة هذا الموقع الشخصي وحدوده الواضحة.',
  },
  projects: {
    label: 'المبادرات والمشاريع',
    hash: 'projects',
    shortDescription:
      'المبادرات الرقمية الشخصية والربط الواضح مع مشروع مِحداق (mihdaq.shulahx.com) المنفصل.',
  },
  transparency: {
    label: 'الشفافية وبيان الهوية',
    hash: 'transparency',
    shortDescription: 'إفصاح كامل عن صفة العمل الحر، عدم وجود سجل تجاري، واستقلالية المشاريع.',
  },
  privacy: {
    label: 'سياسة الخصوصية',
    hash: 'privacy',
    shortDescription: 'كيفية التعامل مع التصفح والمراسلات وملفات تعريف الارتباط وإعلانات Google.',
  },
  terms: {
    label: 'الشروط والأحكام',
    hash: 'terms',
    shortDescription: 'ضوابط استخدام الموقع الشخصي وحدود المسؤولية والملكية الفكرية.',
  },
  contact: {
    label: 'تواصل',
    hash: 'contact',
    shortDescription: 'قنوات التواصل المباشرة عبر البريد الإلكتروني والهاتف وواتساب من الدمام.',
  },
};

export const PRIMARY_NAV_VIEWS: SiteView[] = [
  'home',
  'about',
  'projects',
  'transparency',
  'privacy',
];

export const ALL_VIEWS: SiteView[] = [
  'home',
  'about',
  'projects',
  'transparency',
  'privacy',
  'terms',
  'contact',
];
