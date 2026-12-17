import test from 'node:test';
import assert from 'node:assert/strict';
import { compileWaxPortraitSpec, estimateWaxSheenIndex, GALLERY_PRESETS } from '../src/index.mjs';

test('GALLERY_PRESETS exposes all 3 gallery presets', () => {
  assert.deepEqual(Object.keys(GALLERY_PRESETS), [
    'museum_spot',
    'red_carpet_flash',
    'atelier_northlight',
  ]);
});

test('estimateWaxSheenIndex produces bounded deterministic score', () => {
  const score = estimateWaxSheenIndex(GALLERY_PRESETS.museum_spot);
  assert.ok(score > 60 && score <= 100, `Unexpected sheen score: ${score}`);
  assert.throws(() => estimateWaxSheenIndex({ specularRoughness: 0, sssDepthMm: 2, keyToFillRatio: 2 }));
});

test('compileWaxPortraitSpec returns prompt and valid MCP payload', () => {
  const spec = compileWaxPortraitSpec({
    preset: 'red_carpet_flash',
    subject: 'acoustic guitarist',
    aspectRatio: '4:5',
  });
  assert.equal(spec.preset, 'red_carpet_flash');
  assert.equal(spec.aspectRatio, '4:5');
  assert.match(spec.prompt, /cast-wax skin/i);
  assert.equal(spec.mcpCall.endpoint, 'https://www.kavel.ai/api/mcp');
  assert.equal(spec.mcpCall.params.name, 'find_kavel_tool');
});

test('compileWaxPortraitSpec rejects unknown preset', () => {
  assert.throws(() => compileWaxPortraitSpec({ preset: 'unknown_preset' }), /Unknown preset/);
});
