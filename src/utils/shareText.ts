import { SITE_INFO } from '../siteConfig';

export type ShareSection = 'lessons' | 'story' | 'projects';

export interface ShareItemPayload {
  section: ShareSection;
  title: string;
  excerpt: string;
  url: string;
  category?: string;
  fileSlug?: string;
}

interface SectionShareMeta {
  label: string;
  hook: string;
  cta: string;
  hashtags: string[];
}

export const SECTION_SHARE_META: Record<ShareSection, SectionShareMeta> = {
  lessons: {
    label: 'الدروس والمقالات',
    hook: 'درس عملي من «شعلة المجهول»:',
    cta: 'اقرأ المقال كاملاً:',
    hashtags: [
      '#شعلة_المجهول',
      '#المثابرة_تساوي_النجاح',
      '#الدروس_والمقالات',
      '#تطوير_الذات',
    ],
  },
  story: {
    label: 'مسيرتي',
    hook: 'محطة من «مسيرتي» في شعلة المجهول:',
    cta: 'اقرأ المحطة كاملة:',
    hashtags: [
      '#شعلة_المجهول',
      '#المثابرة_تساوي_النجاح',
      '#مسيرتي',
      '#رحلة_التعلم',
    ],
  },
  projects: {
    label: 'المشاريع',
    hook: 'من مشاريع «شعلة المجهول»:',
    cta: 'تفاصيل المشروع:',
    hashtags: [
      '#شعلة_المجهول',
      '#المثابرة_تساوي_النجاح',
      '#مشاريع_رقمية',
      '#العمل_الحر',
    ],
  },
};

function truncateText(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength - 1).trimEnd()}…`;
}

export function buildXShareText(payload: ShareItemPayload): string {
  const meta = SECTION_SHARE_META[payload.section];
  const tags = meta.hashtags.slice(0, 3).join(' ');
  const body = `${meta.hook}\n${truncateText(payload.title, 120)}\n\n${tags}`;
  return `${body}\n${payload.url}`;
}

export function buildXIntentUrl(payload: ShareItemPayload): string {
  const meta = SECTION_SHARE_META[payload.section];
  const tags = meta.hashtags.slice(0, 3).join(' ');
  const text = `${meta.hook}\n${truncateText(payload.title, 120)}\n\n${tags}`;
  const params = new URLSearchParams({
    text,
    url: payload.url,
  });
  return `https://x.com/intent/post?${params.toString()}`;
}

export function buildInstagramCaption(payload: ShareItemPayload): string {
  const meta = SECTION_SHARE_META[payload.section];
  const cleanExcerpt = truncateText(payload.excerpt, 220);
  const lines = [
    `${meta.hook}`,
    `«${payload.title}»`,
    '',
    ...(cleanExcerpt ? [cleanExcerpt, ''] : []),
    `${meta.cta}`,
    payload.url,
    '',
    `${SITE_INFO.brandName} — ${SITE_INFO.motto}`,
    meta.hashtags.join(' '),
  ];
  return lines.join('\n');
}
