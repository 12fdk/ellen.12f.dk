// Structured data that several pages share.
import { codes, languages, pathFor } from './i18n/index.ts';
import { appLanguages, appUrl, site } from './config.ts';

export const org = { '@type': 'Organization', '@id': 'https://www.12f.dk/#org', name: '12F', url: 'https://www.12f.dk/' };
export const website = { '@type': 'WebSite', '@id': `${site}#site`, url: site, name: 'Ellen', inLanguage: codes, publisher: { '@id': org['@id'] } };
export const app = (code: string) => ({
	'@type': ['MobileApplication', 'VideoGame'], '@id': `${site}#app`, name: 'Ellen: Marble Peg Solitaire', alternateName: 'Ellen Solitaire',
	description: languages[code].meta.description, url: site + pathFor(code), image: `${site}img/og-${code}.jpg`, inLanguage: appLanguages,
	operatingSystem: 'iOS 17 or later', applicationCategory: 'GameApplication', gamePlatform: 'iPhone', genre: ['Puzzle', 'Board game'], playMode: 'https://schema.org/SinglePlayer',
	installUrl: appUrl, sameAs: appUrl, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, publisher: { '@id': org['@id'] },
});
export const questions = (url: string, code: string, items: { q: string; a: string }[]) => ({
	'@type': 'FAQPage', '@id': `${url}#questions`, inLanguage: code, mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
