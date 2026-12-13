// Copies KaTeX (math rendering) into www/vendor so the app works fully offline (PWA + APK).
import { cpSync, mkdirSync } from 'node:fs';
const src = 'node_modules/katex/dist';
const dst = 'www/vendor/katex';
mkdirSync(dst, { recursive: true });
for (const f of ['katex.min.js', 'katex.min.css', 'contrib/auto-render.min.js']) cpSync(`${src}/${f}`, `${dst}/${f.split('/').pop()}`);
cpSync(`${src}/fonts`, `${dst}/fonts`, { recursive: true, filter: (p) => !/\.(ttf|woff)$/.test(p) || p.endsWith('.woff2') || !p.includes('.') });
console.log('KaTeX copied to', dst);
