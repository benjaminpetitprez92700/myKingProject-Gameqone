// Nouveaux ateliers ciblés (nouveaux types d'exercices).
export const DRILL_DESC2 = { 'Nouveaux exercices (exemples)': 'Un exemple de chaque nouveau type' };
export const DRILLS2 = {
  'Nouveaux exercices (exemples)': [
    { t: 'cloze', sk: 'R', lvl: 'B2', q: 'Complète l\'e-mail.', text: 'Dear Ms Patel,\nThank you for your email {1} 12 March. I am writing to {2} that your order has been dispatched. It should {3} within three working days.\nKind regards,', gaps: [
      { o: ['of', 'from', 'since', 'at'], a: 0, why: '« your email of 12 March » : formule figée pour dater un courrier.' },
      { o: ['confirm', 'assure', 'precise', 'inform'], a: 0, why: '« confirm that… » ; « inform » demande un complément de personne (inform you that).' },
      { a: ['arrive', 'be delivered'], why: 'Après le modal « should », la base verbale : arrive.' },
    ] },
    { t: 'wordform', sk: 'V', lvl: 'B2', q: 'The ___ of the new software took six months.', root: 'IMPLEMENT', a: ['implementation'], why: 'Après « The » et avant « of », il faut un nom : implement → implementation.' },
    { t: 'sort', sk: 'V', lvl: 'B2', q: '**make** ou **do** ?', cats: ['make', 'do'], items: [['___ a mistake', 0, 'make = produire, créer quelque chose.'], ['___ your homework', 1, 'do = accomplir une tâche, un travail.'], ['___ a decision', 0], ['___ business', 1], ['___ a phone call', 0], ['___ someone a favour', 1]], why: 'make : créer, produire ; do : activités, tâches, travail.' },
    { t: 'stress', sk: 'L', lvl: 'B2', say: 'photographer', syl: ['pho', 'to', 'gra', 'pher'], a: 1, why: 'Les mots en -grapher / -graphy sont accentués sur l\'avant-dernière syllabe avant le suffixe : pho-TO-gra-pher (mais PHO-to-graph).' },
    { t: 'fix', sk: 'G', lvl: 'B2', s: 'She explained me the problem yesterday.', a: ['She explained the problem to me yesterday.', 'She explained to me the problem yesterday.'], keys: ['explained the problem to me'], why: 'explain something **to** someone : jamais « explain me ».' },
    { t: 'find', sk: 'R', lvl: 'B2', text: 'Sales soared in the first quarter, but profits remained flat because costs rose sharply.', q: 'Touche le mot qui signifie « augmenter très fortement ».', w: 'soared', why: '« to soar » = monter en flèche (soared, prétérit). « rose » veut juste dire « augmenter ».' },
    { t: 'shadow', sk: 'L', lvl: 'B2', say: "I'd love to, but I'm afraid I've got a lot on this week.", tip: 'Lie les mots : « I\'ve got a lot on » se dit presque « aïv-go-ta-lo-ton ».' },
    { t: 'retell', sk: 'L', lvl: 'B2', say: 'Due to the strike, all trains to the airport are cancelled this morning. A replacement bus service will run every twenty minutes from the main entrance of the station.', keys: [['strike'], ['trains', 'train'], ['cancelled', 'canceled'], ['bus']], model: 'Because of a strike, the trains to the airport are cancelled, but there is a replacement bus every twenty minutes.', why: 'Un bon résumé garde la cause (strike), le problème (trains cancelled) et la solution (replacement bus).' },
    { t: 'mcq', sk: 'R', lvl: 'B2', q: '« The company was founded in 2010. » → The company is more than ten years old (en 2026).', o: ['True', 'False', 'Not given'], a: 0, why: 'Fondée en 2010, elle a 16 ans en 2026 : c\'est vrai.', ow: ['', 'Le texte donne la date de création, qui permet de conclure que c\'est vrai.', 'L\'information se déduit directement de la date donnée.'] },
  ],
};
