const READ_ARTICLES_STORAGE_KEY = 'shulahx_read_articles';

export function getReadArticleSlugs(): Set<string> {
  try {
    const raw = window.localStorage.getItem(READ_ARTICLES_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((item): item is string => typeof item === 'string')
    );
  } catch {
    return new Set();
  }
}

export function markArticleAsRead(slug: string): Set<string> {
  const updated = getReadArticleSlugs();
  if (!slug || updated.has(slug)) return updated;
  updated.add(slug);
  try {
    window.localStorage.setItem(
      READ_ARTICLES_STORAGE_KEY,
      JSON.stringify(Array.from(updated))
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
  return updated;
}
