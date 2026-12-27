// Makes the share pictures public/img/og-<lang>.jpg with Chromium. Run after a build:
//   node tools/share-images.mjs   (needs CHROME_PATH and Python with Pillow)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { languages } from '../src/i18n/index.ts';

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const css = readFileSync('dist/index.html', 'utf8');
const file = css.match(/font-family:Gabarito[^;]*;src:url\("([^"]+)"/)[1];
const face = `@font-face{font-family:Title;src:url(file://${resolve('dist')}${file});font-weight:400 900}`;
const title = 'Title';
const img = resolve('public/img');
for (const [lang, t] of Object.entries(languages)) {
	const html = join(dir, `${lang}.html`), png = join(dir, `${lang}.png`);
	writeFileSync(html, `<meta charset=utf-8><style>${face}*{margin:0}body{width:1200px;height:630px;background:#ffc23a;color:#2b1a0f;overflow:hidden;position:relative;font-family:${title}}
h1{position:absolute;left:64px;top:64px;width:500px;font:800 ${t.hero.title.length > 22 ? 84 : 96}px/.95 ${title};letter-spacing:-.03em}
p{position:absolute;left:64px;bottom:56px;font:800 40px/1 ${title};display:flex;align-items:center;gap:18px}p img{width:72px;border-radius:17px}
.b{position:absolute;width:900px;right:-130px;top:-40px}</style><img class=b src="file://${img}/tilt.avif"><h1>${t.hero.title}</h1><p><img src="file://${img}/icon-180.png">Ellen</p>`);
	execFileSync(process.env.CHROME_PATH ?? 'chromium', ['--headless', '--no-sandbox', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1200,630', `--screenshot=${png}`, `file://${html}`], { stdio: 'ignore' });
	execFileSync('python3', ['-c', `from PIL import Image;Image.open('${png}').convert('RGB').crop((0,0,1200,630)).save('public/img/og-${lang}.jpg',quality=86,optimize=True)`]);
}
