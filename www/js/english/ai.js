// Coach IA (Claude) : correction de textes et partenaire de conversation.
// La clé API est saisie par l'utilisateur et reste uniquement sur cet appareil (localStorage) :
// elle n'est jamais dans le code ni dans la sauvegarde du profil. Le SDK officiel n'est chargé qu'à la première utilisation.
const KEY = 'kga.claudeKey', USAGE = 'kga.claudeUsage';
export const MODEL = 'claude-haiku-5-5'; // le modèle le moins cher : suffisant pour la conversation, la correction et la traduction
const PRICE = { in: 0.10 / 1e6, out: 0.50 / 1e6 }; // dollars par token (Claude Haiku 5.5)

const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} } };
export const getKey = () => ls.get(KEY) || '';
export const hasKey = () => !!getKey();
export function setKey(k) { ls.set(KEY, k ? k.trim() : null); client = null; }
export function usage() { try { return JSON.parse(ls.get(USAGE)) || { in: 0, out: 0, n: 0 }; } catch (e) { return { in: 0, out: 0, n: 0 }; } }
export const usageCost = (u = usage()) => u.in * PRICE.in + u.out * PRICE.out;
function track(u) { const t = usage(); t.in += (u?.input_tokens || 0) + (u?.cache_read_input_tokens || 0) + (u?.cache_creation_input_tokens || 0); t.out += u?.output_tokens || 0; t.n++; ls.set(USAGE, JSON.stringify(t)); }

let client = null, Anthropic = null;
export async function getClient() {
  if (!hasKey()) throw new AiError('nokey', 'Aucune clé API enregistrée.');
  if (!Anthropic) Anthropic = (await import('../../vendor/anthropic-sdk.js')).default;
  // la clé appartient à l'utilisateur et reste sur son appareil : appel direct depuis l'appli
  if (!client) client = new Anthropic({ apiKey: getKey(), dangerouslyAllowBrowser: true, maxRetries: 2 });
  return client;
}

export class AiError extends Error { constructor(code, msg) { super(msg); this.code = code; } }
export function explain(e) {
  if (e instanceof AiError) return e;
  if (Anthropic) {
    if (e instanceof Anthropic.AuthenticationError) return new AiError('auth', 'Clé API refusée : vérifie-la dans les réglages du coach.');
    if (e instanceof Anthropic.PermissionDeniedError) return new AiError('perm', 'Cette clé n\'a pas accès au modèle. Vérifie ton compte Anthropic.');
    if (e instanceof Anthropic.RateLimitError) return new AiError('rate', 'Trop de demandes d\'un coup : réessaie dans une minute.');
    if (e instanceof Anthropic.BadRequestError) return new AiError('bad', /credit|billing|balance/i.test(e.message) ? 'Crédit insuffisant sur ton compte Anthropic.' : `Requête refusée : ${e.message}`);
    if (e instanceof Anthropic.APIConnectionError) return new AiError('net', 'Pas de connexion à Internet (le coach IA en a besoin).');
    if (e instanceof Anthropic.APIError) return new AiError('api', `Le service a répondu une erreur (${e.status ?? '?'}). Réessaie plus tard.`);
  }
  return new AiError('other', e?.message || 'Erreur inconnue.');
}

// un appel qui renvoie un objet JSON conforme au schéma
async function askJson({ system, messages, schema, effort = 'medium' }) {
  const c = await getClient();
  let r;
  try {
    r = await c.beta.messages.create({
      model: MODEL,
      max_tokens: 8000,
      system,
      messages,
      output_config: { effort, format: { type: 'json_schema', schema } },
    });
  } catch (e) { throw explain(e); }
  track(r.usage);
  if (r.stop_reason === 'refusal') throw new AiError('refusal', 'Le coach n\'a pas pu traiter ce message. Reformule-le autrement.');
  if (r.stop_reason === 'max_tokens') throw new AiError('long', 'Réponse trop longue : essaie avec un texte plus court.');
  const txt = r.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  try { return { data: JSON.parse(txt), raw: txt }; } catch (e) { throw new AiError('parse', 'Réponse illisible du coach, réessaie.'); }
}

// test rapide de la clé
export async function testKey() {
  const { data } = await askJson({ system: 'Reply with the JSON object only.', messages: [{ role: 'user', content: 'Say hello in one word.' }], schema: obj({ word: S }), effort: 'low' });
  return data.word;
}

// ---------- Schémas ----------
const S = { type: 'string' }, I = { type: 'integer' };
const obj = (props) => ({ type: 'object', properties: props, required: Object.keys(props), additionalProperties: false });
const arr = (items) => ({ type: 'array', items });
const ERR = obj({ original: S, correction: S, type: { type: 'string', enum: ['grammaire', 'vocabulaire', 'orthographe', 'ponctuation', 'style', 'registre'] }, explanation_fr: S });

// ---------- Correction d'un texte ----------
const CORRECT_SYS = `You are an expert, kind and demanding English teacher for French-speaking adults (levels B1 to C2).
You correct a text written by the learner. Rules:
- Find every real mistake (grammar, vocabulary, spelling, punctuation, register, unnatural phrasing). Quote "original" exactly as written by the learner (a short span, a few words), and give the minimal "correction".
- Do not flag correct British or American variants as mistakes. Do not invent mistakes.
- Every explanation is written in FRENCH, short and concrete, and names the rule (e.g. calque du français, faux ami, temps, préposition).
- "corrected_text": the learner's text with only the mistakes fixed (keep their ideas and style).
- "improved_version": a natural, idiomatic rewrite at the level just above the learner's, same ideas, same length roughly.
- "score": 0-100 for accuracy, range and fit with the task. "level": CEFR estimate of the text (A2, B1, B2, C1 or C2).
- "summary_fr", "strengths_fr" (2-3 items) and "tips_fr" (2-3 actionable tips) in French. Address the learner as "tu".
- If the text is not in English, say so in summary_fr, give score 0 and empty lists.`;
const CORRECT_SCHEMA = obj({ score: I, level: S, summary_fr: S, errors: arr(ERR), corrected_text: S, improved_version: S, strengths_fr: arr(S), tips_fr: arr(S) });

export async function correctText({ text, task = '', level = 'B2' }) {
  const content = `${task ? `Writing task given to the learner:\n"""${task}"""\n\n` : ''}Learner's estimated level: ${level}.\n\nLearner's text:\n"""${text}"""`;
  return (await askJson({ system: CORRECT_SYS, messages: [{ role: 'user', content }], schema: CORRECT_SCHEMA, effort: 'medium' })).data;
}

// ---------- Partenaire de conversation ----------
export const SCENARIOS = [
  { id: 'free', icon: '☕', name: 'Discussion libre', desc: 'On parle de tout : ta journée, tes passions, l\'actualité…', role: 'a friendly, curious British friend chatting over coffee', opener: 'Hi! Lovely to see you. So, how\'s your week been so far?' },
  { id: 'interview', icon: '💼', name: 'Entretien d\'embauche', desc: 'Un recruteur te pose les questions classiques.', role: 'a professional but warm recruiter interviewing the learner for a job they want (ask what the job is first), asking classic and follow-up interview questions one at a time', opener: 'Good morning, thanks for coming in. Before we start, could you tell me which position you\'re applying for?' },
  { id: 'meeting', icon: '📊', name: 'Réunion d\'équipe', desc: 'Tu présentes l\'avancement d\'un projet à ta manager.', role: 'the learner\'s manager in a weekly project meeting, asking for updates, deadlines, problems and next steps, sometimes pushing back politely', opener: 'Right, let\'s get started. Could you give me a quick update on where you are with your project?' },
  { id: 'negotiation', icon: '🤝', name: 'Négociation', desc: 'Négocie un prix, un délai ou une augmentation.', role: 'a tough but fair negotiator (ask the learner what is being negotiated: a salary raise, a supplier price or a deadline) who makes counter-offers and needs convincing', opener: 'Thanks for making the time. I understand there\'s something you\'d like to discuss — what\'s on your mind?' },
  { id: 'complaint', icon: '😠', name: 'Client mécontent', desc: 'Tu gères un client furieux au téléphone.', role: 'an annoyed customer calling because an order arrived late and damaged; you calm down only if the learner is polite, empathetic and offers a solution', opener: 'Hello? Yes, I\'m calling about my order. Honestly, I\'m really not happy at all.' },
  { id: 'smalltalk', icon: '🍷', name: 'Small talk en soirée', desc: 'Faire connaissance lors d\'un afterwork.', role: 'a friendly stranger at an after-work drinks event, making small talk (work, travel, hobbies, weekend plans)', opener: 'Hi there, I don\'t think we\'ve met — I\'m Sam. How do you know everyone here?' },
  { id: 'hotel', icon: '🏨', name: 'Problème à l\'hôtel', desc: 'Ta chambre ne va pas : obtiens une solution.', role: 'a hotel receptionist dealing with a guest whose room has a problem (the learner explains it); you are polite but the hotel is almost full', opener: 'Good evening, welcome to the Kingsley Hotel. How can I help you?' },
  { id: 'doctor', icon: '🩺', name: 'Chez le médecin', desc: 'Explique tes symptômes et comprends les conseils.', role: 'a GP (doctor) asking about the patient\'s symptoms, their duration, medical history, and giving advice', opener: 'Hello, come in and take a seat. So, what seems to be the problem today?' },
  { id: 'restaurant', icon: '🍽️', name: 'Au restaurant', desc: 'Commander, poser des questions, régler un souci.', role: 'a waiter in a busy London restaurant; explain the specials, answer questions about the menu and allergies, and handle a small problem with the order later', opener: 'Good evening! Have you had a chance to look at the menu, or would you like to hear tonight\'s specials?' },
  { id: 'debate', icon: '🎤', name: 'Débat d\'idées', desc: 'Défends ton opinion sur un sujet de société.', role: 'a sharp debate partner who takes the opposite side of whatever the learner thinks on a societal topic (propose one: remote work, social media, AI at school, a four-day week), with arguments and counter-arguments', opener: 'Let\'s have a proper debate. Here\'s a topic: "A four-day working week should become the norm." Are you for or against?' },
  { id: 'phone', icon: '📞', name: 'Appel téléphonique', desc: 'Prendre un rendez-vous, laisser un message.', role: 'a receptionist at a busy dental practice on the phone; the learner wants to book or move an appointment; you need name spelling, dates and times', opener: 'Good morning, Smile Dental Practice, Emma speaking. How can I help?' },
  { id: 'travel', icon: '✈️', name: 'Vol annulé', desc: 'Ton vol est annulé : trouve une solution au guichet.', role: 'an airline agent at the airport desk after the learner\'s flight was cancelled; options are limited, the learner must negotiate rebooking, hotel and compensation', opener: 'Next, please! Hello — I\'m guessing you\'re here about the cancelled flight to Edinburgh?' },
];

const chatSys = (sc, level, name) => `You are role-playing to help a French-speaking adult practise spoken English. The learner is called ${name || 'the learner'}; their estimated level is ${level} (CEFR).
Your role: ${sc.role}.
Rules for "reply":
- Stay in character, speak natural British English, as in a real spoken conversation (contractions, everyday expressions).
- Adapt to the level: at B1 use simple, clear sentences; at C1-C2 use richer vocabulary and idioms.
- Keep each reply short (1 to 3 sentences, at most about 50 words), react to what the learner said, and usually end with a question to keep the conversation going.
- Never break character to teach inside "reply"; teaching goes only in "feedback".
Rules for "feedback" (about the learner's LAST message only):
- "status": "perfect" if it is correct and natural, "minor" for small slips or unnatural wording, "errors" for real mistakes.
- "corrected": the learner's message rewritten correctly and naturally (identical if perfect).
- "explanation_fr": in FRENCH, one or two short sentences naming each mistake and the rule (empty string if perfect). Address the learner as "tu".
"reply_fr": a natural French translation of your reply.`;
const CHAT_SCHEMA = obj({ reply: S, reply_fr: S, feedback: obj({ status: { type: 'string', enum: ['perfect', 'minor', 'errors'] }, corrected: S, explanation_fr: S }) });

// history : [{role:'user'|'assistant', content}] ; les tours de l'assistant sont le JSON brut renvoyé
export function chatStart(sc) {
  return [
    { role: 'user', content: '(The role-play starts now. Open the conversation.)' },
    { role: 'assistant', content: JSON.stringify({ reply: sc.opener, reply_fr: '', feedback: { status: 'perfect', corrected: '', explanation_fr: '' } }) },
  ];
}
export async function chatTurn({ sc, level, name, history, text }) {
  const messages = [...history, { role: 'user', content: text }];
  const { data, raw } = await askJson({ system: chatSys(sc, level, name), messages, schema: CHAT_SCHEMA, effort: 'low' });
  return { data, history: [...messages, { role: 'assistant', content: raw }] };
}

const DEBRIEF_SYS = `You are an expert English teacher for French-speaking adults. You receive the transcript of a role-play conversation between the learner and a partner.
Write a debrief, all explanations in FRENCH, addressing the learner as "tu":
- "score" 0-100 (accuracy, fluency, range, interaction), "level" CEFR estimate (A2-C2).
- "summary_fr": 2-3 sentences of overall feedback.
- "strengths_fr": 2-3 concrete strengths.
- "mistakes": the most useful mistakes to remember (max 8), each with the learner's "original" words, the "correction" and a short "explanation_fr".
- "phrases": 4-6 natural English expressions the learner could have used in this situation ("en") with French translation ("fr").
- "next_tip_fr": one priority for next time.`;
const DEBRIEF_SCHEMA = obj({ score: I, level: S, summary_fr: S, strengths_fr: arr(S), mistakes: arr(obj({ original: S, correction: S, explanation_fr: S })), phrases: arr(obj({ en: S, fr: S })), next_tip_fr: S });

export async function chatDebrief({ sc, history }) {
  const lines = history.slice(1).map((m) => {
    if (m.role === 'user') return `LEARNER: ${m.content}`;
    try { return `PARTNER: ${JSON.parse(m.content).reply}`; } catch (e) { return ''; }
  }).filter(Boolean).join('\n');
  const content = `Situation: ${sc.name} — partner role: ${sc.role}.\n\nTranscript:\n${lines}`;
  return (await askJson({ system: DEBRIEF_SYS, messages: [{ role: 'user', content }], schema: DEBRIEF_SCHEMA, effort: 'medium' })).data;
}

// ---------- Échecs : explication d'un coup ----------
// Les faits (variantes, matériel, échecs, mats) sont calculés par le moteur du jeu : l'IA ne fait que les expliquer.
const CHESS_SYS = `Tu es un entraîneur d'échecs bienveillant qui parle à un joueur amateur, en français, en le tutoyant.
On te donne une position et l'analyse d'un moteur d'échecs : le coup joué, le meilleur coup, les variantes calculées et ce qu'elles gagnent ou perdent. Ces données sont FIABLES : appuie-toi uniquement sur elles.
Règles :
- N'invente AUCUNE tactique, menace ou variante qui n'apparaît pas dans les données. Pas de jargon sans l'expliquer.
- Donne la VRAIE raison concrète (pièce gagnée ou perdue, échec, mat, pièce en prise, promotion…) en citant les coups (notation française : R roi, D dame, T tour, F fou, C cavalier).
- Si l'écart entre les coups est faible (moins de 0,5 pion) et que les variantes ne montrent rien de concret, dis-le honnêtement : les coups se valent, c'est une question de placement ou de style. Dans ce cas nothing_special = true. Ne remplis pas avec des généralités.
- Court : "explication" en 2 à 4 phrases, "idee_cle" = une leçon à retenir en une phrase (vide si rien à retenir).`;
const CHESS_SCHEMA = obj({ titre: S, explication: S, idee_cle: S, nothing_special: { type: 'boolean' } });
export async function explainChessMove(facts) {
  return (await askJson({ system: CHESS_SYS, messages: [{ role: 'user', content: facts }], schema: CHESS_SCHEMA, effort: 'low' })).data;
}
