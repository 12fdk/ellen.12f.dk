// Makes the share pictures public/img/og-<lang>.jpg with Chromium. Run after a build:
//   node tools/share-images.mjs   (needs CHROME_PATH and Python with Pillow)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { direction, languages } from '../src/i18n/index.ts';

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const css = readFileSync('dist/index.html', 'utf8');
// Every part of the font (Latin and extended Latin), with its files read from dist
const face = css.match(/@font-face\s*\{[^}]*Gabarito[^}]*url\([^}]*\}/g).join('').replace(/font-family:[^;]+/g, 'font-family:Title').replace(/url\("?(\/[^")]+)"?\)/g, `url("file://${resolve('dist')}$1")`);
const title = "Title,'Noto Sans','Noto Sans TC','Noto Sans SC','Noto Sans JP','Noto Sans KR','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Devanagari','Noto Sans Bengali','Noto Sans Thai'";
const img = resolve('public/img');
const tall = /^(ar|he|hi|bn|th|vi|ja|ko|zh)/;
for (const [lang, t] of Object.entries(languages)) {
	const html = join(dir, `${lang}.html`), png = join(dir, `${lang}.png`);
	writeFileSync(html, `<html lang=${lang} dir=${direction(lang)}><meta charset=utf-8><style>${face}*{margin:0}body{width:1200px;height:630px;background:#ffc23a;color:#2b1a0f;overflow:hidden;position:relative;font-family:${title}}
h1{position:absolute;left:64px;top:64px;width:500px;text-align:start;overflow-wrap:break-word;font:800 ${t.hero.title.length > 34 ? 64 : t.hero.title.length > 22 ? 80 : 96}px/${tall.test(lang) ? 1.25 : 0.98} ${title};letter-spacing:${tall.test(lang) ? 0 : '-.03em'}}
p{position:absolute;left:64px;bottom:56px;font:800 40px/1 ${title};display:flex;align-items:center;gap:18px}p img{width:72px;border-radius:17px}
.b{position:absolute;width:900px;right:-130px;top:-40px}</style><img class=b src="file://${img}/tilt.avif"><h1>${t.hero.title}</h1><p><img src="file://${img}/icon-180.png">Ellen</p>`);
	execFileSync(process.env.CHROME_PATH ?? 'chromium', ['--headless', '--no-sandbox', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1200,630', `--screenshot=${png}`, `file://${html}`], { stdio: 'ignore' });
	execFileSync('python3', ['-c', `from PIL import Image;Image.open('${png}').convert('RGB').crop((0,0,1200,630)).save('public/img/og-${lang}.jpg',quality=86,optimize=True)`]);
}
