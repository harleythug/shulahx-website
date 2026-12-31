import {
  getSortedLessons,
  LESSON_ARTICLES,
  PROJECTS,
  STORY_STATIONS,
} from '../data/content';
import { SITE_INFO } from '../siteConfig';
import {
  getLessonUrl,
  getProjectUrl,
  getStoryStationUrl,
  RSS_FEED_URL,
} from './siteUrls';

const UNDATED_ANCHOR_DATE = '2026-12-17';

interface RssEntry {
  title: string;
  link: string;
  guid: string;
  description: string;
  categories: string[];
  pubDate: Date;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseAnchorDate(dateStr?: string, minuteOffset = 0): Date {
  const isoDate = dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
    ? dateStr
    : UNDATED_ANCHOR_DATE;
  const base = new Date(`${isoDate}T09:00:00Z`);
  return new Date(base.getTime() + minuteOffset * 60_000);
}

export function generateRssXml(): string {
  const lessons = getSortedLessons(LESSON_ARTICLES);
  const stations = [...STORY_STATIONS].sort((a, b) => b.number - a.number);

  const entries: RssEntry[] = [];

  // 1. Lessons & Articles
  lessons.forEach((article, idx) => {
    const url = getLessonUrl(article.slug);
    const categories =
      article.category && article.category !== 'الدروس والمقالات'
        ? ['الدروس والمقالات', article.category]
        : ['الدروس والمقالات'];
    entries.push({
      title: article.title,
      link: url,
      guid: url,
      description: article.summary.trim(),
      categories,
      pubDate: parseAnchorDate(article.publishedAt, lessons.length - idx),
    });
  });

  // 2. Journey Stations
  stations.forEach((station) => {
    const url = getStoryStationUrl(station.number);
    const shortDesc =
      station.summary.trim() ||
      station.takeaway.trim() ||
      station.paragraphs[0]?.slice(0, 180) ||
      station.title;
    entries.push({
      title: `المحطة ${station.number}: ${station.title}`,
      link: url,
      guid: url,
      description: shortDesc,
      categories: ['مسيرتي', station.phase],
      pubDate: parseAnchorDate(undefined, station.number),
    });
  });

  // 3. Projects
  PROJECTS.forEach((project, idx) => {
    const url = getProjectUrl(project.id);
    entries.push({
      title: project.name,
      link: url,
      guid: url,
      description: project.description.trim(),
      categories: ['المشاريع', project.status],
      pubDate: parseAnchorDate(undefined, PROJECTS.length - idx),
    });
  });

  // Sort newest first by RFC-822 pubDate
  entries.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  const lastBuildDate = (entries[0]?.pubDate ?? parseAnchorDate()).toUTCString();

  const itemsXml = entries
    .map((entry) => {
      const categoryTags = entry.categories
        .map((cat) => `      <category>${escapeXml(cat)}</category>`)
        .join('\n');

      return [
        '    <item>',
        `      <title>${escapeXml(entry.title)}</title>`,
        `      <link>${escapeXml(entry.link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(entry.guid)}</guid>`,
        `      <description>${escapeXml(entry.description)}</description>`,
        categoryTags,
        `      <pubDate>${entry.pubDate.toUTCString()}</pubDate>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xml:lang="ar">',
    '  <channel>',
    `    <title>${escapeXml(`${SITE_INFO.brandName} — ${SITE_INFO.motto}`)}</title>`,
    `    <link>${escapeXml(SITE_INFO.url)}</link>`,
    `    <description>${escapeXml(
      'موقع شخصي عربي مستقل للتوثيق ومشاركة الدروس العملية، محطات مسيرتي، والمشاريع الرقمية المستقلة.'
    )}</description>`,
    '    <language>ar-SA</language>',
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(RSS_FEED_URL)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
