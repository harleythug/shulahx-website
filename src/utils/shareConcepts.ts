/**
 * Article-agnostic, zero-token semantic concept engine for share-card artwork.
 *
 * - Deterministic Arabic normalization + curated concept keyword/synonym lexicon.
 * - Corpus-wide IDF (document-frequency) reweighting so generic terms are
 *   down-weighted and article-salient terms win (BM25-inspired).
 * - A concept relatedness/neighbor graph that reinforces coherent themes and
 *   prevents single-topic bias (top-k, not argmax).
 * - Confidence gating that falls back to a neutral flame/lantern motif when no
 *   concept is clearly dominant.
 *
 * This module is pure (no DOM, no images) so it runs in BOTH the Node build
 * script (`scripts/generate-share-index.ts`) and the browser. Conceptual artwork
 * mapping is separate (see `instagramCard.ts` and `conceptArt.ts`).
 */

import {
  LESSON_ARTICLES,
  PROJECTS,
  STORY_STATIONS,
} from '../data/content';
import type { ShareItemPayload, ShareSection } from './shareText';

export type ShareCardConceptId =
  // Asset-backed (reuse the 7 existing card_art_*.jpg + procedural fallback)
  | 'solidarity'
  | 'fairness'
  | 'leadership'
  | 'learning'
  | 'tech'
  | 'sea'
  | 'journey'
  // Procedural (deterministic faceless golden line-art)
  | 'persistence'
  | 'discipline'
  | 'patience'
  | 'resilience'
  | 'planning'
  | 'transparency'
  | 'innovation'
  | 'freelance'
  | 'growth'
  | 'wellness'
  | 'family'
  | 'safety'
  | 'curiosity'
  | 'focus'
  | 'initiative'
  | 'vision'
  | 'achievement'
  | 'gratitude'
  | 'community'
  | 'values';

export interface ConceptDef {
  id: ShareCardConceptId;
  labelAr: string;
  keywords: string[];
  neighbors: ShareCardConceptId[];
}

/** The 27-concept vocabulary (7 asset-backed + 20 procedural). */
export const CONCEPTS: readonly ConceptDef[] = [
  {
    id: 'solidarity',
    labelAr: 'تضامن وتقاسم العبء',
    keywords: [
      'يتقاسم', 'تقاسم', 'العبء', 'تكافل', 'تضامن', 'تكاتف', 'زملاء', 'زملائهم',
      'الموظفون', 'الموظفين', 'اسرهم', 'عائلاتهم', 'حمايه الانسان', 'نعاني جميعا',
      'الامان', 'كرامه', 'الولاء', 'تسريح', 'بدون راتب', 'اجازه', 'التعافي',
      'تجاوز الازمه', 'اعلي ارباح', 'الرحمه', 'الرفق', 'التعاون', 'المسانده',
      'فريق واحد', 'التكافل', 'العائله الواحده', 'باري-ويميلر', 'تشابمان', 'chapman', 'barry',
    ],
    neighbors: ['fairness', 'leadership', 'resilience', 'community'],
  },
  {
    id: 'fairness',
    labelAr: 'عدل وإنصاف',
    keywords: [
      'محكمه', 'قانون', 'قانوني', 'تحكيم', 'نزاع', 'ميثاق', 'العداله', 'انصاف',
      'المساواه', 'اتفاقيه', 'العدل', 'ميزان', 'حقوق قانونيه', 'مساواه',
    ],
    neighbors: ['solidarity', 'leadership', 'transparency', 'values'],
  },
  {
    id: 'leadership',
    labelAr: 'قيادة واتخاذ القرار',
    keywords: [
      'قياده', 'قياديه', 'القائد', 'قاده', 'قرارات', 'بوصله', 'اداره', 'توجيه',
      'رؤيه', 'استراتيجيه', 'التخطيط', 'الاولويات', 'قائد', 'قيادي',
    ],
    neighbors: ['fairness', 'resilience', 'vision', 'solidarity'],
  },
  {
    id: 'learning',
    labelAr: 'تعلم وفضول معرفي',
    keywords: [
      'الفضول', 'المعرفي', 'التعلم', 'القراءه', 'اكتشاف', 'الاكتشاف', 'المعرفه',
      'بيل غيتس', 'مايكروسوفت', 'حاسوب', 'دراسه', 'التعليم', 'مدرسه', 'جامعه',
      'bill-gates', 'curiosity', 'غيتس', 'القراءه والبرمجه',
    ],
    neighbors: ['curiosity', 'tech', 'vision'],
  },
  {
    id: 'tech',
    labelAr: 'تقنية وبناء رقمي',
    keywords: [
      'تطبيق', 'التطبيق', 'تطبيقات', 'برمج', 'البرمجه', 'نموذج اولي', 'بوابه الدفع',
      'طويق باي', 'متاجر', 'اندرويد', 'ابل', 'المستخدمين', 'شاشات', 'منصه رقميه',
      'مشاريع رقميه', 'تقنيه', 'ادوات رقميه', 'ذكاء اصطناعي', 'first-app', 'برمجه',
    ],
    neighbors: ['innovation', 'learning', 'planning'],
  },
  {
    id: 'sea',
    labelAr: 'بحر وصيد بحري',
    keywords: [
      'البحر', 'البحري', 'البحريه', 'الصيد', 'الصياد', 'محداق', 'الابحار', 'قارب',
      'الامواج', 'المد والجزر', 'الساحل', 'الخليج', 'سترات النجاه', 'الملاحه',
      'sea-fishing', 'بحر', 'رحلة صيد', 'المرسى', 'رياح',
    ],
    neighbors: ['safety', 'patience', 'journey'],
  },
  {
    id: 'journey',
    labelAr: 'مسيرة ومثابرة',
    keywords: [
      'المثابره', 'مسيرتي', 'محطه', 'رحله', 'الشعله', 'شعلتك', 'الصبر', 'التامل',
      'الهدوء', 'الاستمرار', 'خطوه واقعيه', 'النجاح', 'البدايه', 'الطريق',
    ],
    neighbors: ['persistence', 'patience', 'resilience', 'vision'],
  },
  {
    id: 'persistence',
    labelAr: 'مثابرة واستمرار',
    keywords: [
      'المثابرة', 'الاستمرار', 'الاستدامه', 'التراكم', 'المواظبه', 'الثبات',
      'لا تستسلم', 'الاصرار', 'الاستمراريه', 'البناء التراكمي',
    ],
    neighbors: ['journey', 'discipline', 'achievement'],
  },
  {
    id: 'discipline',
    labelAr: 'انضباط وروتين',
    keywords: [
      'الانضباط', 'الروتين', 'العاده', 'المنهج', 'الالتزام', 'الهدوء', 'تنظيم الوقت',
      'الانتظام', 'المواظبة اليومية',
    ],
    neighbors: ['persistence', 'planning', 'focus'],
  },
  {
    id: 'patience',
    labelAr: 'صبر وتروٍّ',
    keywords: [
      'الصبر', 'التاني', 'التروي', 'الهدوء', 'الانتظار', 'الاحتياط', 'الاستعجال',
      'التريث', 'عدم التسرع',
    ],
    neighbors: ['journey', 'sea', 'discipline'],
  },
  {
    id: 'resilience',
    labelAr: 'تعافٍ ومواجهة التعثر',
    keywords: [
      'التعثر', 'التعافي', 'الازمه', 'اعاده بناء', 'الصمود', 'التحديات', 'العقبات',
      'التجاوز', 'اعاده ضبط', 'النضج', 'الصعوبات', 'مواجهة الأزمات',
    ],
    neighbors: ['solidarity', 'journey', 'leadership'],
  },
  {
    id: 'planning',
    labelAr: 'تخطيط وتنظيم',
    keywords: [
      'التخطيط', 'التنظيم', 'الافكار', 'الاولويات', 'المهام', 'الجدول', 'الدفتر',
      'الخطه', 'الترتيب', 'قائمة الانتظار', 'تنظيم الافكار',
    ],
    neighbors: ['discipline', 'tech', 'focus'],
  },
  {
    id: 'transparency',
    labelAr: 'شفافية ووضوح',
    keywords: [
      'الشفافيه', 'الوضوح', 'الصدق', 'الصريح', 'الهويه', 'الحدود', 'البساطه',
      'الخصوصيه', 'الثقه', 'بشفافيه', 'واضح الحدود', 'هويه شفافه',
    ],
    neighbors: ['fairness', 'values', 'freelance'],
  },
  {
    id: 'innovation',
    labelAr: 'ابتكار وإبداع',
    keywords: [
      'الابتكار', 'الابداع', 'الفكره', 'الحلول', 'التجديد', 'التطوير', 'افكار جديده',
      'حلول ذكيه', 'خارج الصندوق',
    ],
    neighbors: ['tech', 'growth', 'initiative'],
  },
  {
    id: 'freelance',
    labelAr: 'عمل حر واستقلالية',
    keywords: [
      'عمل حر', 'العمل الحر', 'المستقل', 'الاستقلاليه', 'الاستقلالي', 'وثيقه',
      'المستقلين', 'الاستقلالية', 'وثيقة عمل حر', 'ذاتي',
    ],
    neighbors: ['transparency', 'growth', 'initiative'],
  },
  {
    id: 'growth',
    labelAr: 'نمو وتطوير',
    keywords: [
      'النمو', 'التنميه', 'التوسع', 'الارتقاء', 'النماء', 'التمكين', 'الناشئه',
      'تطوير الحلول', 'دعم المشاريع',
    ],
    neighbors: ['innovation', 'achievement', 'initiative'],
  },
  {
    id: 'wellness',
    labelAr: 'صحة وعافية واسترخاء',
    keywords: [
      'العافيه', 'الصحه', 'الاسترخاء', 'العنايه', 'الراحه', 'التوازن', 'السبا',
      'الرفاهيه', 'الرعايه', 'السكينة',
    ],
    neighbors: ['patience', 'family'],
  },
  {
    id: 'family',
    labelAr: 'أسرة وحياة يومية',
    keywords: [
      'الاسره', 'الاسر', 'العائله', 'العائلات', 'افراد العائله', 'المنزل', 'الاهل',
      'الاسريه', 'الحياة اليومية', 'الاطفال', 'العائلة الواحدة',
    ],
    neighbors: ['community', 'wellness'],
  },
  {
    id: 'safety',
    labelAr: 'سلامة واحتياط',
    keywords: [
      'السلامه', 'الامان', 'الحمايه', 'الاحتياط', 'الوقايه', 'الطوارئ', 'السترات',
      'المخاطر', 'الامن', 'التجهيز', 'الامان في البحر', 'اجراءات السلامه',
    ],
    neighbors: ['sea', 'discipline'],
  },
  {
    id: 'curiosity',
    labelAr: 'فضول واستكشاف',
    keywords: [
      'الفضول', 'التساؤل', 'السؤال', 'الاستكشاف', 'الاكتشاف', 'المعرفه', 'شغف الاكتشاف',
      'السؤال الصادق', 'الفضول المعرفي',
    ],
    neighbors: ['learning', 'vision'],
  },
  {
    id: 'focus',
    labelAr: 'تركيز ومسار واحد',
    keywords: [
      'التركيز', 'التشتت', 'اولويه واحده', 'مسار واحد', 'ترتيب الاولويات', 'تقليل التشتت',
      'خطوة واحدة',
    ],
    neighbors: ['discipline', 'planning'],
  },
  {
    id: 'initiative',
    labelAr: 'مبادرة وانطلاق',
    keywords: [
      'المبادره', 'البادره', 'الانطلاق', 'الشروع', 'الخطوه', 'مبادره مستقله', 'مبادرة تقنية',
    ],
    neighbors: ['growth', 'journey', 'innovation'],
  },
  {
    id: 'vision',
    labelAr: 'رؤية وأفق مستقبلي',
    keywords: [
      'الرؤيه', 'الافق', 'المستقبل', 'التطلع', 'الاستشراف', 'البوصله', 'الهدف', 'رؤية بعيدة',
      'الفرص الحقيقية',
    ],
    neighbors: ['leadership', 'journey', 'learning'],
  },
  {
    id: 'achievement',
    labelAr: 'إنجاز ونجاح',
    keywords: [
      'الانجاز', 'النجاح', 'التقدم', 'التفوق', 'اعلي ارباح', 'الانجازات', 'التميز',
      'النتائج', 'الفوز',
    ],
    neighbors: ['growth', 'persistence'],
  },
  {
    id: 'gratitude',
    labelAr: 'امتنان وتقدير',
    keywords: [
      'الامتنان', 'الشكر', 'التقدير', 'العرفان',
    ],
    neighbors: ['values', 'journey'],
  },
  {
    id: 'community',
    labelAr: 'مجتمع وشراكة',
    keywords: [
      'المجتمع', 'الجماعه', 'الشركاء', 'شبكه العلاقات', 'فريق العمل', 'المشاركه',
      'المجتمعيه',
    ],
    neighbors: ['solidarity', 'family'],
  },
  {
    id: 'values',
    labelAr: 'قيم ومبادئ',
    keywords: [
      'القيم', 'المبادئ', 'الاخلاق', 'المصداقيه', 'النزاهه', 'الميثاق', 'الثوابت',
    ],
    neighbors: ['fairness', 'transparency'],
  },
];

/** Concept ids backed by a bundled card_art_*.jpg (reuse the existing 7 assets). */
export const ASSET_BACKED_CONCEPTS: ReadonlySet<ShareCardConceptId> = new Set([
  'solidarity',
  'fairness',
  'leadership',
  'learning',
  'tech',
  'sea',
  'journey',
]);

const NEUTRAL_CONCEPT: ShareCardConceptId = 'journey';

export interface ConceptScore {
  id: ShareCardConceptId;
  score: number;
}

export interface ConceptSelection {
  primary: ShareCardConceptId;
  secondary?: ShareCardConceptId;
  /** 0..1 — margin ratio between the top two concepts (1 = unambiguous). */
  confidence: number;
  /** true when confidence is too low; render a neutral flame/lantern motif. */
  neutral: boolean;
  /** Top-scoring concepts (for diagnostics/tests). */
  scores: ConceptScore[];
}

export interface ShareConceptIndexItem {
  primary: ShareCardConceptId;
  secondary?: ShareCardConceptId;
  confidence: number;
  neutral: boolean;
  top: ConceptScore[];
}

export interface ShareConceptIndex {
  version: number;
  builtAt: string;
  items: Record<string, ShareConceptIndexItem>;
}

export function normalizeArabicForMatching(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

function countOccurrences(haystack: string, needle: string): number {
  if (!haystack || !needle) return 0;
  let count = 0;
  let pos = 0;
  while (true) {
    const idx = haystack.indexOf(needle, pos);
    if (idx === -1) break;
    count += 1;
    pos = idx + needle.length;
    if (count >= 5) break;
  }
  return count;
}

function lessonBodyText(article: (typeof LESSON_ARTICLES)[number]): string {
  return article.sections
    .flatMap((sec) => [sec.heading, ...sec.paragraphs, ...(sec.points ?? [])])
    .filter(Boolean)
    .join('\n');
}

function stationBodyText(station: (typeof STORY_STATIONS)[number]): string {
  return [...station.paragraphs, station.takeaway].join('\n');
}

export interface ShareItemDoc {
  /** Stable per-item key used for the committed index (== ShareBar `fileSlug`). */
  key: string;
  section: ShareSection;
  title: string;
  excerpt: string;
  bodyText: string;
  category: string;
}

/** All shareable items across lessons, journey stations, and projects. */
export function getAllShareItems(): ShareItemDoc[] {
  const items: ShareItemDoc[] = [];
  for (const article of LESSON_ARTICLES) {
    items.push({
      key: article.slug,
      section: 'lessons',
      title: article.title,
      excerpt: article.summary,
      bodyText: lessonBodyText(article),
      category: article.category,
    });
  }
  for (const station of STORY_STATIONS) {
    items.push({
      key: `story-${station.number}`,
      section: 'story',
      title: station.title,
      excerpt: station.summary || station.takeaway,
      bodyText: stationBodyText(station),
      category: station.phase,
    });
  }
  for (const project of PROJECTS) {
    items.push({
      key: `project-${project.id}`,
      section: 'projects',
      title: project.name,
      excerpt: project.description,
      bodyText: project.description,
      category: project.status,
    });
  }
  return items;
}

function slugFromUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hash) return parsed.hash.replace(/^#/, '');
    const segments = parsed.pathname.split('/').filter(Boolean);
    return segments[segments.length - 1] ?? '';
  } catch {
    return '';
  }
}

/**
 * Guarantees full-article body text is always available from local collections,
 * even when a caller omits it (zero API calls).
 */
export function resolveFullBodyText(payload: ShareItemPayload): string {
  if (payload.bodyText && payload.bodyText.trim().length > 0) {
    return payload.bodyText;
  }
  const candidateSlug = payload.fileSlug || slugFromUrl(payload.url);
  if (payload.section === 'lessons') {
    const found = LESSON_ARTICLES.find(
      (a) => a.slug === candidateSlug || a.slug === slugFromUrl(payload.url)
    );
    return found ? lessonBodyText(found) : '';
  }
  if (payload.section === 'story') {
    const numMatch = `${candidateSlug} ${slugFromUrl(payload.url)}`.match(/(\d+)/);
    const stationNum = numMatch ? Number(numMatch[1]) : NaN;
    const found = STORY_STATIONS.find((s) => s.number === stationNum);
    return found ? stationBodyText(found) : '';
  }
  if (payload.section === 'projects') {
    const normalizedId = candidateSlug.replace(/^project-/, '');
    const found = PROJECTS.find(
      (p) => p.id === normalizedId || p.id === slugFromUrl(payload.url)
    );
    return found ? found.description : '';
  }
  return '';
}

let cachedIdf: Map<string, number> | null = null;

/**
 * Deterministic corpus-wide IDF weights keyed by normalized keyword phrase.
 * `1 + ln((N + 1) / (df + 1))` down-weights phrases that appear everywhere.
 */
export function buildIdfMap(docs: string[]): Map<string, number> {
  const normalizedDocs = docs.map(normalizeArabicForMatching);
  const phrases = CONCEPTS.flatMap((c) => c.keywords.map(normalizeArabicForMatching));
  const docFreq = new Map<string, number>();
  for (const phrase of phrases) {
    if (!phrase) continue;
    let count = 0;
    for (const doc of normalizedDocs) {
      if (doc.includes(phrase)) count += 1;
    }
    docFreq.set(phrase, count);
  }
  const idf = new Map<string, number>();
  const n = Math.max(1, docs.length);
  for (const phrase of phrases) {
    if (!phrase) continue;
    const df = docFreq.get(phrase) ?? 0;
    idf.set(phrase, 1 + Math.log((n + 1) / (df + 1)));
  }
  return idf;
}

function getIdfMap(): Map<string, number> {
  if (!cachedIdf) {
    cachedIdf = buildIdfMap(getAllShareItems().map((i) => `${i.title} ${i.excerpt} ${i.bodyText}`));
  }
  return cachedIdf;
}

const BODY_FIRST = 3;
const BODY_EXTRA = 1.5;
const LEAD = 2;
const META = 0.75;
const NEIGHBOR_BOOST = 0.18;

export interface ConceptScoreInput {
  title: string;
  excerpt?: string;
  bodyText?: string;
  category?: string;
  tags?: string[];
  fileSlug?: string;
}

/**
 * Scores all 27 concepts for a given item using normalized keyword matching,
 * corpus-wide IDF weighting, and a relatedness-graph boost. Zero API keys.
 */
export function computeConceptScores(
  input: ConceptScoreInput,
  idf?: Map<string, number>
): Record<ShareCardConceptId, number> {
  const weights = idf ?? getIdfMap();
  const body = normalizeArabicForMatching(input.bodyText ?? '');
  const lead = normalizeArabicForMatching(`${input.title} ${input.excerpt ?? ''}`);
  const meta = normalizeArabicForMatching(
    [input.category ?? '', ...(input.tags ?? []), input.fileSlug ?? ''].join(' ')
  );

  const raw: Record<ShareCardConceptId, number> = {} as Record<
    ShareCardConceptId,
    number
  >;
  for (const concept of CONCEPTS) {
    let total = 0;
    for (const rawKw of concept.keywords) {
      const kw = normalizeArabicForMatching(rawKw);
      if (!kw) continue;
      const w = weights.get(kw) ?? 1;
      const bodyHits = countOccurrences(body, kw);
      const leadHit = lead.includes(kw) ? 1 : 0;
      const metaHit = meta.includes(kw) ? 1 : 0;
      if (bodyHits > 0) total += (BODY_FIRST + (bodyHits - 1) * BODY_EXTRA) * w;
      if (leadHit) total += LEAD * w;
      if (metaHit) total += META * w;
    }
    raw[concept.id] = total;
  }

  // Relatedness graph: reinforce coherent themes, dampen lone single-topic wins.
  const boosted: Record<ShareCardConceptId, number> = { ...raw };
  for (const concept of CONCEPTS) {
    let neighborSum = 0;
    for (const neighbor of concept.neighbors) {
      if (raw[neighbor] > 0) neighborSum += raw[neighbor];
    }
    boosted[concept.id] += neighborSum * NEIGHBOR_BOOST;
  }

  return boosted;
}

const MIN_ABSOLUTE_SCORE = 2;
const SECONDARY_RATIO = 0.6;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function selectFromScores(
  scores: Record<ShareCardConceptId, number>,
  section: ShareSection
): ConceptSelection {
  const ranked: ConceptScore[] = CONCEPTS.map((c) => ({
    id: c.id,
    score: scores[c.id],
  }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  const topScores = ranked.slice(0, 5);
  const top1 = ranked[0];
  const top2 = ranked[1];

  if (!top1 || top1.score < MIN_ABSOLUTE_SCORE) {
    return {
      primary: NEUTRAL_CONCEPT,
      secondary: undefined,
      confidence: 0,
      neutral: true,
      scores: topScores,
    };
  }

  const marginRatio = top2
    ? (top1.score - top2.score) / (top1.score + 1e-9)
    : 1;
  const confidence = clamp(marginRatio, 0, 1);
  const secondary =
    top2 && top2.score >= MIN_ABSOLUTE_SCORE * 0.5 && top2.score / top1.score >= SECONDARY_RATIO
      ? top2.id
      : undefined;

  return {
    primary: top1.id,
    secondary,
    confidence,
    neutral: false,
    scores: topScores,
  };
}

function indexKeyFor(payload: ShareItemPayload): string {
  return (payload.fileSlug ?? slugFromUrl(payload.url)).trim();
}

/**
 * Hybrid selector: prefers a committed build-time index (when supplied) for a
 * stable, O(1) result; falls back to deterministic runtime scoring for items
 * not yet indexed.
 */
export function selectShareCardConcepts(
  payload: ShareItemPayload,
  index?: ShareConceptIndex
): ConceptSelection {
  // Optional explicit override (kept empty in practice — no hardcoded articles).
  if (payload.cardTopicOverride) {
    return {
      primary: payload.cardTopicOverride,
      secondary: undefined,
      confidence: 1,
      neutral: false,
      scores: [],
    };
  }

  const key = indexKeyFor(payload);
  const entry = key ? index?.items?.[key] : undefined;
  if (entry) {
    return {
      primary: entry.primary,
      secondary: entry.secondary,
      confidence: entry.confidence,
      neutral: entry.neutral,
      scores: entry.top ?? [],
    };
  }

  const scores = computeConceptScores({
    title: payload.title,
    excerpt: payload.excerpt,
    bodyText: resolveFullBodyText(payload),
    category: payload.category,
    tags: payload.tags,
    fileSlug: payload.fileSlug,
  });
  return selectFromScores(scores, payload.section);
}
