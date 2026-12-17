/**
 * Gallery lighting presets and subsurface-scattering (SSS) calculators
 * for wax figure portrait workflows.
 */

export const GALLERY_PRESETS = Object.freeze({
  museum_spot: {
    id: 'museum_spot',
    label: 'Museum Hall Overhead Spot',
    keyKelvin: 3200,
    fillKelvin: 4800,
    keyToFillRatio: 3.5,
    specularRoughness: 0.28,
    sssDepthMm: 2.4,
    focalLengthMm: 85,
    backdrop: 'velvet stanchion rope and matte charcoal gallery wall',
    eyeCatchlight: 'crisp overhead halogen pinpoint in glass eyes',
  },
  red_carpet_flash: {
    id: 'red_carpet_flash',
    label: 'Red Carpet Direct Flash',
    keyKelvin: 5400,
    fillKelvin: 4200,
    keyToFillRatio: 2.2,
    specularRoughness: 0.22,
    sssDepthMm: 1.9,
    focalLengthMm: 50,
    backdrop: 'step-and-repeat photo wall with warm tungsten hall spill',
    eyeCatchlight: 'tight direct-flash glint on glossy acrylic iris',
  },
  atelier_northlight: {
    id: 'atelier_northlight',
    label: 'Sculptor Atelier North Window',
    keyKelvin: 5800,
    fillKelvin: 5200,
    keyToFillRatio: 1.8,
    specularRoughness: 0.34,
    sssDepthMm: 2.9,
    focalLengthMm: 105,
    backdrop: 'plaster mold shelves and muted stone workshop background',
    eyeCatchlight: 'soft rectangular skylight reflection in fixed glass eyes',
  },
});

export function estimateWaxSheenIndex({ specularRoughness, sssDepthMm, keyToFillRatio }) {
  if (
    typeof specularRoughness !== 'number' ||
    specularRoughness <= 0 ||
    specularRoughness > 1
  ) {
    throw new RangeError('specularRoughness must be in (0, 1]');
  }
  if (typeof sssDepthMm !== 'number' || sssDepthMm <= 0) {
    throw new RangeError('sssDepthMm must be positive');
  }
  if (typeof keyToFillRatio !== 'number' || keyToFillRatio < 1) {
    throw new RangeError('keyToFillRatio must be >= 1');
  }
  const gloss = 1 - specularRoughness;
  const raw = gloss * 55 + Math.min(sssDepthMm / 3.5, 1) * 30 + Math.min(keyToFillRatio / 5, 1) * 15;
  return Math.round(raw * 10) / 10;
}

export function compileWaxPortraitSpec({
  subject = 'standing portrait figure',
  preset = 'museum_spot',
  aspectRatio = '3:4',
  wardrobe = 'tailored museum display attire',
  hairDetail = 'hair punched strand by strand along the hairline',
} = {}) {
  const cfg = GALLERY_PRESETS[preset];
  if (!cfg) {
    throw new Error(`Unknown preset "${preset}". Expected one of: ${Object.keys(GALLERY_PRESETS).join(', ')}`);
  }
  const sheenIndex = estimateWaxSheenIndex(cfg);
  const prompt = [
    `Full-detail museum waxwork photograph of ${subject}`,
    `wearing ${wardrobe}`,
    `cast-wax skin with a faint sheen (roughness ${cfg.specularRoughness}, SSS ${cfg.sssDepthMm}mm)`,
    cfg.eyeCatchlight,
    hairDetail,
    `lit by ${cfg.keyKelvin}K key and ${cfg.fillKelvin}K fill (${cfg.keyToFillRatio}:1 ratio)`,
    `captured on ${cfg.focalLengthMm}mm lens against ${cfg.backdrop}`,
    'posed with unmistakable gallery stillness',
  ].join(', ');

  return {
    preset: cfg.id,
    label: cfg.label,
    aspectRatio,
    sheenIndex,
    optics: {
      focalLengthMm: cfg.focalLengthMm,
      keyKelvin: cfg.keyKelvin,
      fillKelvin: cfg.fillKelvin,
      keyToFillRatio: cfg.keyToFillRatio,
      specularRoughness: cfg.specularRoughness,
      sssDepthMm: cfg.sssDepthMm,
    },
    prompt,
    mcpCall: {
      endpoint: 'https://www.kavel.ai/api/mcp',
      jsonrpc: '2.0',
      method: 'tools/call',
      params: {
        name: 'find_kavel_tool',
        arguments: { query: 'wax figure portrait filter' },
      },
    },
  };
}
