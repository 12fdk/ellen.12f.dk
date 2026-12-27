// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { updated } from './src/config.ts';

const font = (name, cssVariable, weights, subsets = ['latin', 'latin-ext']) => ({
	provider: fontProviders.fontsource(), name, cssVariable, weights, styles: ['normal'], subsets, fallbacks: ['system-ui', 'sans-serif'],
});

export default defineConfig({
	site: 'https://ellen.12f.dk',
	trailingSlash: 'always',
	build: { inlineStylesheets: 'always' },
	integrations: [sitemap({ lastmod: new Date(updated) })],
	// Downloaded when the site is built and served from this domain.
	fonts: [font('Gabarito', '--font-title', ['400 900']), font('Figtree', '--font-text', ['300 900']),
		font('Nunito', '--font-cyrillic', ['400 900'], ['cyrillic', 'cyrillic-ext', 'latin', 'latin-ext', 'vietnamese']), font('Rubik', '--font-rtl', ['400 900'], ['arabic', 'hebrew', 'latin'])],
});
