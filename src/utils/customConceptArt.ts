/**
 * Reusable custom artwork registry for share cards.
 *
 * - Supports concept-keyed artwork (`CUSTOM_CONCEPT_ARTWORK`) and optional
 *   explicit slug overrides (`CUSTOM_SLUG_ARTWORK`) when an article has
 *   dedicated curated art.
 * - Curated assets must be Sharia-safe, faceless golden line-art/silhouettes on
 *   a dark background matching the unified card identity.
 * - Any item without a custom entry (or if an asset fails to load) falls back
 *   automatically to deterministic procedural line-art in `src/utils/conceptArt.ts`.
 */

import type { ShareCardConceptId } from './shareConcepts';

export interface CustomConceptArtwork {
  /** Local static asset path served from `public/`. */
  src: string;
  /**
   * Canvas composite mode used to blend dark-ground golden line-art seamlessly
   * over `CARD_BG` without a visible box or border. Defaults to `'lighten'`.
   */
  blendMode?: GlobalCompositeOperation;
  /** Target width fill ratio within the left artwork zone (default `0.94`). */
  widthRatio?: number;
}

const CURIOSITY_ARTWORK: CustomConceptArtwork = {
  src: '/assets/aistudio/image_4ff41c46.png',
  blendMode: 'lighten',
  widthRatio: 0.98,
};

const SUSPENDED_GIVING_ARTWORK: CustomConceptArtwork = {
  src: '/assets/aistudio/image_8e201a10.png',
  blendMode: 'lighten',
  widthRatio: 0.96,
};

export const CUSTOM_CONCEPT_ARTWORK: Partial<
  Record<ShareCardConceptId, CustomConceptArtwork>
> = {
  solidarity: {
    src: '/assets/aistudio/image_488f7e22.png',
    blendMode: 'lighten',
    widthRatio: 0.94,
  },
  curiosity: CURIOSITY_ARTWORK,
};

export const CUSTOM_SLUG_ARTWORK: Record<string, CustomConceptArtwork> = {
  'curiosity-builds-future-bill-gates': CURIOSITY_ARTWORK,
  'how-curiosity-shapes-the-future-bill-gates': CURIOSITY_ARTWORK,
  'bill-gates-curiosity': CURIOSITY_ARTWORK,
  'suspended-giving-kindness': SUSPENDED_GIVING_ARTWORK,
  'suspended-coffee-bills-of-kindness': SUSPENDED_GIVING_ARTWORK,
};

export function getCustomConceptArtwork(
  conceptId: ShareCardConceptId,
  fileSlug?: string
): CustomConceptArtwork | undefined {
  const normalizedSlug = fileSlug?.trim().toLowerCase();
  if (normalizedSlug && CUSTOM_SLUG_ARTWORK[normalizedSlug]) {
    return CUSTOM_SLUG_ARTWORK[normalizedSlug];
  }
  return CUSTOM_CONCEPT_ARTWORK[conceptId];
}
