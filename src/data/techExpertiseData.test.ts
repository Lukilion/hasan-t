import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SKILL_TAXONOMY,
  STACK_TREE_LAYERS,
  TECH_CATEGORIES,
  TECH_TILES,
  isTileHighlighted,
  stepIndex,
} from './techExpertiseData';

test('stepIndex steps forward, backward, and wraps around cleanly', () => {
  assert.equal(stepIndex(0, 1, 4), 1);
  assert.equal(stepIndex(3, 1, 4), 0);
  assert.equal(stepIndex(0, -1, 4), 3);
  assert.equal(stepIndex(1, -2, 4), 3);
  assert.equal(stepIndex(0, 1, 0), 0);
});

test('isTileHighlighted matches active domain categories accurately', () => {
  const nextjsTile = TECH_TILES.find((t) => t.id === 'nextjs');
  const schemaTile = TECH_TILES.find((t) => t.id === 'schema');
  assert.ok(nextjsTile);
  assert.ok(schemaTile);

  assert.equal(isTileHighlighted(nextjsTile, 'fullstack'), true);
  assert.equal(isTileHighlighted(nextjsTile, 'cloud-payments'), true);
  assert.equal(isTileHighlighted(nextjsTile, 'seo'), false);

  assert.equal(isTileHighlighted(schemaTile, 'seo'), true);
  assert.equal(isTileHighlighted(schemaTile, 'wordpress-cms'), false);
});

test('tech expertise dataset maintains 4 domains, 4 marquee rows, 4 stack layers, and 4 taxonomy groups', () => {
  assert.equal(TECH_CATEGORIES.length, 4);
  assert.equal(STACK_TREE_LAYERS.length, 4);
  assert.equal(SKILL_TAXONOMY.length, 4);
  assert.equal(TECH_TILES.length, 24);

  const validIds = new Set(TECH_CATEGORIES.map((c) => c.id));
  for (const row of [0, 1, 2, 3] as const) {
    assert.equal(TECH_TILES.filter((t) => t.row === row).length, 6);
  }
  for (const tile of TECH_TILES) {
    assert.ok(tile.categories.length > 0);
    for (const cat of tile.categories) {
      assert.equal(validIds.has(cat), true);
    }
  }
});
