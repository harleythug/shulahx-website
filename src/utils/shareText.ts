import { SITE_INFO } from '../siteConfig';

export type ShareSection = 'lessons' | 'story' | 'projects';

export type ShareCardTopicKey =
  | 'solidarity'
  | 'fairness'
  | 'leadership'
  | 'learning'
  | 'tech'
  | 'sea'
  | 'journey';

export interface ShareItemPayload {
  section: ShareSection;
  title: string;
  excerpt: string;
  bodyText?: string;
  cardTopicOverride?: ShareCardTopicKey;
  url: string;
  category?: string;
  tags?: string[];
  imageUrl?: string;
  fileSlug?: string;
}

interface SectionShareMeta {
  label: string;
  hook: string;
  cta: string;
  fallbackHashtags: string[];
}

export const BRAND_HASHTAG = '#شعلة_المجهول';

export const SECTION_SHARE_META: Record<ShareSection, SectionShareMeta> = {
  lessons: {
    label: 'الدروس والمقالات',
    hook: 'درس عملي من «شعلة المجهول»:',
    cta: 'اقرأ المقال كاملاً:',
    fallbackHashtags: [
      '#المثابرة_تساوي_النجاح',
      '#الدروس_والمقالات',
      '#تطوير_الذات',
      '#تجارب_عملية',
    ],
  },
  story: {
    label: 'مسيرتي',
    hook: 'محطة من «مسيرتي» في شعلة المجهول:',
    cta: 'اقرأ المحطة كاملة:',
    fallbackHashtags: [
      '#المثابرة_تساوي_النجاح',
      '#مسيرتي',
      '#رحلة_التعلم',
      '#العمل_الحر',
    ],
  },
  projects: {
    label: 'المشاريع',
    hook: 'من مشاريع «شعلة المجهول»:',
    cta: 'تفاصيل المشروع:',
    fallbackHashtags: [
      '#المثابرة_تساوي_النجاح',
      '#مشاريع_رقمية',
      '#العمل_الحر',
      '#التقنية',
    ],
  },
};

const LOCAL_TOPIC_RULES: Array<{ keywords: string[]; hashtags: string[] }> = [
  {
    keywords: ['قياد', 'أزم', 'تشابمان', 'فريق', 'الولاء'],
    hashtags: ['#دروس_قيادية', '#القيادة', '#إدارة_الأزمات'],
  },
  {
    keywords: ['فضول', 'غيتس', 'مايكروسوفت', 'سؤال', 'المعرفي'],
    hashtags: ['#الفضول_المعرفي', '#قصص_نجاح', '#التعلم_المستمر'],
  },
  {
    keywords: ['بحر', 'صيد', 'مِحداق', 'محداق', 'الساحل', 'الخليج', 'السلامة'],
    hashtags: ['#الصيد_البحري', '#السلامة_البحرية', '#البحر'],
  },
  {
    keywords: ['تطبيق', 'برمج', 'مشروع', 'نموذج', 'بوابة', 'الدفع', 'متاجر'],
    hashtags: ['#بناء_المشاريع', '#تطوير_التطبيقات', '#ريادة_الأعمال'],
  },
  {
    keywords: ['عمل حر', 'وثيقة', 'استقلالية', 'السعودية'],
    hashtags: ['#العمل_الحر', '#السعودية', '#المستقلين'],
  },
  {
    keywords: ['تخطيط', 'تنظيم', 'أولويات', 'انضباط', 'أفكار'],
    hashtags: ['#التخطيط', '#تنظيم_الأفكار', '#الإنتاجية'],
  },
  {
    keywords: ['مثابرة', 'تأمل', 'صبر', 'نجاح', 'استمرار'],
    hashtags: ['#المثابرة_تساوي_النجاح', '#تطوير_الذات'],
  },
  {
    keywords: ['شفافية', 'هوية', 'ويب', 'توثيق'],
    hashtags: ['#الهوية_الرقمية', '#صناعة_المحتوى'],
  },
  {
    keywords: ['نماء', 'سبا', 'أسرة', 'عناية', 'مبادرة'],
    hashtags: ['#مشاريع_رقمية', '#التحول_الرقمي', '#الابتكار'],
  },
];

function truncateText(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength - 1).trimEnd()}…`;
}

function normalizeArabicHashtag(raw: string): string | null {
  const cleaned = raw
    .replace(/^#+/, '')
    .replace(/[^\u0600-\u06FFa-zA-Z0-9\s_]+/g, ' ')
    .trim()
    .replace(/\s+/g, '_');
  if (!cleaned || cleaned.length < 2 || cleaned.length > 28) {
    return null;
  }
  return `#${cleaned}`;
}

/**
 * Derives "#شعلة_المجهول" plus 2–4 topic-relevant Arabic hashtags purely locally
 * from the item's category, tags, title, and section fallback list (zero API calls).
 */
export function buildTopicHashtags(payload: ShareItemPayload): string[] {
  const meta = SECTION_SHARE_META[payload.section];
  const topicSet = new Set<string>();

  const addTopic = (tag: string | null) => {
    if (!tag || tag === BRAND_HASHTAG) return;
    if (topicSet.size < 4) {
      topicSet.add(tag);
    }
  };

  // 1. Explicit item tags (if provided)
  if (payload.tags?.length) {
    for (const rawTag of payload.tags) {
      addTopic(normalizeArabicHashtag(rawTag));
    }
  }

  // 2. Category segments (e.g., "مقال عملي · البحر والسلامة", "دروس قيادية")
  if (payload.category) {
    const segments = payload.category
      .split(/[·•—–|/،,-]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const seg of segments) {
      // Skip overly generic station ordinals like "المحطة العاشرة"
      if (/^المحطة\s+/.test(seg) || seg === 'مقال عملي' || seg === 'دروس ميدانية') {
        continue;
      }
      addTopic(normalizeArabicHashtag(seg));
    }
  }

  // 3. Local keyword matching against category + title + excerpt
  const haystack = [
    payload.category ?? '',
    ...(payload.tags ?? []),
    payload.title,
    payload.excerpt,
  ]
    .join(' ')
    .toLowerCase();

  for (const rule of LOCAL_TOPIC_RULES) {
    if (topicSet.size >= 4) break;
    if (rule.keywords.some((kw) => haystack.includes(kw.toLowerCase()))) {
      for (const tag of rule.hashtags) {
        addTopic(tag);
        if (topicSet.size >= 4) break;
      }
    }
  }

  // 4. Static fallback list to ensure at least 2 (up to 4) relevant topic hashtags
  for (const fallback of meta.fallbackHashtags) {
    if (topicSet.size >= 3) break;
    addTopic(fallback);
  }

  return [BRAND_HASHTAG, ...Array.from(topicSet).slice(0, 4)];
}

export function buildXShareText(payload: ShareItemPayload): string {
  const meta = SECTION_SHARE_META[payload.section];
  const hashtags = buildTopicHashtags(payload).slice(0, 4).join(' ');
  const conciseExcerpt = truncateText(payload.excerpt, 85);
  const parts = [
    `${meta.hook} ${truncateText(payload.title, 95)}`,
    ...(conciseExcerpt ? [conciseExcerpt] : []),
    hashtags,
    payload.url,
  ];
  return parts.join('\n\n');
}

export function buildXIntentUrl(payload: ShareItemPayload): string {
  const meta = SECTION_SHARE_META[payload.section];
  const hashtags = buildTopicHashtags(payload).slice(0, 4).join(' ');
  const conciseExcerpt = truncateText(payload.excerpt, 80);
  const textParts = [
    `${meta.hook} ${truncateText(payload.title, 95)}`,
    ...(conciseExcerpt ? [conciseExcerpt] : []),
    hashtags,
  ];
  const params = new URLSearchParams({
    text: textParts.join('\n\n'),
    url: payload.url,
  });
  return `https://x.com/intent/post?${params.toString()}`;
}

export function buildFacebookShareCaption(payload: ShareItemPayload): string {
  const meta = SECTION_SHARE_META[payload.section];
  const hashtags = buildTopicHashtags(payload).join(' ');
  const cleanExcerpt = truncateText(payload.excerpt, 200);
  const lines = [
    `${meta.hook}`,
    `«${payload.title}»`,
    '',
    ...(cleanExcerpt ? [cleanExcerpt, ''] : []),
    `${meta.cta} ${payload.url}`,
    '',
    hashtags,
  ];
  return lines.join('\n');
}

export function buildFacebookSharerUrl(payload: ShareItemPayload): string {
  const params = new URLSearchParams({
    u: payload.url,
  });
  return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
}

export function buildLinkedInShareCaption(payload: ShareItemPayload): string {
  return buildFacebookShareCaption(payload);
}

export function buildLinkedInSharerUrl(payload: ShareItemPayload): string {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    payload.url
  )}`;
}

/**
 * Clean WhatsApp share text: strictly excerpt + URL with zero hashtags.
 */
export function buildWhatsAppShareText(payload: ShareItemPayload): string {
  const cleanExcerpt = truncateText(payload.excerpt, 240);
  const lead = cleanExcerpt || truncateText(payload.title, 120);
  return `${lead}\n\n${payload.url}`;
}

export function buildWhatsAppUrl(payload: ShareItemPayload): string {
  return `https://wa.me/?text=${encodeURIComponent(
    buildWhatsAppShareText(payload)
  )}`;
}

export function buildInstagramCaption(payload: ShareItemPayload): string {
  const meta = SECTION_SHARE_META[payload.section];
  const hashtags = buildTopicHashtags(payload).join(' ');
  const cleanExcerpt = truncateText(payload.excerpt, 210);
  const lines = [
    `${meta.hook}`,
    `«${payload.title}»`,
    '',
    ...(cleanExcerpt ? [cleanExcerpt, ''] : []),
    `${meta.cta}`,
    payload.url,
    '',
    `${SITE_INFO.brandName} — ${SITE_INFO.motto}`,
    hashtags,
  ];
  return lines.join('\n');
}
