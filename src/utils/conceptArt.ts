/**
 * Deterministic, Sharia-safe procedural golden line-art for share cards.
 *
 * Every motif is pure geometric line-art / silhouette — zero faces, zero facial
 * features, zero explicit anatomy or living-being details. Used for the 20
 * procedural concepts and as the on-canvas fallback for the 7 asset-backed
 * concepts, plus small "accent" emblems for secondary meaning.
 */

import type { ShareCardConceptId } from './shareConcepts';

export const CONCEPT_ART_GOLD = '#E5A93C';

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/** Golden flame motif (also reused as the brand lockup emblem). */
export function drawFlameMotif(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale = 1
): void {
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
  outerGrad.addColorStop(0.55, CONCEPT_ART_GOLD);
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

/**
 * Draws a concept's full geometry centered at (0,0) within a ~[-170,170] box.
 * Pure stroke/fill line-art — no living beings.
 */
function drawConceptMotif(ctx: CanvasRenderingContext2D, id: ShareCardConceptId): void {
  if (id === 'solidarity') {
    const dawnGlow = ctx.createRadialGradient(0, -14, 12, 0, -14, 148);
    dawnGlow.addColorStop(0, 'rgba(247, 209, 122, 0.52)');
    dawnGlow.addColorStop(0.45, 'rgba(229, 169, 60, 0.16)');
    dawnGlow.addColorStop(1, 'rgba(22, 24, 29, 0)');
    ctx.fillStyle = dawnGlow;
    ctx.beginPath();
    ctx.arc(0, -14, 148, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(229, 169, 60, 0.55)';
    for (let i = 0; i < 9; i++) {
      const angle = -Math.PI * 0.85 + (i * Math.PI * 0.85) / 8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 52, -14 + Math.sin(angle) * 52);
      ctx.lineTo(Math.cos(angle) * 142, -14 + Math.sin(angle) * 142);
      ctx.stroke();
    }
    ctx.strokeStyle = CONCEPT_ART_GOLD;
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
    ctx.lineWidth = 2.6;
    for (const offset of [0, 14, 28]) {
      ctx.beginPath();
      ctx.moveTo(-110, 4 + offset);
      ctx.quadraticCurveTo(0, 74 + offset, 110, 4 + offset);
      ctx.stroke();
    }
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
    return;
  }

  if (id === 'fairness') {
    ctx.lineWidth = 2.6;
    ctx.strokeRect(-116, -138, 232, 16);
    ctx.beginPath();
    ctx.moveTo(-124, -146);
    ctx.lineTo(124, -146);
    ctx.stroke();
    for (const px of [-104, -12, 80]) {
      ctx.strokeRect(px, -36, 24, 164);
      ctx.strokeRect(px - 6, -46, 36, 10);
      ctx.strokeRect(px - 6, 128, 36, 12);
    }
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-92, -46);
    ctx.quadraticCurveTo(-92, -118, -46, -122);
    ctx.quadraticCurveTo(0, -118, 0, -46);
    ctx.moveTo(0, -46);
    ctx.quadraticCurveTo(0, -118, 46, -122);
    ctx.quadraticCurveTo(92, -118, 92, -46);
    ctx.stroke();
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
    ctx.lineWidth = 2;
    for (const mx of [-52, 52]) {
      ctx.beginPath();
      ctx.arc(mx, 96, 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(mx, 96, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    return;
  }

  if (id === 'leadership') {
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
    ctx.beginPath();
    ctx.moveTo(0, -166);
    ctx.lineTo(0, -148);
    ctx.moveTo(-24, -128);
    ctx.lineTo(0, -148);
    ctx.lineTo(24, -128);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = 'rgba(247, 209, 122, 0.85)';
    roundedRect(ctx, -8, -122, 16, 22, 6);
    ctx.fill();
    ctx.strokeRect(-18, -128, 36, 30);
    ctx.strokeRect(-28, -98, 56, 12);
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
    ctx.fillStyle = CONCEPT_ART_GOLD;
    return;
  }

  if (id === 'sea') {
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -64, 82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -64, 68, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 78 : 52;
      const side = i % 2 === 0 ? 11 : 7;
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(Math.cos(angle - 0.25) * side, -64 + Math.sin(angle - 0.25) * side);
      ctx.lineTo(Math.cos(angle) * len, -64 + Math.sin(angle) * len);
      ctx.lineTo(Math.cos(angle + 0.25) * side, -64 + Math.sin(angle + 0.25) * side);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-78, 66);
    ctx.quadraticCurveTo(0, 76, 78, 58);
    ctx.lineTo(62, 92);
    ctx.lineTo(-62, 92);
    ctx.closePath();
    ctx.stroke();
    ctx.lineWidth = 1.9;
    for (let row = 0; row < 5; row++) {
      const wy = 104 + row * 18;
      const span = 108 - row * 14;
      ctx.beginPath();
      ctx.moveTo(-span, wy);
      ctx.bezierCurveTo(-span * 0.45, wy - 10, span * 0.1, wy + 10, span, wy);
      ctx.stroke();
    }
    return;
  }

  if (id === 'learning') {
    ctx.lineWidth = 2.4;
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
    ctx.fillStyle = CONCEPT_ART_GOLD;
    for (const [sx, sy, sr] of stars) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (id === 'tech') {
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
    ctx.lineWidth = 1.8;
    const traces: Array<Array<[number, number]>> = [
      [[-12, -90], [-12, -142]],
      [[24, -70], [24, -122], [62, -148]],
      [[-70, -56], [-102, -74], [-102, -118]],
      [[22, 86], [22, 138]],
    ];
    ctx.fillStyle = CONCEPT_ART_GOLD;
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
    return;
  }

  if (id === 'journey') {
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, -158, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-54, -120);
    ctx.quadraticCurveTo(0, -146, 54, -120);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeRect(-44, -120, 88, 32);
    ctx.beginPath();
    ctx.moveTo(-48, -88);
    ctx.bezierCurveTo(-78, -22, -74, 52, -46, 94);
    ctx.lineTo(46, 94);
    ctx.bezierCurveTo(74, 52, 78, -22, 48, -88);
    ctx.closePath();
    ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-44, -104);
    ctx.bezierCurveTo(-102, -104, -102, 112, -56, 112);
    ctx.moveTo(44, -104);
    ctx.bezierCurveTo(102, -104, 102, 112, 56, 112);
    ctx.stroke();
    ctx.lineWidth = 2.8;
    ctx.strokeRect(-58, 94, 116, 26);
    ctx.beginPath();
    ctx.moveTo(-74, 120);
    ctx.lineTo(74, 120);
    ctx.lineTo(84, 146);
    ctx.lineTo(-84, 146);
    ctx.closePath();
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-46, 92);
    ctx.lineTo(-10, 38);
    ctx.lineTo(16, 58);
    ctx.lineTo(52, 8);
    ctx.lineTo(46, 92);
    ctx.stroke();
    drawFlameMotif(ctx, 0, -4, 1.05);
    return;
  }

  if (id === 'persistence') {
    // Ascending steady steps with a small flame above.
    ctx.lineWidth = 2.6;
    const steps = [
      { x: -116, y: 104, w: 76 },
      { x: -24, y: 62, w: 76 },
      { x: 68, y: 20, w: 76 },
    ];
    for (const s of steps) {
      ctx.strokeRect(s.x, s.y, s.w, 26);
      ctx.beginPath();
      ctx.moveTo(s.x, s.y + 26);
      ctx.lineTo(s.x - 20, s.y + 26);
      ctx.stroke();
    }
    drawFlameMotif(ctx, 106, -30, 0.9);
    return;
  }

  if (id === 'discipline') {
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-130, 130);
    ctx.lineTo(130, 130);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const x = -110 + i * 42;
      ctx.beginPath();
      ctx.moveTo(x, 128);
      ctx.lineTo(x, -90);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, -90, 8, 0, Math.PI * 2);
      ctx.stroke();
    }
    return;
  }

  if (id === 'patience') {
    ctx.lineWidth = 2.2;
    for (const r of [34, 62, 92, 122]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -176);
    ctx.lineTo(0, 176);
    ctx.moveTo(-176, 0);
    ctx.lineTo(176, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (id === 'resilience') {
    const dawnGlow = ctx.createRadialGradient(0, -20, 10, 0, -20, 150);
    dawnGlow.addColorStop(0, 'rgba(247, 209, 122, 0.5)');
    dawnGlow.addColorStop(1, 'rgba(22, 24, 29, 0)');
    ctx.fillStyle = dawnGlow;
    ctx.beginPath();
    ctx.arc(0, -20, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = CONCEPT_ART_GOLD;
    ctx.lineWidth = 2.6;
    // Two re-mended pillars with a keystone spanning across.
    for (const px of [-92, 60]) {
      ctx.strokeRect(px, -90, 26, 220);
    }
    ctx.strokeRect(-120, -108, 250, 18);
    ctx.beginPath();
    ctx.arc(32, -20, 60, Math.PI, 0, false);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(229, 169, 60, 0.6)';
    for (let i = 0; i < 7; i++) {
      const angle = -Math.PI * 0.8 + (i * Math.PI * 0.8) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 46, 0 + Math.sin(angle) * 46);
      ctx.lineTo(Math.cos(angle) * 120, 0 + Math.sin(angle) * 120);
      ctx.stroke();
    }
    return;
  }

  if (id === 'planning') {
    ctx.lineWidth = 2;
    roundedRect(ctx, -130, -120, 260, 240, 16);
    ctx.stroke();
    ctx.lineWidth = 1.4;
    for (let i = 1; i <= 3; i++) {
      const y = -120 + i * 60;
      ctx.beginPath();
      ctx.moveTo(-130, y);
      ctx.lineTo(130, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-44, -120);
    ctx.lineTo(-44, 120);
    ctx.stroke();
    for (let i = 1; i <= 3; i++) {
      const y = -90 + i * 60;
      ctx.beginPath();
      ctx.moveTo(-84, y);
      ctx.lineTo(-4, y);
      ctx.stroke();
    }
    ctx.fillStyle = CONCEPT_ART_GOLD;
    ctx.beginPath();
    ctx.arc(88, -78, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(88, -18, 10, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (id === 'transparency') {
    ctx.lineWidth = 2.4;
    roundedRect(ctx, -110, -80, 150, 170, 20);
    ctx.stroke();
    roundedRect(ctx, -45, -20, 150, 170, 20);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(229, 169, 60, 0.55)';
    ctx.beginPath();
    ctx.moveTo(-106, -54);
    ctx.lineTo(-58, 6);
    ctx.moveTo(-16, -130);
    ctx.lineTo(32, -70);
    ctx.stroke();
    ctx.strokeStyle = CONCEPT_ART_GOLD;
    return;
  }

  if (id === 'innovation') {
    ctx.lineWidth = 2;
    const nodes: Array<[number, number]> = [
      [0, 0],
      [-92, -74],
      [92, -74],
      [-60, 92],
      [60, 92],
      [0, -120],
    ];
    for (let i = 1; i < nodes.length; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(nodes[i][0], nodes[i][1]);
      ctx.stroke();
    }
    ctx.fillStyle = CONCEPT_ART_GOLD;
    for (const [nx, ny] of nodes) {
      ctx.beginPath();
      ctx.arc(nx, ny, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.stroke();
    return;
  }

  if (id === 'freelance') {
    ctx.lineWidth = 2.6;
    // Flag pole + pennant on a rising path.
    ctx.beginPath();
    ctx.moveTo(-96, 150);
    ctx.lineTo(-56, -120);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-56, -120);
    ctx.lineTo(24, -96);
    ctx.lineTo(-56, -70);
    ctx.closePath();
    ctx.stroke();
    // An open ascending path.
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-120, 140);
    ctx.quadraticCurveTo(40, 40, 122, -40);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(122, -40, 8, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (id === 'growth') {
    ctx.lineWidth = 2.4;
    // Ascending concentric arcs.
    for (const r of [150, 112, 74]) {
      ctx.beginPath();
      ctx.arc(0, 60, r, Math.PI, 0, false);
      ctx.stroke();
    }
    // Sprout.
    ctx.beginPath();
    ctx.moveTo(0, 60);
    ctx.quadraticCurveTo(6, -20, 34, -78);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(46, -66, 26, 12, -0.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(34, -52);
    ctx.quadraticCurveTo(18, -64, 6, -40);
    ctx.stroke();
    return;
  }

  if (id === 'wellness') {
    ctx.lineWidth = 1.8;
    for (const r of [46, 84, 122]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 18, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Calm lotus petals (faceless abstract).
    for (const a of [-0.9, -0.3, 0.3, 0.9]) {
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.quadraticCurveTo(Math.cos(a) * 40, -8 + Math.sin(a) * 40, Math.cos(a) * 56, -8 + Math.sin(a) * 56);
      ctx.stroke();
    }
    return;
  }

  if (id === 'family') {
    ctx.lineWidth = 2.4;
    // Three nested roofs / arcs.
    for (const [w, y] of [[-110, 84], [-70, 44], [-30, 4]] as Array<[number, number]>) {
      ctx.beginPath();
      ctx.moveTo(w, 120);
      ctx.quadraticCurveTo((w + (-w)) / 2, y - 20, -w, 120);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-120, 150);
    ctx.lineTo(120, 150);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -6, 12, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (id === 'safety') {
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -160);
    ctx.quadraticCurveTo(120, -110, 120, -20);
    ctx.lineTo(120, 40);
    ctx.quadraticCurveTo(60, 120, 0, 150);
    ctx.quadraticCurveTo(-60, 120, -120, 40);
    ctx.lineTo(-120, -20);
    ctx.quadraticCurveTo(-120, -110, 0, -160);
    ctx.closePath();
    ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-54, -6);
    ctx.lineTo(-16, 34);
    ctx.lineTo(64, -44);
    ctx.stroke();
    return;
  }

  if (id === 'curiosity') {
    ctx.lineWidth = 2.6;
    // Magnifying lens.
    ctx.beginPath();
    ctx.arc(-20, -50, 64, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(28, -2);
    ctx.lineTo(92, 64);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    // Spark.
    for (const [sx, sy] of [[74, -92], [70, -56], [92, -40]] as Array<[number, number]>) {
      ctx.beginPath();
      ctx.arc(sx, sy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (id === 'focus') {
    ctx.lineWidth = 2;
    for (const r of [42, 76, 110]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(229, 169, 60, 0.6)';
    ctx.beginPath();
    ctx.moveTo(0, -176);
    ctx.lineTo(0, -140);
    ctx.stroke();
    ctx.strokeStyle = CONCEPT_ART_GOLD;
    return;
  }

  if (id === 'initiative') {
    ctx.lineWidth = 2.4;
    // Seed + rising stem + opening bud.
    ctx.beginPath();
    ctx.arc(-8, 130, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, 112);
    ctx.quadraticCurveTo(-14, 20, -8, -60);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, -60);
    ctx.quadraticCurveTo(-70, -70, -96, -110);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, -60);
    ctx.quadraticCurveTo(50, -70, 74, -112);
    ctx.stroke();
    for (const [sx, sy] of [[-96, -110], [74, -112], [-8, -60]] as Array<[number, number]>) {
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (id === 'vision') {
    // Horizon + rising sun + reaching arch.
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(229, 169, 60, 0.55)';
    for (let i = 0; i < 9; i++) {
      const angle = -Math.PI * 0.9 + (i * Math.PI * 0.9) / 8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 50, 30 + Math.sin(angle) * 50);
      ctx.lineTo(Math.cos(angle) * 150, 30 + Math.sin(angle) * 150);
      ctx.stroke();
    }
    ctx.strokeStyle = CONCEPT_ART_GOLD;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 30, 66, Math.PI, 0, false);
    ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-160, 30);
    ctx.lineTo(160, 30);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-120, 30);
    ctx.quadraticCurveTo(0, -90, 120, 30);
    ctx.stroke();
    return;
  }

  if (id === 'achievement') {
    ctx.lineWidth = 2.6;
    // Ascending steps.
    for (const [x, y, w] of [[-120, 90, 80], [-24, 40, 80], [72, -10, 80]] as Array<[number, number, number]>) {
      ctx.strokeRect(x, y, w, 26);
    }
    // Star at summit.
    ctx.fillStyle = CONCEPT_ART_GOLD;
    ctx.beginPath();
    ctx.arc(112, -56, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 150, 90, Math.PI, 0, false);
    ctx.stroke();
    return;
  }

  if (id === 'gratitude') {
    ctx.lineWidth = 2.4;
    // Upward fan of arcs from a grounded base (faceless).
    for (let i = 0; i < 5; i++) {
      const angle = -Math.PI * 0.7 + (i * Math.PI * 0.7) / 4;
      ctx.beginPath();
      ctx.moveTo(0, 150);
      ctx.quadraticCurveTo(
        Math.cos(angle) * 70,
        150 + Math.sin(angle) * -10,
        Math.cos(angle) * 150,
        150 + Math.sin(angle) * -150
      );
      ctx.stroke();
    }
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-150, 150);
    ctx.lineTo(150, 150);
    ctx.stroke();
    return;
  }

  if (id === 'community') {
    ctx.lineWidth = 2;
    const nodes: Array<[number, number]> = [
      [-104, -60],
      [104, -60],
      [0, 88],
      [0, -118],
    ];
    const edges: Array<[number, number]> = [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 3],
      [1, 3],
      [2, 3],
    ];
    for (const [a, b] of edges) {
      ctx.beginPath();
      ctx.moveTo(nodes[a][0], nodes[a][1]);
      ctx.lineTo(nodes[b][0], nodes[b][1]);
      ctx.stroke();
    }
    ctx.fillStyle = CONCEPT_ART_GOLD;
    for (const [nx, ny] of nodes) {
      ctx.beginPath();
      ctx.arc(nx, ny, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  // values: keystone / geometric gem facets.
  {
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -160);
    ctx.lineTo(120, -74);
    ctx.lineTo(120, 74);
    ctx.lineTo(0, 160);
    ctx.lineTo(-120, 74);
    ctx.lineTo(-120, -74);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -160);
    ctx.lineTo(0, 160);
    ctx.moveTo(-120, -74);
    ctx.lineTo(120, 74);
    ctx.moveTo(120, -74);
    ctx.lineTo(-120, 74);
    ctx.stroke();
    return;
  }
}

/**
 * Draws the ambient warm glow + full procedural motif for a concept, filling the
 * left artwork zone. Sharia-safe line-art only.
 */
export function drawProceduralConcept(
  ctx: CanvasRenderingContext2D,
  conceptId: ShareCardConceptId,
  zoneWidth: number,
  zoneHeight: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, zoneWidth, zoneHeight);
  ctx.clip();

  const cx = zoneWidth * 0.5;
  const cy = zoneHeight * 0.5;
  const scale = Math.min(zoneWidth / 360, zoneHeight / 560);

  const ambient = ctx.createRadialGradient(cx, cy - 12 * scale, 12 * scale, cx, cy, 200 * scale);
  ambient.addColorStop(0, 'rgba(229, 169, 60, 0.22)');
  ambient.addColorStop(0.55, 'rgba(229, 169, 60, 0.07)');
  ambient.addColorStop(1, 'rgba(22, 24, 29, 0)');
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, zoneWidth, zoneHeight);

  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = CONCEPT_ART_GOLD;
  ctx.fillStyle = CONCEPT_ART_GOLD;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 2.4;

  drawConceptMotif(ctx, conceptId);
  ctx.restore();
}

/**
 * Draws a small, legible concept emblem (secondary "accent") at a fixed position,
 * over a subtle dark backdrop so it reads cleanly over asset images too.
 */
export function drawConceptAccent(
  ctx: CanvasRenderingContext2D,
  conceptId: ShareCardConceptId,
  cx: number,
  cy: number,
  size: number
): void {
  ctx.save();
  // Backdrop disc for legibility.
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.56, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(17, 19, 23, 0.72)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.56, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(229, 169, 60, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.translate(cx, cy);
  const scale = size / 340;
  ctx.scale(scale, scale);
  ctx.strokeStyle = CONCEPT_ART_GOLD;
  ctx.fillStyle = CONCEPT_ART_GOLD;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3.2;
  drawConceptMotif(ctx, conceptId);
  ctx.restore();
}
