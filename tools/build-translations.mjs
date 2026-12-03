// Assemble les traductions produites (tools/tr/out-*.json) en modules chargés par l'appli.
import { readFileSync, writeFileSync, readdirSync } from 'fs';
const dir = new URL('./tr/', import.meta.url);
const ph = {}, wd = {};
for (const f of readdirSync(dir)) {
  if (!/^out-[sw]\d+\.json$/.test(f)) continue;
  Object.assign(f.startsWith('out-s') ? ph : wd, JSON.parse(readFileSync(new URL(f, dir))));
}
const out = new URL('../www/js/english/data/', import.meta.url);
writeFileSync(new URL('fr_phrases.js', out), '// Traductions françaises des phrases du module (générées par tools/build-translations.mjs).\nexport default ' + JSON.stringify(ph) + ';\n');
writeFileSync(new URL('fr_words.js', out), '// Petit dictionnaire anglais → français (généré par tools/build-translations.mjs).\nexport default ' + JSON.stringify(wd) + ';\n');
const S = JSON.parse(readFileSync(new URL('./en-strings.json', import.meta.url))).map((x) => x.en);
const W = JSON.parse(readFileSync(new URL('./en-words.json', import.meta.url)));
console.log(`phrases ${Object.keys(ph).length} / ${S.length} · mots ${Object.keys(wd).length} / ${W.length}`);
console.log('phrases manquantes :', S.filter((s) => !ph[s]).length, '· mots manquants :', W.filter((w) => !wd[w]).length);
