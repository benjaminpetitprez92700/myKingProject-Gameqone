// Toutes les leçons, rangées par catégorie.
import { GRAMMAR } from './lessons_gram.js';
import { VOCAB, SPELLING, PRON } from './lessons_more.js';
import { GRAMMAR2 } from './lessons_gram2.js';
import { PRO } from './lessons_pro.js';
import { CONV } from './lessons_conv.js';
import { MORE2 } from './lessons_pron2.js';

export const LESSON_CATS = {
  gram: { name: 'Grammaire', icon: '✍️' },
  vocab: { name: 'Vocabulaire et expressions', icon: '🧠' },
  spell: { name: 'Orthographe', icon: '🔤' },
  pron: { name: 'Prononciation et écoute', icon: '🗣️' },
  pro: { name: 'Anglais professionnel', icon: '💼' },
  conv: { name: 'Conversation et vie courante', icon: '💬' },
};
const order = { B1: 0, B2: 1, C1: 2, C2: 3 };
export const LESSONS = [...GRAMMAR, ...GRAMMAR2, ...VOCAB, ...SPELLING, ...PRON, ...MORE2, ...PRO, ...CONV].sort((a, b) => order[a.lvl] - order[b.lvl]);
