import QRCode from 'qrcode';
import {
  LESSON_ARTICLES,
  PROJECTS,
  STORY_STATIONS,
} from '../data/content';
import { SITE_INFO } from '../siteConfig';
import {
  type ShareCardTopicKey,
  type ShareItemPayload,
} from './shareText';
import cardArtFairness from '../assets/images/card_art_fairness_1798733716579.jpg';
import cardArtJourney from '../assets/images/card_art_journey_1798731445800.jpg';
import cardArtLeadership from '../assets/images/card_art_leadership_1798731443046.jpg';
import cardArtLearning from '../assets/images/card_art_learning_1798731439854.jpg';
import cardArtSea from '../assets/images/card_art_sea_1798731444401.jpg';
import cardArtSolidarity from '../assets/images/card_art_solidarity_1798734215965.jpg';
import cardArtTech from '../assets/images/card_art_tech_1798731444289.jpg';

export type ShareCardVariant =
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'whatsapp'
  | 'x';
type ShareCardFormat = 'square' | 'landscape';
export type ShareCardTopic = ShareCardTopicKey;

const CARD_BG = '#16181D';
const CARD_GOLD = '#E5A93C';
const FONT_FAMILY = '"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';

/**
 * Unified golden line-art/silhouette artwork library across all social channels.
 * Bundled via Vite static imports for reliable loading in both dev and production.
 * Strictly zero faces, zero living-being details, and zero Sharia-conflicting elements.
 */
export const TOPIC_CARD_ARTWORK: Record<ShareCardTopic, string> = {
  solidarity: cardArtSolidarity,
  fairness: cardArtFairness,
  leadership: cardArtLeadership,
  learning: cardArtLearning,
  tech: cardArtTech,
  sea: cardArtSea,
  journey: cardArtJourney,
};

/**
 * Optional explicit per-article overrides (kept empty by default so ALL articles
 * use full-article local semantic scoring automatically).
 */
export const ARTICLE_CARD_TOPIC_OVERRIDES: Partial<
  Record<string, ShareCardTopic>
> = {};

interface WeightedTopicRule {
  topic: ShareCardTopic;
  /** High-precision normalized Arabic/Latin semantic signals */
  keywords: string[];
}

const TOPIC_SIGNAL_RULES: WeightedTopicRule[] = [
  {
    topic: 'solidarity',
    keywords: [
      'يتقاسم',
      'تقاسم',
      'العبء',
      'التكافل',
      'تضامن',
      'تكاتف',
      'زملائهم',
      'زملاء',
      'الموظفون',
      'الموظفين',
      'اسرهم',
      'العائله',
      'حمايه الانسان',
      'نعاني جميعا',
      'الامان',
      'كرامه',
      'الولاء',
      'تسريح',
      'بدون راتب',
      'اجازه',
      'التعافي',
      'تجاوز الازمه',
      'اعلي ارباح',
      'الرحمه',
      'الرفق',
      'التعاون',
      'المسانده',
      'فريق واحد',
      'العدل',
      'باري-ويميلر',
      'تشابمان',
      'chapman',
    ],
  },
  {
    topic: 'fairness',
    keywords: [
      'محكمه',
      'قانون',
      'قانوني',
      'تحكيم',
      'نزاع',
      'ميثاق',
      'العداله القانونيه',
      'حقوق قانونيه',
      'انصاف',
      'المساواه',
      'اتفاقيه',
    ],
  },
  {
    topic: 'sea',
    keywords: [
      'البحر',
      'البحري',
      'البحريه',
      'الصيد',
      'الصياد',
      'محداق',
      'الابحار',
      'قارب',
      'الامواج',
      'المد والجزر',
      'الساحل',
      'الخليج',
      'سترات النجاه',
      'الملاحه',
      'sea-fishing',
    ],
  },
  {
    topic: 'tech',
    keywords: [
      'تطبيق',
      'التطبيق',
      'تطبيقات',
      'برمج',
      'البرمجه',
      'نموذج اولي',
      'بوابه الدفع',
      'طويق باي',
      'متاجر',
      'اندرويد',
      'ابل',
      'المستخدمين',
      'شاشات',
      'منصه رقميه',
      'مشاريع رقميه',
      'وثيقه عمل حر',
      'first-app',
    ],
  },
  {
    topic: 'learning',
    keywords: [
      'الفضول',
      'المعرفي',
      'التعلم',
      'القراءه',
      'اكتشاف',
      'الاكتشاف',
      'المعرفه',
      'بيل غيتس',
      'مايكروسوفت',
      'حاسوب',
      'دراسه',
      'التعليم',
      'مدرسه',
      'جامعه',
      'bill-gates',
      'curiosity',
    ],
  },
  {
    topic: 'leadership',
    keywords: [
      'قياده',
      'قياديه',
      'القائد',
      'قاده',
      'قرارات',
      'بوصله',
      'اداره',
      'توجيه',
      'رؤيه',
      'استراتيجيه',
      'التخطيط',
      'الاولويات',
      'انضباط',
      'اعاده بناء',
    ],
  },
  {
    topic: 'journey',
    keywords: [
      'المثابره',
      'مسيرتي',
      'محطه',
      'رحله',
      'الشعله',
      'شعلتك',
      'الصبر',
      'التامل',
      'الهدوء',
      'الاستمرار',
      'خطوه واقعيه',
    ],
  },
];

function normalizeArabicForMatching(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

function countKeywordMatches(text: string, keyword: string): number {
  if (!text || !keyword) return 0;
  let count = 0;
  let pos = 0;
  while (true) {
    const idx = text.indexOf(keyword, pos);
    if (idx === -1) break;
    count++;
    pos = idx + keyword.length;
    if (count >= 4) break; // Cap repetition weight per single keyword
  }
  return count;
}

/**
 * Guarantees full-article local body text is always available even if a caller
 * omits bodyText, by resolving it locally from content collections (zero API calls).
 */
function resolveFullLocalBodyText(payload: ShareItemPayload): string {
  if (payload.bodyText && payload.bodyText.trim().length > 0) {
    return payload.bodyText;
  }

  const slugFromUrl = (() => {
    try {
      const parsed = new URL(payload.url);
      if (parsed.hash) return parsed.hash.replace(/^#/, '');
      const segments = parsed.pathname.split('/').filter(Boolean);
      return segments[segments.length - 1] ?? '';
    } catch {
      return '';
    }
  })();

  const candidateSlug = payload.fileSlug || slugFromUrl;

  if (payload.section === 'lessons') {
    const found = LESSON_ARTICLES.find(
      (a) => a.slug === candidateSlug || a.slug === slugFromUrl
    );
    if (found) {
      return found.sections
        .flatMap((sec) => [
          sec.heading,
          ...sec.paragraphs,
          ...(sec.points ?? []),
        ])
        .filter(Boolean)
        .join('\n');
    }
  } else if (payload.section === 'story') {
    const numMatch = `${candidateSlug} ${slugFromUrl}`.match(/(\d+)/);
    const stationNum = numMatch ? Number(numMatch[1]) : NaN;
    const found = STORY_STATIONS.find((s) => s.number === stationNum);
    if (found) {
      return [...found.paragraphs, found.takeaway].join('\n');
    }
  } else if (payload.section === 'projects') {
    const normalizedId = candidateSlug.replace(/^project-/, '');
    const found = PROJECTS.find(
      (p) => p.id === normalizedId || p.id === slugFromUrl
    );
    if (found) {
      return found.description;
    }
  }

  return '';
}

/**
 * Default full-article local semantic artwork selector (zero API keys, zero tokens).
 * 1. Honors an explicit per-article override only if set.
 * 2. Scores normalized semantic themes across full local body text (highest weight),
 *    title + summary (secondary), and category/tags (light fallback tie-breaker).
 * 3. Prioritizes solidarity/mutual-support/recovery cues over generic leadership or
 *    legal symbols whenever the article body emphasizes them.
 * 4. Safely falls back to 'journey' (or 'tech' for projects) if unmatched.
 */
export function resolveShareCardTopic(
  payload: ShareItemPayload
): ShareCardTopic {
  if (payload.cardTopicOverride) {
    return payload.cardTopicOverride;
  }

  const overrideKey = payload.fileSlug?.trim();
  if (overrideKey && ARTICLE_CARD_TOPIC_OVERRIDES[overrideKey]) {
    return ARTICLE_CARD_TOPIC_OVERRIDES[overrideKey] as ShareCardTopic;
  }

  const fullBody = resolveFullLocalBodyText(payload);
  const bodyNorm = normalizeArabicForMatching(fullBody);
  const leadNorm = normalizeArabicForMatching(
    `${payload.title} ${payload.excerpt}`
  );
  const metaNorm = normalizeArabicForMatching(
    [payload.category ?? '', ...(payload.tags ?? []), payload.fileSlug ?? ''].join(
      ' '
    )
  );

  const totalScores: Record<ShareCardTopic, number> = {
    solidarity: 0,
    fairness: 0,
    leadership: 0,
    learning: 0,
    tech: 0,
    sea: 0,
    journey: 0,
  };

  const bodyScores: Record<ShareCardTopic, number> = {
    solidarity: 0,
    fairness: 0,
    leadership: 0,
    learning: 0,
    tech: 0,
    sea: 0,
    journey: 0,
  };

  for (const rule of TOPIC_SIGNAL_RULES) {
    let total = 0;
    let bodyOnly = 0;
    for (const rawKw of rule.keywords) {
      const kw = normalizeArabicForMatching(rawKw);
      if (!kw) continue;

      // Full article body carries highest priority (3 pts first hit + 1.5 pts extra hits)
      const bodyHits = countKeywordMatches(bodyNorm, kw);
      if (bodyHits > 0) {
        const pts = 3 + (bodyHits - 1) * 1.5;
        bodyOnly += pts;
        total += pts;
      }
      // Title + summary carry secondary weight (2 pts)
      if (leadNorm.includes(kw)) {
        total += 2;
      }
      // Category / tags act strictly as light fallback (0.75 pts)
      if (metaNorm.includes(kw)) {
        total += 0.75;
      }
    }
    bodyScores[rule.topic] = bodyOnly;
    totalScores[rule.topic] = total;
  }

  // Prioritize solidarity/mutual-support/recovery over generic leadership or legal symbols
  // when the article body clearly emphasizes mutual support or crisis recovery.
  if (bodyScores.solidarity >= 6) {
    totalScores.solidarity += 6;
    if (totalScores.solidarity >= totalScores.leadership) {
      totalScores.leadership = Math.min(
        totalScores.leadership,
        totalScores.solidarity - 1
      );
    }
    if (totalScores.solidarity >= totalScores.fairness) {
      totalScores.fairness = Math.min(
        totalScores.fairness,
        totalScores.solidarity - 1
      );
    }
  }

  let bestTopic: ShareCardTopic =
    payload.section === 'projects' ? 'tech' : 'journey';
  let bestScore = 0;

  for (const rule of TOPIC_SIGNAL_RULES) {
    const candidateScore = totalScores[rule.topic];
    if (candidateScore > bestScore) {
      bestScore = candidateScore;
      bestTopic = rule.topic;
    }
  }

  return bestTopic;
}

export function resolveShareCardArtwork(payload: ShareItemPayload): string {
  const topic = resolveShareCardTopic(payload);
  return TOPIC_CARD_ARTWORK[topic];
}

function getCardFormat(variant: ShareCardVariant): ShareCardFormat {
  return variant === 'instagram' ? 'square' : 'landscape';
}

interface CardGeometry {
  width: number;
  height: number;
  /** Width of the borderless blended image zone on the left */
  imageWidth: number;
  /** X coordinate where the image has fully blended to solid CARD_BG */
  imageFadeEndX: number;
  padRight: number;
  brandTopY: number;
  brandScale: number;
  /** Center QR code (left of text, right of image) */
  qrX: number;
  qrY: number;
  qrSize: number;
  /** Horizontal gap between QR right edge and summary lines beside QR */
  qrTextGap: number;
  /** Vertical quiet margin above QR before text narrows */
  qrTopQuietGap: number;
  titleStartY: number;
  titleFontSize: number;
  titleSmallFontSize: number;
  titleLineHeight: number;
  dividerGap: number;
  summaryAfterDividerGap: number;
  summaryFontSize: number;
  summaryLineHeight: number;
}

const CARD_GEOMETRY: Record<ShareCardFormat, CardGeometry> = {
  square: {
    width: 1080,
    height: 1080,
    imageWidth: 344,
    imageFadeEndX: 336,
    padRight: 60,
    brandTopY: 88,
    brandScale: 1,
    qrX: 368,
    qrY: 700,
    qrSize: 212,
    qrTextGap: 36,
    qrTopQuietGap: 24,
    titleStartY: 256,
    titleFontSize: 50,
    titleSmallFontSize: 43,
    titleLineHeight: 72,
    dividerGap: 18,
    summaryAfterDividerGap: 30,
    summaryFontSize: 30,
    summaryLineHeight: 52,
  },
  landscape: {
    width: 1200,
    height: 630,
    imageWidth: 416,
    imageFadeEndX: 404,
    padRight: 56,
    brandTopY: 44,
    brandScale: 0.8,
    qrX: 434,
    qrY: 388,
    qrSize: 188,
    qrTextGap: 36,
    qrTopQuietGap: 20,
    titleStartY: 146,
    titleFontSize: 42,
    titleSmallFontSize: 36,
    titleLineHeight: 58,
    dividerGap: 12,
    summaryAfterDividerGap: 22,
    summaryFontSize: 25,
    summaryLineHeight: 42,
  },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawFlameMotif(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const glow = ctx.createRadialGradient(0, 4, 2, 0, 4, 38);
  glow.addColorStop(0, 'rgba(229, 169, 60, 0.36)');
  glow.addColorStop(1, 'rgba(229, 169, 60, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 4, 38, 0, Math.PI * 2);
  ctx.fill();

  const outerGrad = ctx.createLinearGradient(0, -26, 0, 26);
  outerGrad.addColorStop(0, '#F7D17A');
  outerGrad.addColorStop(0.55, CARD_GOLD);
  outerGrad.addColorStop(1, '#B87A18');
  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.bezierCurveTo(14, -10, 22, 2, 18, 14);
  ctx.bezierCurveTo(16, 22, 8, 26, 0, 26);
  ctx.bezierCurveTo(-8, 26, -16, 22, -18, 14);
  ctx.bezierCurveTo(-22, 2, -12, -9, -3, -18);
  ctx.bezierCurveTo(-2, -13, -5, -8, -1, -6);
  ctx.bezierCurveTo(-2, -14, -2, -20, 0, -26);
  ctx.closePath();
  ctx.fill();

  const innerGrad = ctx.createLinearGradient(0, -5, 0, 20);
  innerGrad.addColorStop(0, '#FFF5D6');
  innerGrad.addColorStop(1, '#F3C15A');
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.bezierCurveTo(8, 3, 10, 11, 8, 16);
  ctx.bezierCurveTo(6, 20, 3, 21, 0, 21);
  ctx.bezierCurveTo(-3, 21, -6, 20, -8, 16);
  ctx.bezierCurveTo(-10, 11, -8, 3, 0, -5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    // Only request anonymous CORS for true cross-origin URLs; setting crossOrigin
    // on same-origin paths strips session cookies in authenticated preview environments.
    if (/^https?:\/\//i.test(src) && typeof window !== 'undefined') {
      try {
        if (new URL(src).origin !== window.location.origin) {
          img.crossOrigin = 'anonymous';
        }
      } catch {
        // Ignore malformed URL check
      }
    }
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        resolve(img);
      } else {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadTopicCardImage(
  topic: ShareCardTopic
): Promise<HTMLImageElement | null> {
  const topicArtworkSrc = TOPIC_CARD_ARTWORK[topic];
  const dedicated = await loadImage(topicArtworkSrc);
  if (dedicated) return dedicated;
  if (topic !== 'journey') {
    return loadImage(TOPIC_CARD_ARTWORK.journey);
  }
  return null;
}

/**
 * Direct-on-canvas golden line-art/silhouette fallback renderer per topic.
 * Guaranteed Sharia-compliant (zero faces, zero living beings, pure geometric line-art)
 * so the left artwork zone never renders blank even if external image decoding fails.
 */
function drawCanvasTopicLineArtFallback(
  ctx: CanvasRenderingContext2D,
  topic: ShareCardTopic,
  zoneWidth: number,
  zoneHeight: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, zoneWidth, zoneHeight);
  ctx.clip();

  const cx = zoneWidth * 0.44;
  const cy = zoneHeight * 0.5;
  const scale = Math.min(zoneWidth / 340, zoneHeight / 540);

  // Subtle warm ambient backdrop behind the golden line-art
  const ambient = ctx.createRadialGradient(
    cx,
    cy - 18 * scale,
    12 * scale,
    cx,
    cy,
    185 * scale
  );
  ambient.addColorStop(0, 'rgba(229, 169, 60, 0.22)');
  ambient.addColorStop(0.55, 'rgba(229, 169, 60, 0.07)');
  ambient.addColorStop(1, 'rgba(22, 24, 29, 0)');
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, zoneWidth, zoneHeight);

  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = CARD_GOLD;
  ctx.fillStyle = CARD_GOLD;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (topic === 'solidarity') {
    // Solidarity & dawn recovery: woven golden interlocking arches cradling a radiant dawn sphere with subtle rays
    const dawnGlow = ctx.createRadialGradient(0, -14, 12, 0, -14, 148);
    dawnGlow.addColorStop(0, 'rgba(247, 209, 122, 0.52)');
    dawnGlow.addColorStop(0.45, 'rgba(229, 169, 60, 0.16)');
    dawnGlow.addColorStop(1, 'rgba(22, 24, 29, 0)');
    ctx.fillStyle = dawnGlow;
    ctx.beginPath();
    ctx.arc(0, -14, 148, 0, Math.PI * 2);
    ctx.fill();

    // Subtle delicate golden dawn rays radiating upward-right
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(229, 169, 60, 0.55)';
    for (let i = 0; i < 9; i++) {
      const angle = -Math.PI * 0.85 + (i * Math.PI * 0.85) / 8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 52, -14 + Math.sin(angle) * 52);
      ctx.lineTo(Math.cos(angle) * 142, -14 + Math.sin(angle) * 142);
      ctx.stroke();
    }

    // Radiant geometric dawn sphere
    ctx.strokeStyle = CARD_GOLD;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, -14, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, -14, 44, 18, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -14, 18, 44, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Woven interlocking golden supporting arcs cradling the dawn sphere
    ctx.lineWidth = 2.6;
    for (const offset of [0, 14, 28]) {
      ctx.beginPath();
      ctx.moveTo(-110, 4 + offset);
      ctx.quadraticCurveTo(0, 74 + offset, 110, 4 + offset);
      ctx.stroke();
    }

    // Interlocking symmetrical unity pillars rising from the base
    ctx.lineWidth = 2.4;
    for (const offset of [0, 14]) {
      ctx.beginPath();
      ctx.moveTo(-58 - offset, 152);
      ctx.lineTo(-58 - offset, 64);
      ctx.quadraticCurveTo(-58 - offset, 34, 0, 34 + offset * 0.6);
      ctx.quadraticCurveTo(58 + offset, 34, 58 + offset, 64);
      ctx.lineTo(58 + offset, 152);
      ctx.stroke();
    }
  } else if (topic === 'fairness') {
    // Shared burden & fairness: interlocking symmetrical arches, three equal supporting pillars, and balanced scales
    ctx.lineWidth = 2.6;

    // Shared horizontal keystone beam across all pillars
    ctx.strokeRect(-116, -138, 232, 16);
    ctx.beginPath();
    ctx.moveTo(-124, -146);
    ctx.lineTo(124, -146);
    ctx.stroke();

    // Three equal supporting pillars (left, center, right)
    for (const px of [-104, -12, 80]) {
      ctx.strokeRect(px, -36, 24, 164);
      ctx.strokeRect(px - 6, -46, 36, 10);
      ctx.strokeRect(px - 6, 128, 36, 12);
    }

    // Two interlocking pointed arches sharing the center pillar
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-92, -46);
    ctx.quadraticCurveTo(-92, -118, -46, -122);
    ctx.quadraticCurveTo(0, -118, 0, -46);
    ctx.moveTo(0, -46);
    ctx.quadraticCurveTo(0, -118, 46, -122);
    ctx.quadraticCurveTo(92, -118, 92, -46);
    ctx.stroke();

    // Balanced classical scales suspended evenly from the central axis
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -68);
    ctx.lineTo(0, -46);
    ctx.moveTo(-58, -52);
    ctx.quadraticCurveTo(-28, -62, 0, -56);
    ctx.quadraticCurveTo(28, -62, 58, -52);
    ctx.stroke();

    for (const panX of [-58, 58]) {
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(panX, -52);
      ctx.lineTo(panX - 24, 24);
      ctx.moveTo(panX, -52);
      ctx.lineTo(panX + 24, 24);
      ctx.stroke();

      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(panX - 28, 24);
      ctx.lineTo(panX + 28, 24);
      ctx.arc(panX, 24, 28, 0, Math.PI, false);
      ctx.closePath();
      ctx.stroke();
    }

    // Symmetrical geometric harmony medallions at the base
    ctx.lineWidth = 2;
    for (const mx of [-52, 52]) {
      ctx.beginPath();
      ctx.arc(mx, 96, 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(mx, 96, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (topic === 'leadership') {
    // Architectural lighthouse beacon + stone arch bridge
    const beam = ctx.createLinearGradient(14, -108, 175, -135);
    beam.addColorStop(0, 'rgba(229, 169, 60, 0.42)');
    beam.addColorStop(1, 'rgba(229, 169, 60, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(14, -118);
    ctx.lineTo(175, -162);
    ctx.lineTo(175, -66);
    ctx.lineTo(14, -98);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 2.6;
    // Lighthouse roof & spire
    ctx.beginPath();
    ctx.moveTo(0, -166);
    ctx.lineTo(0, -148);
    ctx.moveTo(-24, -128);
    ctx.lineTo(0, -148);
    ctx.lineTo(24, -128);
    ctx.closePath();
    ctx.stroke();

    // Lantern room + warm inner light
    ctx.fillStyle = 'rgba(247, 209, 122, 0.85)';
    drawRoundedRect(ctx, -8, -122, 16, 22, 6);
    ctx.fill();
    ctx.strokeRect(-18, -128, 36, 30);

    // Balcony
    ctx.strokeRect(-28, -98, 56, 12);

    // Tapered tower body with geometric bracing
    ctx.beginPath();
    ctx.moveTo(-22, -86);
    ctx.lineTo(-36, 78);
    ctx.lineTo(36, 78);
    ctx.lineTo(22, -86);
    ctx.closePath();
    ctx.stroke();

    for (const y of [-46, -4, 38]) {
      const halfW = 24 + ((y + 86) / 164) * 11;
      ctx.beginPath();
      ctx.moveTo(-halfW, y);
      ctx.lineTo(halfW, y);
      ctx.stroke();
    }

    // Stone arch bridge base
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-112, 78);
    ctx.lineTo(120, 78);
    ctx.moveTo(-112, 92);
    ctx.lineTo(120, 92);
    ctx.moveTo(-124, 146);
    ctx.lineTo(130, 146);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(4, 146, 46, Math.PI, 0, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(4, 146, 58, Math.PI, 0, false);
    ctx.stroke();
  } else if (topic === 'sea') {
    // Maritime compass rose + calm horizon waves + empty wooden boat hull
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -64, 82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -64, 68, 0, Math.PI * 2);
    ctx.stroke();

    // 8-point geometric compass star
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 78 : 52;
      const side = i % 2 === 0 ? 11 : 7;
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(
        Math.cos(angle - 0.25) * side,
        -64 + Math.sin(angle - 0.25) * side
      );
      ctx.lineTo(Math.cos(angle) * len, -64 + Math.sin(angle) * len);
      ctx.lineTo(
        Math.cos(angle + 0.25) * side,
        -64 + Math.sin(angle + 0.25) * side
      );
      ctx.closePath();
      ctx.stroke();
    }

    // Empty boat hull silhouette
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-78, 66);
    ctx.quadraticCurveTo(0, 76, 78, 58);
    ctx.lineTo(62, 92);
    ctx.lineTo(-62, 92);
    ctx.closePath();
    ctx.stroke();

    // Calm geometric wave lines
    ctx.lineWidth = 1.9;
    for (let row = 0; row < 5; row++) {
      const wy = 104 + row * 18;
      const span = 108 - row * 14;
      ctx.beginPath();
      ctx.moveTo(-span, wy);
      ctx.bezierCurveTo(-span * 0.45, wy - 10, span * 0.1, wy + 10, span, wy);
      ctx.stroke();
    }
  } else if (topic === 'learning') {
    // Open book + geometric constellation arcs & stars
    ctx.lineWidth = 2.4;
    // Left & right open pages
    ctx.beginPath();
    ctx.moveTo(0, 118);
    ctx.lineTo(-108, 76);
    ctx.lineTo(-68, 12);
    ctx.lineTo(0, 48);
    ctx.lineTo(68, 12);
    ctx.lineTo(108, 76);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 48);
    ctx.lineTo(0, 118);
    ctx.moveTo(-104, 88);
    ctx.lineTo(0, 130);
    ctx.lineTo(104, 88);
    ctx.stroke();

    // Orbital arcs & constellation sparks rising above the pages
    ctx.lineWidth = 1.8;
    for (const r of [64, 96, 126]) {
      ctx.beginPath();
      ctx.arc(0, 26, r, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    const stars: Array<[number, number, number]> = [
      [-44, -46, 3.5],
      [6, -92, 4.5],
      [52, -52, 3.5],
      [-18, -124, 2.8],
      [34, -112, 3],
    ];
    ctx.beginPath();
    ctx.moveTo(-44, -46);
    ctx.lineTo(6, -92);
    ctx.lineTo(52, -52);
    ctx.stroke();
    ctx.fillStyle = CARD_GOLD;
    for (const [sx, sy, sr] of stars) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (topic === 'tech') {
    // Isometric architectural wireframe cube + circuit lines + drafting compass
    ctx.lineWidth = 2.2;
    const drawIsoBox = (ox: number, oy: number, s: number) => {
      const dx = s * 0.866;
      const dy = s * 0.5;
      ctx.beginPath();
      ctx.moveTo(ox, oy - s);
      ctx.lineTo(ox + dx, oy - dy);
      ctx.lineTo(ox + dx, oy + dy);
      ctx.lineTo(ox, oy + s);
      ctx.lineTo(ox - dx, oy + dy);
      ctx.lineTo(ox - dx, oy - dy);
      ctx.closePath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox, oy + s);
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + dx, oy - dy);
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox - dx, oy - dy);
      ctx.stroke();
    };
    drawIsoBox(-12, -22, 68);
    drawIsoBox(22, 42, 44);

    // Circuit traces & glowing nodes
    ctx.lineWidth = 1.8;
    const traces: Array<Array<[number, number]>> = [
      [
        [-12, -90],
        [-12, -142],
      ],
      [
        [24, -70],
        [24, -122],
        [62, -148],
      ],
      [
        [-70, -56],
        [-102, -74],
        [-102, -118],
      ],
      [
        [22, 86],
        [22, 138],
      ],
    ];
    ctx.fillStyle = CARD_GOLD;
    for (const path of traces) {
      ctx.beginPath();
      path.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      const [ex, ey] = path[path.length - 1];
      ctx.beginPath();
      ctx.arc(ex, ey, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Minimalist drafting compass on bottom-left
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-68, 66, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-72, 74);
    ctx.lineTo(-92, 146);
    ctx.moveTo(-64, 74);
    ctx.lineTo(-44, 146);
    ctx.moveTo(-88, 114);
    ctx.lineTo(-48, 114);
    ctx.stroke();
  } else {
    // Journey (default): Vintage brass lantern silhouette enclosing glowing flame + geometric mountain ridge
    ctx.lineWidth = 2.8;
    // Top ring & cap
    ctx.beginPath();
    ctx.arc(0, -158, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-54, -120);
    ctx.quadraticCurveTo(0, -146, 54, -120);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeRect(-44, -120, 88, 32);

    // Lantern glass chamber
    ctx.beginPath();
    ctx.moveTo(-48, -88);
    ctx.bezierCurveTo(-78, -22, -74, 52, -46, 94);
    ctx.lineTo(46, 94);
    ctx.bezierCurveTo(74, 52, 78, -22, 48, -88);
    ctx.closePath();
    ctx.stroke();

    // Outer frame rails
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-44, -104);
    ctx.bezierCurveTo(-102, -104, -102, 112, -56, 112);
    ctx.moveTo(44, -104);
    ctx.bezierCurveTo(102, -104, 102, 112, 56, 112);
    ctx.stroke();

    // Base pedestal
    ctx.lineWidth = 2.8;
    ctx.strokeRect(-58, 94, 116, 26);
    ctx.beginPath();
    ctx.moveTo(-74, 120);
    ctx.lineTo(74, 120);
    ctx.lineTo(84, 146);
    ctx.lineTo(-84, 146);
    ctx.closePath();
    ctx.stroke();

    // Geometric mountain ridge inside chamber
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-46, 92);
    ctx.lineTo(-10, 38);
    ctx.lineTo(16, 58);
    ctx.lineTo(52, 8);
    ctx.lineTo(46, 92);
    ctx.stroke();

    // Glowing flame at heart of lantern
    drawFlameMotif(ctx, 0, -4, 1.05);
  }

  ctx.restore();
}

/**
 * Draws the portrait golden line-art asset cleanly inside the left artwork zone
 * without cropping off the silhouette on tall square cards, and feathers top/bottom
 * edges into solid CARD_BG so it blends borderlessly.
 */
function drawBlendedLineArtImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  zoneWidth: number,
  zoneHeight: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxRatio = zoneWidth / Math.max(1, zoneHeight);

  if (imgRatio > boxRatio * 1.15) {
    // Tall slot (e.g. 1080x1080 left zone): fit width so the full golden line-art stays intact
    const drawW = zoneWidth;
    const drawH = Math.round(drawW / imgRatio);
    const drawY = Math.round((zoneHeight - drawH) * 0.5);
    ctx.drawImage(img, 0, drawY, drawW, drawH);

    // Seamless vertical feather at the image's top and bottom edges into solid CARD_BG
    const feather = Math.round(drawH * 0.16);
    const topFade = ctx.createLinearGradient(0, drawY, 0, drawY + feather);
    topFade.addColorStop(0, CARD_BG);
    topFade.addColorStop(1, 'rgba(22, 24, 29, 0)');
    ctx.fillStyle = topFade;
    ctx.fillRect(0, drawY - 2, zoneWidth, feather + 4);

    const bottomFade = ctx.createLinearGradient(
      0,
      drawY + drawH - feather,
      0,
      drawY + drawH
    );
    bottomFade.addColorStop(0, 'rgba(22, 24, 29, 0)');
    bottomFade.addColorStop(1, CARD_BG);
    ctx.fillStyle = bottomFade;
    ctx.fillRect(0, drawY + drawH - feather - 2, zoneWidth, feather + 4);
  } else {
    // Landscape card left zone (416x630 matches 2:3 almost 1:1): centered cover
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (imgRatio > boxRatio) {
      sw = img.naturalHeight * boxRatio;
      sx = (img.naturalWidth - sw) * 0.5;
    } else {
      sh = img.naturalWidth / boxRatio;
      sy = (img.naturalHeight - sh) * 0.5;
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, zoneWidth, zoneHeight);
  }
}

function wrapFixedWidthRtlLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (words.length === 0 || maxLines <= 0) return [];

  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      current = word;
      if (lines.length === maxLines - 1) {
        const remaining = [current, ...words.slice(i + 1)].join(' ');
        let clipped = remaining;
        while (
          clipped.length > 1 &&
          ctx.measureText(`${clipped}…`).width > maxWidth
        ) {
          clipped = clipped.slice(0, -1).trimEnd();
        }
        lines.push(clipped.length < remaining.length ? `${clipped}…` : clipped);
        return lines;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  return lines;
}

/**
 * Wraps summary lines starting below the title:
 * - Above the QR: extends across to the image edge above the QR.
 * - Beside the QR: narrows cleanly to flow right of the QR downward to its bottom edge.
 */
function wrapSummaryAroundQr(
  ctx: CanvasRenderingContext2D,
  text: string,
  startY: number,
  lineHeight: number,
  fullWidth: number,
  narrowWidth: number,
  qrTopBoundaryY: number,
  qrBottomY: number
): Array<{ text: string; y: number }> {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (words.length === 0) return [];

  const placed: Array<{ text: string; y: number }> = [];
  let wordIndex = 0;
  let cursorY = startY;

  while (wordIndex < words.length && cursorY + lineHeight <= qrBottomY + 6) {
    const isBesideQr = cursorY + lineHeight > qrTopBoundaryY;
    const maxWidth = isBesideQr ? narrowWidth : fullWidth;
    const isLastPossibleLine = cursorY + lineHeight * 2 > qrBottomY + 6;

    if (isLastPossibleLine) {
      const remaining = words.slice(wordIndex).join(' ');
      if (ctx.measureText(remaining).width <= maxWidth) {
        placed.push({ text: remaining, y: cursorY });
      } else {
        let clipped = remaining;
        while (
          clipped.length > 1 &&
          ctx.measureText(`${clipped}…`).width > maxWidth
        ) {
          clipped = clipped.slice(0, -1).trimEnd();
        }
        placed.push({ text: `${clipped}…`, y: cursorY });
      }
      break;
    }

    let line = '';
    while (wordIndex < words.length) {
      const candidate = line ? `${line} ${words[wordIndex]}` : words[wordIndex];
      if (ctx.measureText(candidate).width <= maxWidth || !line) {
        line = candidate;
        wordIndex++;
      } else {
        break;
      }
    }

    placed.push({ text: line, y: cursorY });
    cursorY += lineHeight;
  }

  return placed;
}

/**
 * Level 1 QR styling:
 * - Real programmatic QR encoding the exact live URL via `qrcode`.
 * - Foreground matches the card's gold heading color (CARD_GOLD).
 * - Background is completely transparent directly on the dark card background (NO white box).
 * - Clean dark quiet margin preserved around all sides; zero helper text or duplicate footer URL.
 */
function drawLevel1GoldQrCode(
  ctx: CanvasRenderingContext2D,
  url: string,
  x: number,
  y: number,
  size: number
) {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
  const moduleCount = qr.modules.size;
  const cellSize = size / moduleCount;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = CARD_GOLD;

  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (qr.modules.get(row, col)) {
        const mx = Math.round(x + col * cellSize);
        const my = Math.round(y + row * cellSize);
        const nextX = Math.round(x + (col + 1) * cellSize);
        const nextY = Math.round(y + (row + 1) * cellSize);
        ctx.fillRect(mx, my, Math.max(1, nextX - mx), Math.max(1, nextY - my));
      }
    }
  }

  ctx.restore();
}

export async function generateShareCardCanvas(
  payload: ShareItemPayload,
  variant: ShareCardVariant
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback Arabic system font
    }
  }

  const g = CARD_GEOMETRY[getCardFormat(variant)];
  const canvas = document.createElement('canvas');
  canvas.width = g.width;
  canvas.height = g.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // 1. Base solid dark background
  ctx.fillStyle = CARD_BG;
  ctx.fillRect(0, 0, g.width, g.height);

  // 2. LEFT: Borderless blended golden line-art/silhouette mapped per topic
  const cardTopic = resolveShareCardTopic(payload);
  const bgImg = await loadTopicCardImage(cardTopic);
  if (bgImg) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, g.imageWidth, g.height);
    ctx.clip();
    drawBlendedLineArtImage(ctx, bgImg, g.imageWidth, g.height);

    // Seamless borderless horizontal feather into solid CARD_BG well before the QR quiet margin
    const fadeStartX = Math.round(g.imageWidth * 0.62);
    const rightFade = ctx.createLinearGradient(fadeStartX, 0, g.imageFadeEndX, 0);
    rightFade.addColorStop(0, 'rgba(22, 24, 29, 0)');
    rightFade.addColorStop(0.55, 'rgba(22, 24, 29, 0.65)');
    rightFade.addColorStop(0.86, 'rgba(22, 24, 29, 0.95)');
    rightFade.addColorStop(1, CARD_BG);
    ctx.fillStyle = rightFade;
    ctx.fillRect(fadeStartX, 0, g.imageWidth - fadeStartX, g.height);

    // Gentle top/bottom vignette to blend edges naturally
    const topSoft = ctx.createLinearGradient(0, 0, 0, g.height * 0.14);
    topSoft.addColorStop(0, 'rgba(22, 24, 29, 0.48)');
    topSoft.addColorStop(1, 'rgba(22, 24, 29, 0)');
    ctx.fillStyle = topSoft;
    ctx.fillRect(0, 0, g.imageWidth, g.height * 0.14);

    const bottomSoft = ctx.createLinearGradient(0, g.height * 0.86, 0, g.height);
    bottomSoft.addColorStop(0, 'rgba(22, 24, 29, 0)');
    bottomSoft.addColorStop(1, 'rgba(22, 24, 29, 0.52)');
    ctx.fillStyle = bottomSoft;
    ctx.fillRect(0, g.height * 0.86, g.imageWidth, g.height * 0.14);
    ctx.restore();
  } else {
    // Guaranteed direct-canvas golden line-art/silhouette fallback if image fails to load
    drawCanvasTopicLineArtFallback(ctx, cardTopic, g.imageWidth, g.height);

    const fadeStartX = Math.round(g.imageWidth * 0.68);
    const rightFade = ctx.createLinearGradient(fadeStartX, 0, g.imageFadeEndX, 0);
    rightFade.addColorStop(0, 'rgba(22, 24, 29, 0)');
    rightFade.addColorStop(1, CARD_BG);
    ctx.fillStyle = rightFade;
    ctx.fillRect(fadeStartX, 0, g.imageWidth - fadeStartX, g.height);
  }

  // 3. RIGHT TOP: Brand lockup (flame motif + gold brand heading + motto)
  const rightEdge = g.width - g.padRight;
  const textLeftAboveQr = g.qrX;
  const fullTextWidth = rightEdge - textLeftAboveQr;

  const flameRadius = Math.round(28 * g.brandScale);
  drawFlameMotif(
    ctx,
    rightEdge - flameRadius,
    g.brandTopY + flameRadius,
    g.brandScale
  );

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';

  const brandTextX = rightEdge - flameRadius * 2 - 14;
  ctx.font = `700 ${Math.round(34 * g.brandScale)}px ${FONT_FAMILY}`;
  ctx.fillStyle = CARD_GOLD;
  ctx.fillText(
    SITE_INFO.brandName,
    brandTextX,
    g.brandTopY + Math.round(30 * g.brandScale)
  );

  ctx.font = `500 ${Math.round(19 * g.brandScale)}px ${FONT_FAMILY}`;
  ctx.fillStyle = '#B8BDC7';
  ctx.fillText(
    SITE_INFO.motto,
    brandTextX,
    g.brandTopY + Math.round(56 * g.brandScale)
  );

  // 4. CENTER (left of text, right of image): Level 1 transparent-bg gold QR
  drawLevel1GoldQrCode(ctx, payload.url, g.qrX, g.qrY, g.qrSize);

  // 5. RIGHT: Title (STRICTLY max 2 lines, extending above the QR to the image edge)
  const titleFontSize =
    payload.title.length > 48 ? g.titleSmallFontSize : g.titleFontSize;
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.font = `700 ${titleFontSize}px ${FONT_FAMILY}`;
  ctx.fillStyle = '#F3F4F6';

  const titleLines = wrapFixedWidthRtlLines(ctx, payload.title, fullTextWidth, 2);
  let cursorY = g.titleStartY;
  for (const line of titleLines) {
    ctx.fillText(line, rightEdge, cursorY);
    cursorY += g.titleLineHeight;
  }

  // Subtle gold divider directly beneath title
  cursorY += g.dividerGap;
  ctx.fillStyle = CARD_GOLD;
  drawRoundedRect(ctx, rightEdge - 84, cursorY, 84, 4, 2);
  ctx.fill();
  cursorY += g.summaryAfterDividerGap;

  // 6. RIGHT: Summary flowing below title, extending to image edge above QR,
  //    then flowing right of the QR downward to the QR's bottom edge
  const cleanSummary = payload.excerpt.replace(/\s+/g, ' ').trim();
  if (cleanSummary) {
    ctx.font = `400 ${g.summaryFontSize}px ${FONT_FAMILY}`;
    ctx.fillStyle = '#C9CFD9';

    const qrRight = g.qrX + g.qrSize;
    const qrBottom = g.qrY + g.qrSize;
    const narrowWidth = rightEdge - (qrRight + g.qrTextGap);

    const summaryLines = wrapSummaryAroundQr(
      ctx,
      cleanSummary,
      cursorY,
      g.summaryLineHeight,
      fullTextWidth,
      narrowWidth,
      g.qrY - g.qrTopQuietGap,
      qrBottom
    );

    for (const line of summaryLines) {
      ctx.fillText(line.text, rightEdge, line.y);
    }
  }

  return canvas;
}

async function downloadCanvasPng(
  canvas: HTMLCanvasElement,
  filename: string
): Promise<boolean> {
  const triggerDownload = (href: string, revokeAfter?: () => void) => {
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (revokeAfter) {
      window.setTimeout(revokeAfter, 1000);
    }
  };

  return new Promise<boolean>((resolve) => {
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (!blob) {
          try {
            triggerDownload(canvas.toDataURL('image/png'));
            resolve(true);
          } catch {
            resolve(false);
          }
          return;
        }
        const objectUrl = URL.createObjectURL(blob);
        triggerDownload(objectUrl, () => URL.revokeObjectURL(objectUrl));
        resolve(true);
      }, 'image/png');
    } else {
      try {
        triggerDownload(canvas.toDataURL('image/png'));
        resolve(true);
      } catch {
        resolve(false);
      }
    }
  });
}

function buildSafeFilename(slug: string | undefined, suffix: string): string {
  const safeSlug = (slug || 'card')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `shulahx-${safeSlug || 'card'}-${suffix}.png`;
}

/**
 * Generates an on-demand PNG File for native Web Share API attachment (zero download).
 */
export async function generateShareCardFile(
  payload: ShareItemPayload,
  variant: ShareCardVariant
): Promise<File | null> {
  if (typeof File === 'undefined') {
    return null;
  }
  const canvas = await generateShareCardCanvas(payload, variant);
  const filename = buildSafeFilename(payload.fileSlug, variant);

  return new Promise<File | null>((resolve) => {
    if (typeof canvas.toBlob !== 'function') {
      resolve(null);
      return;
    }
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(null);
        return;
      }
      try {
        resolve(new File([blob], filename, { type: 'image/png' }));
      } catch {
        resolve(null);
      }
    }, 'image/png');
  });
}

/** Unified on-demand share card PNG download for any social channel */
export async function downloadShareCard(
  payload: ShareItemPayload,
  variant: ShareCardVariant
): Promise<boolean> {
  const canvas = await generateShareCardCanvas(payload, variant);
  return downloadCanvasPng(canvas, buildSafeFilename(payload.fileSlug, variant));
}

/** On-demand 1080x1080 Instagram card PNG download */
export async function downloadInstagramCard(
  payload: ShareItemPayload
): Promise<boolean> {
  return downloadShareCard(payload, 'instagram');
}

/** On-demand 1200x630 Facebook card PNG download */
export async function downloadFacebookCard(
  payload: ShareItemPayload
): Promise<boolean> {
  return downloadShareCard(payload, 'facebook');
}

/** On-demand 1200x630 LinkedIn card PNG download */
export async function downloadLinkedInCard(
  payload: ShareItemPayload
): Promise<boolean> {
  return downloadShareCard(payload, 'linkedin');
}
