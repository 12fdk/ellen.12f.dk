// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const font = (name, cssVariable, weights) => ({
	provider: fontProviders.fontsource(), name, cssVariable, weights, styles: ['normal'], subsets: ['latin'], fallbacks: ['system-ui', 'sans-serif'],
});

export default defineConfig({
	site: 'https://ellen.12f.dk',
	trailingSlash: 'always',
	build: { inlineStylesheets: 'always' },
	integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de', es: 'es', fr: 'fr', nl: 'nl' } } })],
	// Downloaded when the site is built and served from this domain.
	fonts: [font('Gabarito', '--font-title', ['400 900']), font('Figtree', '--font-text', ['300 900'])],
});
