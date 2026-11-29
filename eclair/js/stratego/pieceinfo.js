// Déplacement et rôle de chaque figurine (règlement complet) : accueil, règles et panneau en partie.
// déplacement et rôle de chaque figurine (règlement complet, 48 par camp)
export const INFO = {
  corpsfranc: { grp: 'Combattants', move: '1 case dans les 8 directions. À sa toute première avance, il peut bondir tout droit de 2 ou 3 cases si le chemin est libre.', role: "Éclaireur rapide : va débusquer l'ennemi et découvrir ses vignettes. Le plus faible au combat." },
  sapeur: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Le seul qui désamorce les MINES et les BOMBES À RETARDEMENT sans sauter : il les prend comme une vignette ordinaire.' },
  parachutiste: { grp: 'Combattants', move: "1 case. Une fois par partie, il saute sur n'importe quelle case libre du camp ennemi (pas juste à côté de lui).", role: 'Après son saut, il peut attaquer tout de suite une vignette ennemie voisine. Idéal pour surprendre le drapeau !' },
  caporal: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat les grades 1 à 4.' },
  sergent: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat les grades 1 à 5.' },
  adjudant: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat les grades 1 à 6.' },
  adjudantchef: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat les grades 1 à 7.' },
  souslieutenant: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Premier officier : bat les grades 1 à 8.' },
  lieutenant: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat les grades 1 à 9.' },
  capitaine: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat les grades 1 à 10.' },
  commandant: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Officier supérieur : bat les grades 1 à 11.' },
  ltcolonel: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat les grades 1 à 12.' },
  colonel: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: 'Bat tout le monde sauf le Général.' },
  general: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: "Le plus fort de l'armée. Personne ne le bat… sauf un ESPION qui l'attaque. Attention : s'il est découvert, l'espion ennemi va le chercher !" },
  espion: { grp: 'Combattants', move: '1 case dans les 8 directions.', role: "Il perd contre tout le monde, mais c'est le seul qui prend le GÉNÉRAL ennemi en l'attaquant. Il bat aussi le matériel." },
  drapeau: { grp: 'À protéger', move: '1 case (ne peut pas attaquer).', role: "Objectif n°1 : si l'ennemi prend ton DRAPEAU et ton PLAN SECRET, tu as perdu. Cache-le au fond, sur une case blanche, entouré de mines." },
  plan: { grp: 'À protéger', move: '1 case (ne peut pas attaquer).', role: "Objectif n°2 : l'ennemi doit prendre le drapeau ET le plan pour gagner. Ni bombardiers ni bombes volantes ne peuvent le détruire." },
  mine: { grp: 'Pièges', move: 'Ne bouge jamais.', role: "Celui qui l'attaque saute avec elle (les deux disparaissent). Seul un SAPEUR la désamorce." },
  bomberet: { grp: 'Pièges', move: "Une fois par partie, elle se pose sur une case libre du camp ennemi. Sinon, elle ne bouge pas.", role: "Comme une mine : l'attaquant saute avec elle, sauf un SAPEUR. Posée chez l'ennemi, elle bloque un passage ou piège ses vignettes." },
  bombardier: { grp: 'Aviation et matériel', move: 'Ne bouge pas : il frappe à distance depuis chez toi.', role: "Bombarde n'importe quelle vignette ennemie posée sur une case NOIRE. Abattu s'il vise une D.C.A. ou un barrage. Sans effet sur le Général, le drapeau et le plan. Sans auto-citerne : chaque bombardier ne peut plus attaquer qu'une seule fois." },
  v1: { grp: 'Aviation et matériel', move: 'Glisse en ligne droite (8 directions), aussi loin que la voie est libre.', role: "Placée dans un couloir sans croix, on peut la LANCER : elle file tout droit et détruit toutes les vignettes ennemies de la colonne (sauf drapeau et plan). Un barrage l'arrête. Elle disparaît après le tir." },
  dca: { grp: 'Aviation et matériel', move: 'Glisse en ligne droite, mais reste dans ton camp.', role: "Défense anti-aérienne : abat le bombardier qui l'attaque. Place-les sur des cases noires pour protéger ce qui est derrière." },
  citerne: { grp: 'Aviation et matériel', move: 'Glisse en ligne droite (8 directions).', role: "Le carburant des bombardiers : tant qu'elle est là, ils frappent autant qu'ils veulent. Si elle est détruite, chaque bombardier ne peut plus attaquer qu'une seule fois." },
  barrage: { grp: 'Aviation et matériel', move: 'Glisse en ligne droite (8 directions).', role: "Barrage magnétique : abat les bombardiers et arrête les bombes volantes (il est détruit en stoppant la bombe)." },
};

