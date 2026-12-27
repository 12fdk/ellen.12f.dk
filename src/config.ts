/** Umami website id. Empty = no tracking script on the page. The events are listed in README.md. */
export const umamiId = '432b0533-591f-493a-8f96-6225fa5cf692';

export const site = 'https://ellen.12f.dk/';
export const appUrl = 'https://apps.apple.com/app/id6760114432';

/** App Store link with the campaign that App Store Connect shows for this site. */
export const storeUrl = (lang: string) => `${appUrl}?pt=127521693&ct=site-ellen-${lang.toLowerCase()}&mt=8`;

/** The languages the app itself is in. The site has more, and says so there. */
export const appLanguages = ['en', 'de', 'es', 'fr', 'nl'];

/** When the content last changed. Search engines see it in the sitemap: change it only together with real changes. */
export const published = '2026-12-27';
export const updated = '2026-12-27';
