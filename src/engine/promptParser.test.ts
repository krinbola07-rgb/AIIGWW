import test from 'node:test';
import assert from 'node:assert/strict';
import { createRng, hashPrompt, normalizeText, parsePrompt } from './promptParser';

test('normalizeText removes accents and punctuation cleanly', () => {
  assert.equal(normalizeText('Crie uma Maçã Vermelha!'), 'crie uma maca vermelha');
  assert.equal(normalizeText('Árvore ao Pôr-do-Sol'), 'arvore ao por do sol');
});

test('parsePrompt recognizes apple with red color and table environment', () => {
  const parsed = parsePrompt('crie uma maçã vermelha brilhante na mesa');
  assert.deepEqual(parsed.subjects, ['apple']);
  assert.equal(parsed.primaryColor, 'red');
  assert.equal(parsed.environment, 'table');
  assert.equal(parsed.bright, true);
  assert.equal(parsed.isProceduralFallback, false);
});

test('parsePrompt avoids substring collision between girassol and sol', () => {
  const parsed = parsePrompt('um girassol amarelo');
  assert.deepEqual(parsed.subjects, ['sunflower']);
  assert.equal(parsed.primaryColor, 'yellow');
});

test('parsePrompt parses multi-subject scenes, quantity, and styles', () => {
  const parsed = parsePrompt('duas casas e árvore na montanha à noite em pixel art');
  assert.deepEqual(parsed.subjects, ['house', 'tree', 'mountain']);
  assert.equal(parsed.quantity, 2);
  assert.equal(parsed.environment, 'night');
  assert.equal(parsed.detectedStyle, 'pixel');
});

test('parsePrompt falls back cleanly to procedural synthesis for unknown concepts', () => {
  const parsed = parsePrompt('uma sinfonia quantica roxa');
  assert.equal(parsed.isProceduralFallback, true);
  assert.deepEqual(parsed.subjects, ['abstract']);
  assert.equal(parsed.primaryColor, 'purple');
});

test('hashPrompt and createRng are strictly deterministic', () => {
  const seedA = hashPrompt('maçã verde');
  const seedB = hashPrompt('maçã verde');
  assert.equal(seedA, seedB);

  const rng1 = createRng(seedA);
  const rng2 = createRng(seedB);
  assert.deepEqual(
    [rng1(), rng1(), rng1()],
    [rng2(), rng2(), rng2()]
  );
});
