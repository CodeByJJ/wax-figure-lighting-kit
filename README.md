# wax-figure-lighting-kit

Zero-dependency Node.js ESM library, CLI, Agent Skill (`SKILL.md`), and interactive browser workbench for gallery portrait lighting specs, subsurface-scattering (SSS) sheen estimation, and MCP prompt payloads tailored to [wax figure](https://www.kavel.ai/image/ai-wax-figure-filter) workflows.

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

- Interactive browser studio (GitHub Pages): https://codebyjj.github.io/wax-figure-lighting-kit/
- Online [wax figure](https://www.kavel.ai/image/ai-wax-figure-filter) portrait filter (no sign-up): https://www.kavel.ai/image/ai-wax-figure-filter
- Hosted Streamable HTTP MCP endpoint: https://www.kavel.ai/api/mcp
- Machine-readable site guide: https://www.kavel.ai/llms.txt

## Why this kit exists

Realistic museum waxwork portraits fail when lighting parameters are left vague. Cast-wax skin reads convincingly only when three optical cues align together:

1. **Controlled specular sheen** (`roughness 0.22–0.34`) rather than flat matte skin or wet plastic.
2. **Shallow subsurface scattering** (`1.9–2.9 mm`) paired with warm-versus-cool key/fill Kelvin separation.
3. **Fixed acrylic/glass eye catchlights and strand-by-strand hairline cues** paired with museum gallery stillness.

This kit encodes those ratios into deterministic JSON specs you can pipe into the [wax figure](https://www.kavel.ai/image/ai-wax-figure-filter) workflow or inspect in the browser.

## Quick start

```bash
node src/cli.mjs --list
node src/cli.mjs --preset museum_spot --subject "violinist in dark velvet jacket" --aspect 3:4
npm test
```

## Library API

```js
import { compileWaxPortraitSpec, estimateWaxSheenIndex } from 'wax-figure-lighting-kit';

const spec = compileWaxPortraitSpec({
  preset: 'atelier_northlight',
  subject: 'classical pianist seated beside grand piano',
  wardrobe: 'tailored charcoal tuxedo',
  aspectRatio: '3:4',
});

console.log(spec.sheenIndex, spec.prompt);
```

## MCP integration (`https://www.kavel.ai/api/mcp`)

Every compiled spec includes a ready-to-send Streamable HTTP JSON-RPC 2.0 `tools/call` payload targeting Kavel's hosted MCP server (`find_kavel_tool`, `generate_kavel_image`, `check_kavel_generation`, `get_kavel_balance`).

## Related open-source & documentation links

- Main site: https://www.kavel.ai/
- Image tools hub: https://www.kavel.ai/image
- Public knowledge library profile: https://sublime.app/kavel
- Forge mirror profile: https://upstream.codes/kavelstudio
- Notespace index: https://kavelstudio.mininote.ink/
- Perl CPAN SDK docs: https://metacpan.org/pod/WebService::Kavel

## License

MIT
