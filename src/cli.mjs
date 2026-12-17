#!/usr/bin/env node
import { compileWaxPortraitSpec, GALLERY_PRESETS } from './index.mjs';

const args = process.argv.slice(2);
const getFlag = (name, fallback) => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

if (args.includes('--help') || args.includes('-h')) {
  console.log([
    'Usage: wax-lighting [--preset <id>] [--subject <text>] [--wardrobe <text>] [--aspect <ratio>] [--list]',
    '',
    'Presets:',
    ...Object.values(GALLERY_PRESETS).map((p) => `  - ${p.id}: ${p.label} (${p.keyKelvin}K / ${p.focalLengthMm}mm)`),
  ].join('\n'));
  process.exit(0);
}

if (args.includes('--list')) {
  console.log(JSON.stringify(Object.values(GALLERY_PRESETS), null, 2));
  process.exit(0);
}

const spec = compileWaxPortraitSpec({
  preset: getFlag('preset', 'museum_spot'),
  subject: getFlag('subject', 'standing portrait figure'),
  wardrobe: getFlag('wardrobe', 'tailored museum display attire'),
  aspectRatio: getFlag('aspect', '3:4'),
});

console.log(JSON.stringify(spec, null, 2));
