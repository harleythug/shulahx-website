import { SITE_INFO } from '../siteConfig';
import { SECTION_SHARE_META, type ShareItemPayload } from './shareText';

const CARD_SIZE = 1080;
const FONT_FAMILY = '"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';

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

  // Soft warm glow behind flame
  const glow = ctx.createRadialGradient(0, 4, 4, 0, 4, 52);
  glow.addColorStop(0, 'rgba(229, 169, 60, 0.34)');
  glow.addColorStop(1, 'rgba(229, 169, 60, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 4, 52, 0, Math.PI * 2);
  ctx.fill();

  // Outer gold flame
  const outerGrad = ctx.createLinearGradient(0, -34, 0, 32);
  outerGrad.addColorStop(0, '#F7D17A');
  outerGrad.addColorStop(0.55, '#E5A93C');
  outerGrad.addColorStop(1, '#B87A18');
  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.bezierCurveTo(18, -14, 28, 2, 24, 18);
  ctx.bezierCurveTo(21, 29, 11, 34, 0, 34);
  ctx.bezierCurveTo(-11, 34, -21, 29, -24, 18);
  ctx.bezierCurveTo(-28, 2, -16, -12, -4, -24);
  ctx.bezierCurveTo(-3, -17, -6, -11, -1, -8);
  ctx.bezierCurveTo(-2, -18, -2, -26, 0, -34);
  ctx.closePath();
  ctx.fill();

  // Inner bright core
  const innerGrad = ctx.createLinearGradient(0, -8, 0, 26);
  innerGrad.addColorStop(0, '#FFF5D6');
  innerGrad.addColorStop(1, '#F3C15A');
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.bezierCurveTo(10, 4, 13, 14, 10, 21);
  ctx.bezierCurveTo(8, 26, 4, 28, 0, 28);
  ctx.bezierCurveTo(-4, 28, -8, 26, -10, 21);
  ctx.bezierCurveTo(-13, 14, -10, 4, 0, -6);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function wrapRtlLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (words.length === 0) return [];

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
        lines.push(
          clipped.length < remaining.length ? `${clipped}…` : clipped
        );
        return lines;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  return lines;
}

export async function generateInstagramCardCanvas(
  payload: ShareItemPayload
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system Arabic font
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = CARD_SIZE;
  canvas.height = CARD_SIZE;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  const meta = SECTION_SHARE_META[payload.section];

  // 1. Dark editorial background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, CARD_SIZE, CARD_SIZE);
  bgGrad.addColorStop(0, '#16181D');
  bgGrad.addColorStop(0.55, '#1B1F27');
  bgGrad.addColorStop(1, '#121419');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CARD_SIZE, CARD_SIZE);

  // Subtle ambient gold radial glow in upper-right
  const ambientGlow = ctx.createRadialGradient(840, 210, 20, 840, 210, 520);
  ambientGlow.addColorStop(0, 'rgba(229, 169, 60, 0.14)');
  ambientGlow.addColorStop(0.55, 'rgba(229, 169, 60, 0.04)');
  ambientGlow.addColorStop(1, 'rgba(229, 169, 60, 0)');
  ctx.fillStyle = ambientGlow;
  ctx.fillRect(0, 0, CARD_SIZE, CARD_SIZE);

  // 2. Outer dark-gold editorial frame
  drawRoundedRect(ctx, 44, 44, CARD_SIZE - 88, CARD_SIZE - 88, 28);
  ctx.fillStyle = 'rgba(34, 38, 47, 0.58)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(218, 165, 58, 0.38)';
  ctx.stroke();

  // Inner subtle corner accent line at top
  const topAccent = ctx.createLinearGradient(96, 0, CARD_SIZE - 96, 0);
  topAccent.addColorStop(0, 'rgba(229, 169, 60, 0.08)');
  topAccent.addColorStop(0.5, 'rgba(229, 169, 60, 0.55)');
  topAccent.addColorStop(1, 'rgba(229, 169, 60, 0.15)');
  ctx.fillStyle = topAccent;
  ctx.fillRect(96, 44, CARD_SIZE - 192, 4);

  // 3. Top Header: Flame motif + Brand + Motto (Right), Section badge (Left)
  const rightEdge = CARD_SIZE - 104;
  const leftEdge = 104;

  // Flame badge container on top right
  drawRoundedRect(ctx, rightEdge - 86, 102, 86, 86, 18);
  ctx.fillStyle = '#16181D';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(218, 165, 58, 0.45)';
  ctx.stroke();
  drawFlameMotif(ctx, rightEdge - 43, 145, 0.92);

  // Brand name & motto
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';

  ctx.font = `700 40px ${FONT_FAMILY}`;
  ctx.fillStyle = '#E5A93C';
  ctx.fillText(SITE_INFO.brandName, rightEdge - 108, 142);

  ctx.font = `500 24px ${FONT_FAMILY}`;
  ctx.fillStyle = '#B8BDC7';
  ctx.fillText(SITE_INFO.motto, rightEdge - 108, 178);

  // Section badge on top left
  const badgeLabel =
    payload.category && payload.category !== meta.label
      ? `${meta.label} · ${payload.category}`
      : meta.label;
  ctx.font = `600 22px ${FONT_FAMILY}`;
  const clippedBadge =
    badgeLabel.length > 34 ? `${badgeLabel.slice(0, 33).trimEnd()}…` : badgeLabel;
  const badgeMetrics = ctx.measureText(clippedBadge);
  const badgeWidth = Math.min(badgeMetrics.width + 44, 420);
  const badgeHeight = 48;

  drawRoundedRect(ctx, leftEdge, 118, badgeWidth, badgeHeight, 12);
  ctx.fillStyle = 'rgba(229, 169, 60, 0.12)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(229, 169, 60, 0.35)';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#E5A93C';
  ctx.fillText(clippedBadge, leftEdge + badgeWidth / 2, 118 + badgeHeight / 2 + 2);

  // Header separator
  ctx.strokeStyle = 'rgba(218, 165, 58, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftEdge, 232);
  ctx.lineTo(rightEdge, 232);
  ctx.stroke();

  // 4. Main Wrapped RTL Title
  const contentWidth = rightEdge - leftEdge;
  const titleFontSize = payload.title.length > 52 ? 50 : 58;
  const titleLineHeight = Math.round(titleFontSize * 1.48);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.font = `700 ${titleFontSize}px ${FONT_FAMILY}`;
  ctx.fillStyle = '#F3F4F6';

  const titleLines = wrapRtlLines(ctx, payload.title, contentWidth, 3);
  let cursorY = 290;
  for (const line of titleLines) {
    ctx.fillText(line, rightEdge, cursorY);
    cursorY += titleLineHeight;
  }

  // Gold accent bar between title and excerpt
  cursorY += 20;
  ctx.fillStyle = '#E5A93C';
  drawRoundedRect(ctx, rightEdge - 110, cursorY, 110, 6, 3);
  ctx.fill();
  cursorY += 44;

  // 5. Short RTL Excerpt
  const cleanExcerpt = payload.excerpt.replace(/\s+/g, ' ').trim();
  if (cleanExcerpt) {
    ctx.font = `400 32px ${FONT_FAMILY}`;
    ctx.fillStyle = '#C9CFD9';
    const excerptLines = wrapRtlLines(ctx, cleanExcerpt, contentWidth, 5);
    const excerptLineHeight = 56;
    for (const line of excerptLines) {
      if (cursorY + excerptLineHeight > 875) break;
      ctx.fillText(line, rightEdge, cursorY);
      cursorY += excerptLineHeight;
    }
  }

  // 6. Footer Bar (shulahx.com + brand motto)
  const footerLineY = 906;
  ctx.strokeStyle = 'rgba(218, 165, 58, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftEdge, footerLineY);
  ctx.lineTo(rightEdge, footerLineY);
  ctx.stroke();

  ctx.textBaseline = 'middle';
  const footerMidY = 964;

  // Right footer: Arabic brand + motto
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `600 26px ${FONT_FAMILY}`;
  ctx.fillStyle = '#B8BDC7';
  ctx.fillText(`${SITE_INFO.brandName} · ${SITE_INFO.motto}`, rightEdge, footerMidY);

  // Left footer: shulahx.com domain
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = `700 30px "IBM Plex Mono", monospace`;
  ctx.fillStyle = '#E5A93C';
  ctx.fillText(SITE_INFO.domain, leftEdge, footerMidY);

  return canvas;
}

export async function downloadInstagramCard(
  payload: ShareItemPayload
): Promise<boolean> {
  const canvas = await generateInstagramCardCanvas(payload);
  const safeSlug = (payload.fileSlug || 'card')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const filename = `shulahx-${safeSlug || 'instagram'}.png`;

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
