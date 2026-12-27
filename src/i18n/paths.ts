import { slug, type Guide } from './slugs.ts';

/** Path below the base: English is at the root. */
export const pathFor = (code: string, guide?: Guide) => (code === 'en' ? '' : `${code.toLowerCase()}/`) + (guide ? `${slug(code, guide)}/` : '');
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all));
export const direction = (code: string) => (code === 'ar' || code === 'he' ? 'rtl' : 'ltr');
