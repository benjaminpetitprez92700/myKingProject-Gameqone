// Voix anglaises : module natif de l'appli (Android / iPhone) ou synthèse vocale du navigateur.
// say() renvoie une promesse résolue quand la phrase est finie ; les dialogues alternent deux voix.
let token = 0;
const prefs = { accent: 'en-GB', rate: 1 };
export const setVoice = (p) => Object.assign(prefs, p);
export const voicePrefs = () => ({ ...prefs });
export const ACCENTS = { 'en-GB': '🇬🇧 Britannique', 'en-US': '🇺🇸 Américain', 'en-AU': '🇦🇺 Australien' };

function browserVoices(lang) {
  const all = window.speechSynthesis?.getVoices() || [];
  const exact = all.filter((v) => v.lang?.replace('_', '-') === lang);
  const en = all.filter((v) => v.lang?.startsWith('en'));
  return exact.length ? [...exact, ...en.filter((v) => !exact.includes(v))] : en;
}
if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = () => {};

export function stopSpeech() {
  token++;
  try { window.Capacitor?.Plugins?.TextToSpeech?.stop?.(); } catch (e) {}
  try { window.speechSynthesis?.cancel(); } catch (e) {}
}

// voice : 0 ou 1 (deux personnes d'un dialogue), rate : multiplicateur de la vitesse choisie
export async function say(text, { voice = 0, rate = 1, accent } = {}) {
  const my = token, lang = accent || prefs.accent, r = Math.max(0.5, Math.min(1.6, prefs.rate * rate));
  const T = window.Capacitor?.Plugins?.TextToSpeech;
  if (T) {
    try { await T.speak({ text, lang, rate: r * 0.95, pitch: voice ? 0.82 : 1.08, volume: 1, category: 'playback' }); return my === token; } catch (e) { /* navigateur */ }
  }
  const S = window.speechSynthesis; if (!S) return false;
  return new Promise((res) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = r;
    const vs = browserVoices(lang);
    if (vs.length) u.voice = vs[Math.min(voice, vs.length - 1)];
    if (vs.length < 2) u.pitch = voice ? 0.8 : 1.1; // une seule voix : on change la hauteur
    let done = false; const end = () => { if (!done) { done = true; res(my === token); } };
    u.onend = end; u.onerror = end;
    setTimeout(end, 1500 + text.length * 120); // sécurité si l'événement de fin ne vient pas
    S.speak(u);
  });
}

// lit un dialogue [{ who: 'A' | 'B', t }] avec deux voix
export async function sayDialogue(lines, opts = {}) {
  stopSpeech(); const my = token;
  for (const l of lines) {
    if (my !== token) return false;
    await say(l.t, { ...opts, voice: l.who === 'B' ? 1 : 0 });
    await new Promise((r) => setTimeout(r, 250));
  }
  return my === token;
}

export async function sayOne(text, opts) { stopSpeech(); return say(text, opts); }
