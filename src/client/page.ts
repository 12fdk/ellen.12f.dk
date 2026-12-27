import type { Text } from '../i18n/index.ts';

/** The parts of the language file that the scripts need. */
export const text = JSON.parse(document.getElementById('text')!.textContent!) as Pick<Text, 'play' | 'shapes' | 'daily' | 'solve' | 'locale'> & { at?: string };
export const say = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (all, k) => String(v[k] ?? all));
export const track = (name: string, data: Record<string, unknown>) => (window as any).umami?.track(name, { ...data, lang: document.documentElement.lang });
