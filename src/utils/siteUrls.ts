import { SITE_INFO } from '../siteConfig';

export const SITE_ORIGIN = SITE_INFO.url.replace(/\/+$/, '');
export const RSS_FEED_URL = `${SITE_ORIGIN}/rss.xml`;

export function buildCanonicalUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function getLessonUrl(slug: string): string {
  return `${SITE_ORIGIN}/lessons/${slug}`;
}

export function getStoryStationUrl(stationNumber: number): string {
  return `${SITE_ORIGIN}/story/${stationNumber}`;
}

export function getProjectUrl(projectId: string): string {
  return `${SITE_ORIGIN}/projects#${projectId}`;
}
