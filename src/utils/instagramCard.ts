import QRCode from 'qrcode';
import { SITE_INFO } from '../siteConfig';
import {
  selectShareCardConcepts,
  type ShareCardConceptId,
  type ShareConceptIndex,
} from './shareConcepts';
import { drawConceptAccent, drawProceduralConcept } from './conceptArt';
import {
  getCustomConceptArtwork,
  type CustomConceptArtwork,
} from './customConceptArt';
import type { ShareItemPayload } from './shareText';
import shareConceptsIndex from '../generated/shareConcepts.json';

export type ShareCardVariant =
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'whatsapp'
  | 'x';
type ShareCardFormat = 'square' | 'landscape';

const SHARE_CONCEPTS_INDEX = shareConceptsIndex as ShareConceptIndex;

const CARD_BG = '#16181D';
const CARD_GOLD = '#E5A93C';
const FONT_FAMILY = '"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';

// Concept artwork resolves via src/utils/shareConcepts.ts:
// 1. Check concept-keyed custom artwork registry (src/utils/customConceptArt.ts).
// 2. Automatically fall back to procedural golden line-art (src/utils/conceptArt.ts).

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

function loadArtworkImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    // Only request anonymous CORS for true external origins; setting crossOrigin
    // on same-origin local assets strips session cookies in authenticated previews.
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

/**
 * Draws a curated dark-ground golden line-art/silhouette image seamlessly on the
 * left artwork zone without any frame or border, using `lighten` blending by
 * default so dark pixels dissolve cleanly into `CARD_BG`.
 */
function drawCustomConceptArtwork(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  artwork: CustomConceptArtwork,
  zoneWidth: number,
  zoneHeight: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, zoneWidth, zoneHeight);
  ctx.clip();

  const maxW = zoneWidth * (artwork.widthRatio ?? 0.94);
  const maxH = zoneHeight * 0.88;
  const scale = Math.min(
    maxW / Math.max(1, img.naturalWidth),
    maxH / Math.max(1, img.naturalHeight)
  );
  const drawW = Math.round(img.naturalWidth * scale);
  const drawH = Math.round(img.naturalHeight * scale);
  const drawX = Math.round((zoneWidth - drawW) * 0.36);
  const drawY = Math.round((zoneHeight - drawH) * 0.5);

  // Subtle warm ambient backdrop behind the emblem, matching procedural concepts.
  const cx = drawX + drawW * 0.5;
  const cy = drawY + drawH * 0.45;
  const ambient = ctx.createRadialGradient(
    cx,
    cy,
    Math.min(drawW, drawH) * 0.08,
    cx,
    cy,
    Math.max(drawW, drawH) * 0.62
  );
  ambient.addColorStop(0, 'rgba(229, 169, 60, 0.16)');
  ambient.addColorStop(0.6, 'rgba(229, 169, 60, 0.04)');
  ambient.addColorStop(1, 'rgba(22, 24, 29, 0)');
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, zoneWidth, zoneHeight);

  // Seamless borderless blend over CARD_BG.
  ctx.globalCompositeOperation = artwork.blendMode ?? 'lighten';
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.globalCompositeOperation = 'source-over';

  // Soft top/bottom edge feather in case an asset approaches the top or bottom edge.
  const edgeFeather = Math.max(24, Math.round(zoneHeight * 0.08));
  const topFade = ctx.createLinearGradient(0, 0, 0, edgeFeather);
  topFade.addColorStop(0, CARD_BG);
  topFade.addColorStop(1, 'rgba(22, 24, 29, 0)');
  ctx.fillStyle = topFade;
  ctx.fillRect(0, 0, zoneWidth, edgeFeather);

  const bottomFade = ctx.createLinearGradient(
    0,
    zoneHeight - edgeFeather,
    0,
    zoneHeight
  );
  bottomFade.addColorStop(0, 'rgba(22, 24, 29, 0)');
  bottomFade.addColorStop(1, CARD_BG);
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, zoneHeight - edgeFeather, zoneWidth, edgeFeather);

  ctx.restore();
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

  // 2. LEFT: Custom concept artwork (if registered & loaded) with automatic
  //    fallback to procedural faceless golden line-art.
  const selection = selectShareCardConcepts(payload, SHARE_CONCEPTS_INDEX);
  const primaryConcept: ShareCardConceptId = selection.neutral
    ? 'journey'
    : selection.primary;

  const customArtwork = getCustomConceptArtwork(
    primaryConcept,
    payload.fileSlug
  );
  const customImage = customArtwork
    ? await loadArtworkImage(customArtwork.src)
    : null;
  const renderedCustomArtwork = Boolean(customArtwork && customImage);

  if (customArtwork && customImage) {
    drawCustomConceptArtwork(
      ctx,
      customImage,
      customArtwork,
      g.imageWidth,
      g.height
    );
  } else {
    drawProceduralConcept(ctx, primaryConcept, g.imageWidth, g.height);
  }

  // Seamless borderless horizontal feather into solid CARD_BG before the QR quiet margin.
  const fadeStartX = Math.round(g.imageWidth * 0.72);
  const rightFade = ctx.createLinearGradient(fadeStartX, 0, g.imageFadeEndX, 0);
  rightFade.addColorStop(0, 'rgba(22, 24, 29, 0)');
  rightFade.addColorStop(1, CARD_BG);
  ctx.fillStyle = rightFade;
  ctx.fillRect(fadeStartX, 0, g.imageWidth - fadeStartX, g.height);

  // Optional secondary-concept accent (subdued emblem) when two concepts are close.
  if (!renderedCustomArtwork && !selection.neutral && selection.secondary) {
    drawConceptAccent(
      ctx,
      selection.secondary,
      Math.round(g.imageWidth * 0.5),
      g.height - 76,
      92
    );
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
