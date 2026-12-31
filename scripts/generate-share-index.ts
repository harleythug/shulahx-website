/**
 * Build-time share-concept index generator.
 *
 * Computes deterministic concept scores (normalized Arabic keyword matching +
 * corpus-wide IDF weighting) for every lesson, journey station, and project, and
 * writes `src/generated/shareConcepts.json`. The client consumes this index for
 * O(1) stable artwork selection and falls back to runtime scoring for any item
 * not yet indexed. Zero API keys, zero tokens, zero ML models.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CONCEPTS,
  buildIdfMap,
  computeConceptScores,
  getAllShareItems,
  selectFromScores,
  type ShareConceptIndex,
} from '../src/utils/shareConcepts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'src', 'generated');
const outPath = path.join(outDir, 'shareConcepts.json');

const labelOf = (id: string): string =>
  CONCEPTS.find((c) => c.id === id)?.labelAr ?? id;

function fmtScore(value: number): string {
  return value.toFixed(1);
}

function main(): void {
  const items = getAllShareItems();
  const docs = items.map((i) => `${i.title} ${i.excerpt} ${i.bodyText}`);
  const idf = buildIdfMap(docs);

  const index: ShareConceptIndex = {
    version: 1,
    builtAt: new Date().toISOString(),
    items: {},
  };

  console.log('Share-card concept index (deterministic, zero-token)\n');
  console.log(
    [pad('key', 34), pad('primary', 22), pad('secondary', 20), pad('conf', 6), 'top-3 (score)'].join(' | ')
  );
  console.log('-'.repeat(140));

  for (const item of items) {
    const scores = computeConceptScores(
      {
        title: item.title,
        excerpt: item.excerpt,
        bodyText: item.bodyText,
        category: item.category,
      },
      idf
    );
    const selection = selectFromScores(scores, item.section);
    const top = selection.scores.slice(0, 3);

    index.items[item.key] = {
      primary: selection.primary,
      secondary: selection.secondary,
      confidence: selection.confidence,
      neutral: selection.neutral,
      top: selection.scores,
    };

    console.log(
      [
        pad(item.key, 34),
        pad(`${labelOf(selection.primary)}${selection.neutral ? ' *' : ''}`, 22),
        pad(selection.secondary ? labelOf(selection.secondary) : '-', 20),
        pad(fmtScore(selection.confidence), 6),
        top.map((t) => `${labelOf(t.id)} (${fmtScore(t.score)})`).join(', '),
      ].join(' | ')
    );
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(index, null, 2)}\n`, 'utf-8');
  console.log(`\nWrote ${path.relative(rootDir, outPath)} (${items.length} items)`);
}

function pad(value: string, width: number): string {
  // RTL-safe padding: pad with spaces on the right of the logical label.
  const text = String(value ?? '');
  if (text.length >= width) return text.slice(0, width);
  return text + ' '.repeat(width - text.length);
}

main();
