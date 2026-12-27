import en from './en.ts';
import enGuides from './pages/en.ts';
import de from './de.ts';
import deGuides from './pages/de.ts';
import es from './es.ts';
import esGuides from './pages/es.ts';
import fr from './fr.ts';
import frGuides from './pages/fr.ts';
import nl from './nl.ts';
import nlGuides from './pages/nl.ts';
import da from './da.ts';
import daGuides from './pages/da.ts';
import sv from './sv.ts';
import svGuides from './pages/sv.ts';
import nb from './nb.ts';
import nbGuides from './pages/nb.ts';
import fi from './fi.ts';
import fiGuides from './pages/fi.ts';
import pt from './pt.ts';
import ptGuides from './pages/pt.ts';
import it from './it.ts';
import itGuides from './pages/it.ts';
import pl from './pl.ts';
import plGuides from './pages/pl.ts';
import cs from './cs.ts';
import csGuides from './pages/cs.ts';
import sk from './sk.ts';
import skGuides from './pages/sk.ts';
import hu from './hu.ts';
import huGuides from './pages/hu.ts';
import ro from './ro.ts';
import roGuides from './pages/ro.ts';
import hr from './hr.ts';
import hrGuides from './pages/hr.ts';
import sl from './sl.ts';
import slGuides from './pages/sl.ts';
import bg from './bg.ts';
import bgGuides from './pages/bg.ts';
import el from './el.ts';
import elGuides from './pages/el.ts';
import tr from './tr.ts';
import trGuides from './pages/tr.ts';
import ru from './ru.ts';
import ruGuides from './pages/ru.ts';
import uk from './uk.ts';
import ukGuides from './pages/uk.ts';
import ca from './ca.ts';
import caGuides from './pages/ca.ts';
import ja from './ja.ts';
import jaGuides from './pages/ja.ts';
import ko from './ko.ts';
import koGuides from './pages/ko.ts';
import zhHans from './zh-Hans.ts';
import zhHansGuides from './pages/zh-Hans.ts';
import zhHant from './zh-Hant.ts';
import zhHantGuides from './pages/zh-Hant.ts';
import th from './th.ts';
import thGuides from './pages/th.ts';
import vi from './vi.ts';
import viGuides from './pages/vi.ts';
import id from './id.ts';
import idGuides from './pages/id.ts';
import ms from './ms.ts';
import msGuides from './pages/ms.ts';
import hi from './hi.ts';
import hiGuides from './pages/hi.ts';
import bn from './bn.ts';
import bnGuides from './pages/bn.ts';
import ar from './ar.ts';
import arGuides from './pages/ar.ts';
import he from './he.ts';
import heGuides from './pages/he.ts';

export type Text = typeof en;
export type Guides = typeof enGuides;
/** In the order of the language menu. */
export const languages: Record<string, Text> = {
	en,
	de,
	es,
	fr,
	nl,
	da,
	sv,
	nb,
	fi,
	pt,
	it,
	pl,
	cs,
	sk,
	hu,
	ro,
	hr,
	sl,
	bg,
	el,
	tr,
	ru,
	uk,
	ca,
	ja,
	ko,
	'zh-Hans': zhHans,
	'zh-Hant': zhHant,
	th,
	vi,
	id,
	ms,
	hi,
	bn,
	ar,
	he,
};
export const guides: Record<string, Guides> = {
	'en': enGuides,
	'de': deGuides,
	'es': esGuides,
	'fr': frGuides,
	'nl': nlGuides,
	'da': daGuides,
	'sv': svGuides,
	'nb': nbGuides,
	'fi': fiGuides,
	'pt': ptGuides,
	'it': itGuides,
	'pl': plGuides,
	'cs': csGuides,
	'sk': skGuides,
	'hu': huGuides,
	'ro': roGuides,
	'hr': hrGuides,
	'sl': slGuides,
	'bg': bgGuides,
	'el': elGuides,
	'tr': trGuides,
	'ru': ruGuides,
	'uk': ukGuides,
	'ca': caGuides,
	'ja': jaGuides,
	'ko': koGuides,
	'zh-Hans': zhHansGuides,
	'zh-Hant': zhHantGuides,
	'th': thGuides,
	'vi': viGuides,
	'id': idGuides,
	'ms': msGuides,
	'hi': hiGuides,
	'bn': bnGuides,
	'ar': arGuides,
	'he': heGuides,
};
export const codes = Object.keys(languages);
export { pathFor, fill, direction } from './paths.ts';
