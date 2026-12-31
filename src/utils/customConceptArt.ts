/**
 * Reusable concept-keyed custom artwork registry for share cards.
 *
 * - Keyed strictly by semantic concept (`ShareCardConceptId`), never hardcoded
 *   to an individual article slug.
 * - Curated assets must be Sharia-safe, faceless golden line-art/silhouettes on
 *   a dark background matching the unified card identity.
 * - Any concept without a custom entry (or if an asset fails to load) falls back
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

export const CUSTOM_CONCEPT_ARTWORK: Partial<
  Record<ShareCardConceptId, CustomConceptArtwork>
> = {
  solidarity: {
    src: '/assets/aistudio/image_488f7e22.png',
    blendMode: 'lighten',
    widthRatio: 0.94,
  },
};

export function getCustomConceptArtwork(
  conceptId: ShareCardConceptId
): CustomConceptArtwork | undefined {
  return CUSTOM_CONCEPT_ARTWORK[conceptId];
}
