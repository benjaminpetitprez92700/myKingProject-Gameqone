// Toutes les leçons, rangées par catégorie.
import { GRAMMAR } from './lessons_gram.js';
import { VOCAB, SPELLING, PRON } from './lessons_more.js';

export const LESSON_CATS = {
  gram: { name: 'Grammaire', icon: '✍️' },
  vocab: { name: 'Vocabulaire et expressions', icon: '🧠' },
  spell: { name: 'Orthographe', icon: '🔤' },
  pron: { name: 'Prononciation et écoute', icon: '🗣️' },
};
const order = { B1: 0, B2: 1, C1: 2, C2: 3 };
export const LESSONS = [...GRAMMAR, ...VOCAB, ...SPELLING, ...PRON].sort((a, b) => order[a.lvl] - order[b.lvl]);
