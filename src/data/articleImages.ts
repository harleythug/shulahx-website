export interface ArticleInlineImage {
  src: string;
  alt: string;
  /** Preferred container aspect ratio for clean editorial framing */
  aspectClass?: 'aspect-[4/3]' | 'aspect-[16/9]' | 'aspect-square';
  /** For multi-section articles: float cleanly at the start of this 0-based section index */
  inSectionIndex?: number;
  /** For single-section articles: float cleanly right before this 0-based paragraph index */
  beforeParagraphIndex?: number;
}

export const MAX_INLINE_ARTICLE_IMAGES = 3;

export const ARTICLE_INLINE_IMAGES: Record<string, ArticleInlineImage[]> = {
  'suspended-giving-kindness': [
    {
      src: '/assets/aistudio/image_8e201a10.png',
      alt: 'رسم ذهبي رمزي للقهوة المعلّقة وطبق الخير وتبادل فواتير العطاء بصمت وكرامة',
      aspectClass: 'aspect-square',
      inSectionIndex: 0,
    },
  ],
  'sharing-the-burden-bob-chapman': [
    {
      src: '/src/assets/images/chapman_human_leadership_1798728874551.jpg',
      alt: 'قائد يتحدث بهدوء وشفافية وجهاً لوجه مع فريقه داخل قاعة عمل بإضاءة دافئة',
      aspectClass: 'aspect-[4/3]',
      beforeParagraphIndex: 2,
    },
    {
      src: '/src/assets/images/chapman_team_solidarity_1798728875809.jpg',
      alt: 'زميل يساند زميله بروح التكافل والتضامن داخل بيئة العمل',
      aspectClass: 'aspect-[4/3]',
      beforeParagraphIndex: 4,
    },
    {
      src: '/src/assets/images/chapman_calm_crisis_1798728875169.jpg',
      alt: 'نور فجر ذهبي هادئ يتسلل عبر نوافذ قاعة عمل بعد عاصفة في مشهد يرمز لتجاوز الأزمات بثبات',
      aspectClass: 'aspect-[4/3]',
      beforeParagraphIndex: 6,
    },
  ],
  'first-app-without-coding': [
    {
      src: '/editorial/paper-blueprint.jpg',
      alt: 'دفتر تخطيط ورقي مفتوح مع رسومات أولية بسيطة للشاشات وقلم نحاسي على مكتب داكن',
      aspectClass: 'aspect-[16/9]',
      inSectionIndex: 1,
    },
  ],
  'sea-fishing-preparation-rules': [
    {
      src: '/editorial/sea-compass.jpg',
      alt: 'بوصلة بحرية نحاسية وحبل مرتّب على سطح قارب خشبي قبيل الفجر أمام أفق بحري هادئ',
      aspectClass: 'aspect-[16/9]',
      inSectionIndex: 0,
    },
  ],
};

export function getArticleInlineImages(slug: string): ArticleInlineImage[] {
  const list = ARTICLE_INLINE_IMAGES[slug];
  if (!list || list.length === 0) return [];
  return list.slice(0, MAX_INLINE_ARTICLE_IMAGES);
}

export function getArticleCardImage(slug: string): string | undefined {
  return ARTICLE_INLINE_IMAGES[slug]?.[0]?.src;
}
