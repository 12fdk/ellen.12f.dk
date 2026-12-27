import en from './en.ts';
import de from './de.ts';
import es from './es.ts';
import fr from './fr.ts';
import nl from './nl.ts';

export type Text = typeof en;
export const languages: Record<string, Text> = { en, de, es, fr, nl };
export const codes = Object.keys(languages);
/** Path below the base: English is at the root. */
export const pathFor = (code: string) => (code === 'en' ? '' : `${code}/`);
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all));
