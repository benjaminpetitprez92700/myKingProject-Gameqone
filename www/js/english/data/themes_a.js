// Thèmes 1 à 4 : Business, Actualité et société, Science et technologie, Culture et séries.
export const THEMES_A = [
  {
    id: 'business', name: 'Business et réunions', icon: '💼', color: '#1f6feb', desc: 'Réunions, négociation, e-mails, entretiens : l\'anglais du travail.',
    units: [
      {
        id: 'biz1', lvl: 'B2', title: 'The weekly meeting', sub: 'Organiser une réunion, donner son avis, conclure',
        vocab: [['to chair a meeting', 'présider une réunion', 'Sarah will **chair the meeting** today.'], ['an action point', 'une tâche à réaliser', "Let's go through the **action points**."], ['to be on track', 'être dans les temps', 'The project is **on track**.'], ['a deadline', 'une date limite', "We can't miss the **deadline**."], ['to wrap up', 'conclure, terminer', "Let's **wrap up** — we're out of time."], ['to touch base', 'faire un point rapide', "I'll **touch base** with you on Friday."]],
        read: {
          title: 'How to run a meeting people don\'t hate',
          text: `Most employees spend several hours a week in meetings, and surveys consistently show that a large share of that time feels wasted. The problem is rarely the meeting itself; it is the way it is run.
First, every meeting needs a clear purpose. If you cannot sum up in one sentence what you want to decide or achieve, you probably need an email rather than a meeting. Circulate a short agenda at least a day in advance so that participants can prepare.
Second, keep the guest list short. Inviting people "just in case" dilutes responsibility and slows down decisions. A useful rule: if someone does not need to speak or decide, send them the minutes instead.
Third, the chair should manage time firmly but politely. Phrases such as "Let's park that for now" or "Could we come back to the main point?" keep the discussion on track without offending anyone.
Finally, never leave without action points. Each task should have an owner and a deadline. A meeting that ends with "we'll see" has, in most cases, been a waste of everyone's time.`,
          qs: [
            { q: 'According to the text, what is usually the real problem with meetings?', o: ['How they are organised', 'Their length', 'The number of meetings', 'The location'], a: 0 },
            { q: 'When should you send an email instead of holding a meeting?', o: ["When you can't state the meeting's purpose in one sentence", 'When the team is too large', 'When the deadline is close', 'When the chair is absent'], a: 0 },
            { q: '"Let\'s park that for now" means…', o: ["Let's discuss it later", "Let's stop the meeting", "Let's vote on it", "Let's take a break"], a: 0 },
            { q: 'What should every action point include?', o: ['A person responsible and a date', 'A budget', 'A vote', 'A written report'], a: 0 },
          ],
        },
        listen: {
          intro: 'Écoute la fin d\'une réunion entre Mark et Julia.',
          dlg: [
            { who: 'A', name: 'Mark', t: "Right, we're almost out of time, so let's wrap up. Julia, where are we with the client presentation?" },
            { who: 'B', name: 'Julia', t: "It's on track. I've finished the slides, but I still need the sales figures from the finance team." },
            { who: 'A', name: 'Mark', t: "OK. Can you chase them today? The presentation is on Thursday morning." },
            { who: 'B', name: 'Julia', t: "Sure. If I don't have them by tomorrow noon, I'll use last quarter's numbers and add a note." },
            { who: 'A', name: 'Mark', t: "Fine. And let's touch base on Wednesday afternoon to do a dry run." },
          ],
          qs: [
            { q: 'What is Julia still waiting for?', o: ['Sales figures', 'The slides', "The client's address", 'A meeting room'], a: 0 },
            { q: 'When is the presentation?', o: ['Thursday morning', 'Wednesday afternoon', 'Tomorrow noon', 'Friday'], a: 0 },
            { q: 'What will they do on Wednesday?', o: ['Rehearse the presentation', 'Meet the client', 'Call the finance team', 'Cancel the meeting'], a: 0, why: 'A « dry run » est une répétition.' },
          ],
        },
        ex: [
          { t: 'gap', q: "Let's go through the action ___ before we leave.", a: ['points'], sk: 'V' },
          { t: 'dict', say: 'Could we come back to the main point, please?', gaps: [1, 3, 4, 7] },
          { t: 'trans', fr: 'Je ferai un point avec toi vendredi.', a: ["I'll touch base with you on Friday", 'I will touch base with you on Friday', "I'll catch up with you on Friday", "I'll check in with you on Friday"], keys: ['friday'] },
          { t: 'mcq', q: 'Which phrase is the most polite way to interrupt?', o: ['Sorry to interrupt, but could I just add something?', 'Stop talking, I want to speak.', 'Wait. Me now.', "You're wrong, listen."], a: 0, sk: 'V' },
          { t: 'diff', say: 'We need to finalise the budget before the end of the month.', shown: 'We need to finish the budget before the end of the week.', diffs: [3, 10] },
        ],
        write: { prompt: 'Write a short email to your team summarising the decisions of today\'s meeting (the project deadline is moved to 15 March; Tom will contact the supplier; next meeting on Monday).', min: 50, max: 110, must: ['action points', 'deadline', 'touch base'], model: "Hi everyone,\nThanks for attending today's meeting. Here is a quick summary of the action points:\n- The project **deadline** has been moved to 15 March.\n- Tom will contact the supplier by Wednesday to confirm delivery dates.\n- Our next meeting will be on Monday at 10 a.m.\nIf anything is unclear, let's **touch base** before then.\nBest regards,\nAlex" },
      },
      {
        id: 'biz2', lvl: 'C1', title: 'Negotiating a deal', sub: 'Proposer, faire des concessions, conclure un accord',
        vocab: [['to reach an agreement', 'parvenir à un accord', 'We finally **reached an agreement**.'], ['a counter-offer', 'une contre-proposition', 'They came back with a **counter-offer**.'], ['to meet someone halfway', 'faire un compromis', "Let's **meet halfway** on the price."], ['a sticking point', 'un point de blocage', 'Delivery times remain the main **sticking point**.'], ['non-negotiable', 'non négociable', 'Quality standards are **non-negotiable**.'], ['leverage', 'moyen de pression', "We don't have much **leverage** here."]],
        read: {
          title: 'The art of the concession',
          text: `Experienced negotiators know that the first offer is rarely the last. What separates a good outcome from a poor one is not stubbornness but the way concessions are traded.
The golden rule is simple: never give something away for nothing. If a buyer asks for a lower price, a seller might respond, "We could look at the price if you were able to commit to a two-year contract." This conditional structure — "if you…, we could…" — signals flexibility while protecting value.
Another common mistake is to concede too quickly. A rapid concession suggests that there was plenty of room in the original offer, which encourages the other side to push harder. Concessions should become smaller as the negotiation progresses, indicating that you are approaching your limit.
It is equally important to identify sticking points early. Often, both parties care about different things: one may prioritise price, the other payment terms or delivery speed. Trading on these differences allows both sides to walk away feeling they have won something.
Finally, silence is a powerful tool. After making a proposal, resist the urge to fill the pause. The person who speaks first often concedes first.`,
          qs: [
            { q: 'What is "the golden rule" of negotiation in the text?', o: ['Always get something in return for a concession', 'Never accept the first offer', 'Always be stubborn', 'Make the first offer'], a: 0 },
            { q: 'Why is conceding too quickly a mistake?', o: ['It suggests your first offer had a lot of margin', 'It ends the negotiation', 'It is impolite', 'It is illegal in some countries'], a: 0 },
            { q: 'How should concessions evolve?', o: ['They should get smaller', 'They should get bigger', 'They should stay the same', 'They should stop after the first one'], a: 0 },
            { q: 'What does the author say about silence?', o: ['It can pressure the other side into conceding', 'It is a sign of weakness', 'It should be avoided', 'It means you agree'], a: 0 },
          ],
        },
        listen: {
          intro: 'Un fournisseur (Daniel) et une acheteuse (Priya) négocient.',
          dlg: [
            { who: 'B', name: 'Priya', t: "To be honest, Daniel, your price is still about ten percent higher than your competitors'." },
            { who: 'A', name: 'Daniel', t: "I understand. But our delivery time is two weeks, not six. That has a real cost for you." },
            { who: 'B', name: 'Priya', t: "That's true. Still, we can't go above our budget. Could you meet us halfway?" },
            { who: 'A', name: 'Daniel', t: "We could reduce the price by five percent if you agree to a twelve-month contract and pay within thirty days." },
            { who: 'B', name: 'Priya', t: "Thirty days might be difficult. Make it forty-five, and I think we have a deal." },
          ],
          qs: [
            { q: "What is Daniel's main argument?", o: ['Faster delivery', 'Better quality', 'A longer warranty', 'Free shipping'], a: 0 },
            { q: 'What does Daniel ask for in exchange for a discount?', o: ['A 12-month contract and fast payment', 'A bigger order', 'Advance payment', 'A recommendation'], a: 0 },
            { q: 'What is the remaining sticking point at the end?', o: ['Payment terms', 'The price', 'Delivery time', 'Contract length'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: "Payment terms remain the main sticking ___.", a: ['point'], sk: 'V' },
          { t: 'rewrite', task: 'Formule une concession conditionnelle (« We could… if you… »).', src: 'Lower price → you sign for two years.', a: ['We could lower the price if you signed for two years', 'We could lower the price if you sign for two years', 'We could reduce the price if you signed for two years', 'We could reduce the price if you agreed to sign for two years'], keys: ['we could', 'if you', 'two years'] },
          { t: 'trans', fr: 'La qualité est non négociable.', a: ['Quality is non-negotiable', 'Quality is not negotiable'], keys: ['quality', 'negotiable'] },
          { t: 'mcq', q: 'Which sentence sounds the most diplomatic?', o: ["I'm afraid that might be difficult for us.", 'No way.', 'That is impossible and stupid.', 'Forget it.'], a: 0, sk: 'V' },
          { t: 'listen', say: "We're prepared to be flexible on volume, but the unit price is non-negotiable.", q: 'What can the speaker change?', o: ['The quantity', 'The unit price', 'Nothing', 'The delivery date'], a: 0 },
        ],
        write: { prompt: 'You are a buyer. Write an email to a supplier rejecting their price politely and making a counter-offer with a condition.', min: 70, max: 140, must: ['counter-offer', 'meet halfway', 'if you'], model: "Dear Mr Lawson,\nThank you for your proposal of 12 May. While we appreciate the quality of your products, I'm afraid the price is above our budget for this year.\nWe would therefore like to make a **counter-offer**: we could commit to an order of 5,000 units **if you** were able to reduce the unit price by 8%. We believe this would allow us to **meet halfway** and build a long-term partnership.\nI look forward to hearing from you.\nKind regards,\nClaire Martin" },
      },
      {
        id: 'biz3', lvl: 'C2', title: 'The job interview', sub: 'Se présenter, parler de ses réussites, poser les bonnes questions',
        vocab: [['to spearhead', 'piloter, être le fer de lance de', 'I **spearheaded** the move to cloud services.'], ['a track record', 'un historique de résultats', 'She has a proven **track record** in sales.'], ['to streamline', 'rationaliser, simplifier', 'We **streamlined** the onboarding process.'], ['a stakeholder', 'une partie prenante', 'I kept all **stakeholders** informed.'], ['to thrive', 'se plaire, s\'épanouir', 'I **thrive** in fast-paced environments.'], ['a setback', 'un revers', 'How did you handle that **setback**?']],
        read: {
          title: 'Answering "Tell me about a time you failed"',
          text: `Of all interview questions, few cause as much anxiety as the request to describe a failure. Candidates fear that any admission of weakness will cost them the job, so they either deflect — "I'm a perfectionist" — or offer a trivial anecdote. Both strategies backfire.
Interviewers ask this question not to catch you out but to assess self-awareness and resilience. They want evidence that you can take ownership of a setback, analyse what went wrong, and apply the lessons. A polished non-answer signals precisely the opposite.
The most effective responses follow a clear arc. Begin with the context and your responsibility, briefly and without excuses. Then describe the consequences honestly, even if they were significant. Spend most of your answer on the aftermath: what you learnt, what you changed in your approach, and, ideally, a later situation in which that change made a measurable difference.
Choose a genuine failure, but avoid one that calls into question a core requirement of the role. A software engineer might discuss underestimating a project's complexity; admitting to having shipped code without ever testing it would be harder to redeem.
Handled well, this question becomes an opportunity to demonstrate maturity — arguably the quality employers find hardest to gauge.`,
          qs: [
            { q: 'Why do interviewers ask about failure?', o: ['To evaluate self-awareness and resilience', 'To eliminate weak candidates', 'To test your memory', 'To make you nervous'], a: 0 },
            { q: 'What does "backfire" mean here?', o: ['Have the opposite of the intended effect', 'Work perfectly', 'Be forgotten', 'Be illegal'], a: 0 },
            { q: 'Which part of the answer deserves the most time?', o: ['What you learnt and changed afterwards', 'The context', 'The consequences', 'Your excuses'], a: 0 },
            { q: 'What kind of failure should you avoid mentioning?', o: ['One that undermines a key skill for the job', 'A recent one', 'A significant one', 'One from your studies'], a: 0 },
          ],
        },
        listen: {
          intro: 'Extrait d\'un entretien d\'embauche.',
          dlg: [
            { who: 'A', name: 'Interviewer', t: 'Could you tell me about a project you led that didn\'t go as planned?' },
            { who: 'B', name: 'Candidate', t: 'Certainly. Two years ago I spearheaded a new customer portal. I underestimated how long the data migration would take, and we launched three weeks late.' },
            { who: 'B', name: 'Candidate', t: 'Since then, I always build in a buffer for anything involving legacy systems, and I run a small pilot first. On my last project, that pilot revealed a major issue early, and we delivered on time.' },
            { who: 'A', name: 'Interviewer', t: "That's very helpful. And what would you say you're looking for in your next role?" },
            { who: 'B', name: 'Candidate', t: 'Mainly more ownership of strategy. I thrive when I can see a product from the initial idea through to launch.' },
          ],
          qs: [
            { q: 'Why was the customer portal launched late?', o: ['The data migration took longer than expected', 'The team was too small', 'The client changed the requirements', 'The budget was cut'], a: 0 },
            { q: 'What does the candidate do differently now?', o: ['Plans extra time and runs a pilot', 'Refuses legacy projects', 'Works longer hours', 'Hires more developers'], a: 0 },
            { q: 'What is the candidate looking for?', o: ['More strategic responsibility', 'A higher salary', 'Remote work', 'A smaller team'], a: 0 },
          ],
        },
        ex: [
          { t: 'trans', fr: 'Elle a fait ses preuves en gestion de projet.', a: ['She has a proven track record in project management', 'She has a track record in project management', 'She has a strong track record in project management'], keys: ['track record', 'project management'] },
          { t: 'rewrite', task: 'Rends la phrase plus percutante pour un CV, avec un verbe d\'action.', src: 'I was responsible for making the process simpler.', a: ['I streamlined the process', 'I simplified the process', 'Streamlined the process'], keys: ['streamlined'] },
          { t: 'mcq', q: 'Best question to ask at the end of an interview:', o: ['What would success look like in the first six months?', 'How many days off do I get?', 'Did I get the job?', 'Is the work hard?'], a: 0, sk: 'V' },
          { t: 'gap', q: 'Despite a few ___, the launch was a success.', a: ['setbacks'], sk: 'V' },
          { t: 'spot', s: 'I am working in marketing since five years and I have managed a team of ten people.', bad: [1, 2, 5, 6], fix: "I have been working in marketing for five years and I have managed a team of ten people.", sk: 'G' },
        ],
        write: { prompt: 'Answer the interview question: "What is your greatest professional achievement?" Use the STAR method (Situation, Task, Action, Result).', min: 90, max: 170, must: ['track record', 'stakeholders', 'as a result'], model: "In my previous role, our customer support team was overwhelmed: response times had reached four days and satisfaction scores were falling (Situation). I was asked to reduce response times without increasing headcount (Task). I mapped the most frequent requests, built a self-service help centre and introduced a triage system, keeping all **stakeholders** informed through weekly updates (Action). **As a result**, response times dropped to under 24 hours within three months and satisfaction rose by 18 points (Result). It is the achievement I'm proudest of, and it reflects my **track record** of turning operational problems into measurable improvements." },
      },
    ],
  },
  {
    id: 'news', name: 'Actualité et société', icon: '📰', color: '#d62828', desc: 'Comprendre la presse, les débats de société et les nuances d\'opinion.',
    units: [
      {
        id: 'news1', lvl: 'B2', title: 'Remote work: here to stay?', sub: 'Lire un article, comprendre les avis',
        vocab: [['to commute', 'faire le trajet domicile-travail', 'I **commute** an hour each way.'], ['a hybrid model', 'un modèle hybride', 'Most firms now use a **hybrid model**.'], ['productivity', 'la productivité', '**Productivity** did not fall.'], ['to blur the line', 'brouiller la frontière', 'Remote work **blurs the line** between home and office.'], ['burnout', 'épuisement professionnel', 'Long hours can lead to **burnout**.'], ['a perk', 'un avantage', 'Free lunch is a nice **perk**.']],
        read: {
          title: 'The office is not dead — it has changed',
          text: `When offices emptied overnight in 2020, many predicted that the traditional workplace would never recover. Several years later, the picture is more nuanced. Fully remote work has stabilised at a minority of jobs, but the hybrid model — typically two or three days in the office — has become the norm in many sectors.
Supporters of remote work point to the end of long commutes, greater flexibility for parents and, in many studies, stable or even higher productivity. Critics argue that young employees in particular lose out: they learn less by observing experienced colleagues, and their networks remain smaller.
Employers face their own dilemma. Some have tried to bring staff back full-time, only to discover that their best people could easily find more flexible jobs elsewhere. Others have reduced office space to cut costs, then struggled when everyone chose to come in on the same days.
Meanwhile, the line between work and private life has become blurred. Without a commute to mark the end of the day, many workers find it hard to switch off, and some health experts warn of rising burnout.
The real question is no longer whether people should work from home, but how to make each type of day — at home or in the office — worth it.`,
          qs: [
            { q: 'What has become the most common arrangement in many sectors?', o: ['A mix of office and home working', 'Fully remote work', 'Five days in the office', 'Working only from cafés'], a: 0 },
            { q: 'Who, according to critics, loses out most from remote work?', o: ['Young employees', 'Parents', 'Managers', 'Retired people'], a: 0 },
            { q: 'What happened to some companies that reduced office space?', o: ['Offices were overcrowded on certain days', 'They went bankrupt', 'Productivity collapsed', 'Staff refused to work'], a: 0 },
            { q: "What is the author's conclusion?", o: ['We should focus on making both office and home days useful', 'Remote work should be banned', 'Offices will disappear', 'Everyone should work from home'], a: 0 },
          ],
        },
        listen: {
          intro: 'Deux collègues, Ben et Chloe, parlent du télétravail.',
          dlg: [
            { who: 'A', name: 'Ben', t: "Are you coming in on Thursday? The new policy says three days a week from next month." },
            { who: 'B', name: 'Chloe', t: "I know, I'm not thrilled. My commute is an hour and a half each way." },
            { who: 'A', name: 'Ben', t: "I get that. Personally, I miss the chats by the coffee machine. I learnt more there than in training sessions." },
            { who: 'B', name: 'Chloe', t: "Fair point. But at home I actually get more done. In the office I'm interrupted every ten minutes." },
            { who: 'A', name: 'Ben', t: "Maybe the answer is to keep office days for meetings and teamwork, and save the deep work for home." },
          ],
          qs: [
            { q: 'How many days a week must they come in from next month?', o: ['Three', 'Two', 'Five', 'One'], a: 0 },
            { q: 'Why is Chloe unhappy?', o: ['Her commute is long', 'She dislikes her colleagues', 'The office is too cold', 'She has no desk'], a: 0 },
            { q: 'What does Ben suggest?', o: ['Using office days for collaboration', 'Refusing the new policy', 'Moving closer to work', 'Working at weekends'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Without a clear routine, remote work can blur the ___ between home and office.', a: ['line'], sk: 'V' },
          { t: 'dict', say: 'Many workers find it hard to switch off in the evening.', gaps: [1, 4, 6, 7] },
          { t: 'trans', fr: "Je fais deux heures de trajet par jour.", a: ['I commute two hours a day', 'I spend two hours commuting every day', 'I spend two hours a day commuting', 'My commute is two hours a day'], keys: ['commut', 'two hours'] },
          { t: 'mcq', q: '"I\'m not thrilled" means…', o: ["I'm not happy about it", "I'm very excited", "I'm scared", "I'm tired"], a: 0, sk: 'V' },
          { t: 'diff', say: 'Some health experts warn of rising burnout among office workers.', shown: 'Some health experts talk of rising stress among office workers.', diffs: [3, 6] },
        ],
        write: { prompt: 'Give your opinion: should companies allow employees to work from home? Give two arguments for and one against.', min: 80, max: 150, must: ['on the one hand', 'however', 'in my view'], model: "Remote work has become one of the most debated issues in the workplace. **On the one hand**, it saves employees hours of commuting and gives them more flexibility to organise their day. Many people also concentrate better at home, away from constant interruptions.\n**However**, working from home can isolate people, especially young employees who learn a great deal from experienced colleagues.\n**In my view**, the best solution is a hybrid model: office days for collaboration and training, and home days for focused work." },
      },
      {
        id: 'news2', lvl: 'C1', title: 'Fake news and the attention economy', sub: 'Analyser un texte argumentatif',
        vocab: [['misinformation', 'fausse information (involontaire)', '**Misinformation** spreads faster than corrections.'], ['to go viral', 'devenir viral', 'The video **went viral** overnight.'], ['a clickbait headline', 'un titre racoleur', "Don't trust **clickbait headlines**."], ['to fact-check', 'vérifier les faits', 'Always **fact-check** before sharing.'], ['an echo chamber', 'une chambre d\'écho', 'Social media can become an **echo chamber**.'], ['to debunk', 'démystifier, réfuter', 'Scientists quickly **debunked** the claim.']],
        read: {
          title: 'Why lies travel faster',
          text: `A frequently cited study of social media found that false stories reached people several times faster than true ones. The finding surprised many observers, who had assumed that automated accounts were mainly to blame. In fact, the researchers concluded that humans, not bots, were the main drivers: we are simply more likely to share what is novel and emotionally charged.
This is where the business model of many platforms comes in. Their revenue depends on attention, and algorithms learn to promote whatever keeps us scrolling. Outrage, fear and surprise perform exceptionally well; careful nuance does not. The result is an environment in which a sensational falsehood can go viral before any fact-checker has had time to debunk it.
Echo chambers compound the problem. When we mostly see content that confirms our existing views, we become less likely to question it and more likely to dismiss contradictory evidence as biased.
Proposed solutions vary. Some argue for stricter regulation of platforms; others warn that this could threaten free speech. A growing number of educators believe the most durable answer lies in media literacy: teaching people, from a young age, to check sources, recognise manipulation techniques and pause before they press "share".`,
          qs: [
            { q: 'Who did the study find were mainly responsible for spreading false stories?', o: ['Ordinary users', 'Automated accounts', 'Journalists', 'Governments'], a: 0 },
            { q: 'Why do algorithms promote sensational content?', o: ['Because it keeps users engaged', 'Because it is accurate', 'Because the law requires it', 'Because it is cheaper'], a: 0 },
            { q: 'What effect do echo chambers have?', o: ['They make people less critical of what they see', 'They reduce outrage', 'They promote nuance', 'They slow down fake news'], a: 0 },
            { q: 'What solution do many educators favour?', o: ['Teaching media literacy', 'Banning social media', 'Censoring news', 'Hiring more fact-checkers'], a: 0 },
          ],
        },
        listen: {
          intro: 'Extrait d\'une émission de radio.',
          say: "Before you share that shocking headline, ask yourself three questions. Who published it? Can you find the same story on at least two reliable sites? And does the article actually support the headline, or did you only read the title? Studies suggest that most people share links they have never opened.",
          qs: [
            { q: 'How many questions does the speaker suggest asking?', o: ['Three', 'Two', 'Four', 'Five'], a: 0 },
            { q: 'What surprising fact is mentioned?', o: ['Most people share links without opening them', 'Most news is fake', 'Headlines are always accurate', 'People read too many articles'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'The claim was quickly ___ by independent scientists.', a: ['debunked'], sk: 'V' },
          { t: 'mcq', q: 'Misinformation vs disinformation: disinformation is…', o: ['deliberately false', 'accidentally false', 'always true', 'out of date'], a: 0, sk: 'V' },
          { t: 'trans', fr: "Vérifie toujours tes sources avant de partager.", a: ['Always check your sources before sharing', 'Always check your sources before you share', 'Always fact-check your sources before sharing'], keys: ['check', 'sources', 'before'] },
          { t: 'rewrite', task: 'Commence par « Not only… »', src: 'Fake news spreads faster and it is also harder to correct.', a: ['Not only does fake news spread faster but it is also harder to correct', 'Not only does fake news spread faster it is also harder to correct'], keys: ['not only does fake news spread'], sk: 'G' },
          { t: 'diff', say: 'Outrage, fear and surprise perform exceptionally well online.', shown: 'Anger, fear and surprise perform extremely well online.', diffs: [0, 5] },
        ],
        write: { prompt: 'Write a short opinion paragraph: should social media platforms be legally responsible for the false information they spread?', min: 90, max: 160, must: ['whereas', 'it could be argued that', 'free speech'], model: "It could be argued that platforms are merely hosts and cannot check everything their users post. However, their algorithms actively decide what millions of people see, which makes them more than neutral pipes. In my opinion, they should be held responsible when they knowingly amplify dangerous falsehoods, **whereas** ordinary users who make honest mistakes should not be punished. The challenge is to protect **free speech** while preventing manipulation, and **it could be argued that** transparency about how algorithms work is the first step." },
      },
      {
        id: 'news3', lvl: 'C2', title: 'The housing crisis', sub: 'Débat économique et social, vocabulaire soutenu',
        vocab: [['affordable housing', 'logement abordable', 'There is a severe shortage of **affordable housing**.'], ['to skyrocket', 'monter en flèche', 'Rents have **skyrocketed**.'], ['gentrification', 'gentrification, embourgeoisement', '**Gentrification** pushed long-term residents out.'], ['zoning laws', 'règles d\'urbanisme', 'Strict **zoning laws** limit new construction.'], ['a landlord', 'un propriétaire bailleur', 'The **landlord** raised the rent again.'], ['to exacerbate', 'aggraver, exacerber', 'Short-term rentals **exacerbate** the shortage.']],
        read: {
          title: 'Why cities cannot simply build their way out',
          text: `Ask an economist why rents have skyrocketed in so many major cities and the answer is likely to be blunt: supply has failed to keep pace with demand. Restrictive zoning laws, lengthy permit processes and local opposition to new developments — often summarised as "not in my back yard" — have made it remarkably difficult to build homes where people actually want to live.
Yet the supply argument, while largely correct, is seldom sufficient on its own. New housing tends to be built at the upper end of the market, and the promise that it will eventually "filter down" to lower-income households can take decades to materialise, if it does at all. In the meantime, gentrification may displace precisely those residents the policy was meant to help.
Other factors exacerbate the shortage. Short-term rental platforms have removed thousands of flats from the long-term market in popular tourist destinations, and investors increasingly treat residential property as a financial asset rather than as somewhere to live.
Consequently, most housing specialists now advocate a combination of measures: liberalising planning rules, investing directly in social housing, regulating short-term lets and, more controversially, taxing vacant properties. None of these is a silver bullet; together, they might at last bend the curve.`,
          qs: [
            { q: 'According to economists, what is the main cause of high rents?', o: ['Insufficient supply of housing', 'Too much social housing', 'Low interest rates only', 'Tourism alone'], a: 0 },
            { q: 'What is the weakness of the supply argument?', o: ['New homes are often expensive and benefits reach poorer people slowly', 'It is completely wrong', 'Building is too cheap', 'There is no demand'], a: 0 },
            { q: 'Which measure is described as "more controversial"?', o: ['Taxing empty properties', 'Building social housing', 'Changing planning rules', 'Regulating short-term lets'], a: 0 },
            { q: '"None of these is a silver bullet" means…', o: ['No single measure will solve the problem', 'All the measures are useless', 'The problem is solved', 'The measures are too expensive'], a: 0 },
          ],
        },
        listen: {
          intro: 'Deux amis, Sam et Leila, parlent de logement.',
          dlg: [
            { who: 'A', name: 'Sam', t: "Our landlord's just put the rent up by fifteen percent. We'll have to move out." },
            { who: 'B', name: 'Leila', t: "That's outrageous. Can he even do that? I thought increases were capped." },
            { who: 'A', name: 'Sam', t: "Not here, unfortunately. And half the flats in our street are on holiday rental sites now." },
            { who: 'B', name: 'Leila', t: "It's the same in my neighbourhood. The old bakery became a cocktail bar, and nobody I know can afford to live there any more." },
          ],
          qs: [
            { q: 'By how much has the rent increased?', o: ['15%', '50%', '5%', '25%'], a: 0 },
            { q: 'What has happened to many flats in Sam\'s street?', o: ['They are rented to tourists', 'They have been demolished', 'They are empty', 'They became offices'], a: 0 },
            { q: "Which phenomenon does Leila describe?", o: ['Gentrification', 'Urban decline', 'Rent control', 'Social housing'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Property prices have ___ over the past decade (monter en flèche).', a: ['skyrocketed', 'soared'], sk: 'V' },
          { t: 'trans', fr: "Les locations de courte durée aggravent la pénurie de logements.", a: ['Short-term rentals exacerbate the housing shortage', 'Short-term lets exacerbate the housing shortage', 'Short-term rentals worsen the housing shortage', 'Short-term rentals make the housing shortage worse'], keys: ['short-term', 'housing shortage'] },
          { t: 'rewrite', task: 'Commence par « Seldom… » (inversion).', src: 'Governments seldom address the root causes of the crisis.', a: ['Seldom do governments address the root causes of the crisis'], keys: ['seldom do governments'], sk: 'G' },
          { t: 'mcq', q: '"NIMBY" describes someone who…', o: ['opposes local developments near their home', 'supports social housing', 'is a property investor', 'rents out rooms'], a: 0, sk: 'V' },
          { t: 'dict', say: 'None of these measures is a silver bullet on its own.', gaps: [3, 6, 7, 9] },
        ],
        write: { prompt: 'Write a formal letter to your local council suggesting two measures to make housing more affordable in your town.', min: 120, max: 200, must: ['affordable housing', 'I would urge', 'exacerbate'], model: "Dear Councillors,\nI am writing to express my concern about the lack of **affordable housing** in our town. Over the past five years, rents have risen far faster than local wages, forcing many young families to leave.\nFirst, **I would urge** the council to regulate short-term holiday rentals, which **exacerbate** the shortage by removing hundreds of homes from the long-term market. A limit of ninety nights per year, as adopted in several European cities, would be a reasonable start.\nSecond, I would encourage you to make vacant municipal land available for cooperative and social housing projects.\nI hope these proposals will be considered at the next council meeting.\nYours faithfully,\nM. Durand" },
      },
    ],
  },
  {
    id: 'tech', name: 'Science et technologie', icon: '🔬', color: '#06a77d', desc: 'Intelligence artificielle, découvertes, cybersécurité : comprendre et débattre.',
    units: [
      {
        id: 'tech1', lvl: 'B2', title: 'Staying safe online', sub: 'Cybersécurité au quotidien',
        vocab: [['a password manager', 'un gestionnaire de mots de passe', 'Use a **password manager**.'], ['two-factor authentication', 'double authentification', 'Turn on **two-factor authentication**.'], ['a phishing email', 'un e-mail d\'hameçonnage', "That's a **phishing email**."], ['a breach', 'une fuite / faille', 'The company suffered a data **breach**.'], ['to update', 'mettre à jour', '**Update** your apps regularly.'], ['a scam', 'une arnaque', 'It was obviously a **scam**.']],
        read: {
          title: 'Five habits that stop most hackers',
          text: `You do not need to be an IT expert to protect yourself online. Security specialists agree that a handful of simple habits prevent the vast majority of attacks.
First, stop reusing passwords. When one website suffers a breach, criminals try the stolen email and password combinations on hundreds of other sites. A password manager can generate and remember a unique, complex password for every account.
Second, turn on two-factor authentication wherever possible. Even if someone steals your password, they will also need a code sent to your phone or generated by an app.
Third, be suspicious of urgent messages. Phishing emails often claim that your account will be closed or that a parcel is waiting, and they push you to click a link immediately. When in doubt, go directly to the official website rather than using the link.
Fourth, install updates promptly. Many updates fix security holes that attackers already know about.
Finally, back up your important files. If ransomware locks your computer, a recent backup means you can restore your data without paying anyone.`,
          qs: [
            { q: 'Why is reusing passwords dangerous?', o: ['Stolen passwords are tested on many other sites', 'Passwords expire faster', 'It slows down your computer', 'Websites forbid it'], a: 0 },
            { q: 'What is the advantage of two-factor authentication?', o: ['A stolen password is not enough to log in', 'You never need a password', 'It makes your connection faster', 'It blocks all emails'], a: 0 },
            { q: 'What should you do if a message looks suspicious?', o: ['Visit the official website directly', 'Click the link quickly', 'Reply to the sender', 'Forward it to friends'], a: 0 },
            { q: 'Why are backups useful against ransomware?', o: ['You can recover your files without paying', 'They delete the virus', 'They prevent phishing', 'They make passwords stronger'], a: 0 },
          ],
        },
        listen: {
          intro: 'Un appel au service informatique.',
          dlg: [
            { who: 'A', name: 'Employee', t: "Hi, I think I've done something stupid. I clicked on a link in an email about a delivery, and it asked for my login." },
            { who: 'B', name: 'IT support', t: "OK, don't panic. Did you actually type in your password?" },
            { who: 'A', name: 'Employee', t: "Yes, I did, about ten minutes ago." },
            { who: 'B', name: 'IT support', t: "Right. Change your password straight away, and I'll log you out of all your devices. Then please forward me the email so we can warn everyone else." },
          ],
          qs: [
            { q: 'What did the employee do?', o: ['Entered their password on a fake page', 'Deleted important files', 'Lost their laptop', 'Installed a game'], a: 0 },
            { q: 'What does the IT technician ask the employee to do first?', o: ['Change the password', 'Restart the computer', 'Call the police', 'Delete the email'], a: 0 },
            { q: 'Why does the technician want the email?', o: ['To warn other colleagues', 'To reply to the sender', 'To delete it', 'To print it'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: "Don't click on that link — it's a ___ email.", a: ['phishing'], sk: 'V' },
          { t: 'trans', fr: 'Active la double authentification sur tous tes comptes.', a: ['Turn on two-factor authentication on all your accounts', 'Enable two-factor authentication on all your accounts', 'Activate two-factor authentication on all your accounts', 'Turn on two-factor authentication for all your accounts'], keys: ['two-factor authentication', 'all your accounts'] },
          { t: 'dict', say: 'When in doubt, go directly to the official website.', gaps: [1, 2, 5, 7] },
          { t: 'mcq', q: '"to back up" files means…', o: ['to save a copy', 'to delete', 'to send', 'to print'], a: 0, sk: 'V' },
          { t: 'spot', s: 'You should update regularly your software.', bad: [3], fix: 'You should update your software regularly.', why: 'Pas d\'adverbe entre le verbe et son complément.', sk: 'G' },
        ],
        write: { prompt: 'Write a short message to your elderly neighbour explaining how to recognise a scam email (3 tips).', min: 60, max: 120, must: ['scam', 'link', 'never'], model: "Hi Margaret,\nAs promised, here are three tips to spot a **scam** email:\n1. Be careful when a message is urgent or threatening, for example \"Your account will be closed today\".\n2. **Never** click on a **link** asking for your bank details. Go to the official website yourself instead.\n3. Check the sender's address: fake emails often come from strange addresses.\nIf you're not sure, just knock on my door and I'll have a look!\nBest wishes,\nPaul" },
      },
      {
        id: 'tech2', lvl: 'C1', title: 'Artificial intelligence at work', sub: 'Opportunités et risques de l\'IA',
        vocab: [['to automate', 'automatiser', 'Many repetitive tasks can be **automated**.'], ['to augment', 'renforcer, augmenter', 'AI should **augment** workers, not replace them.'], ['a bias', 'un biais', 'The algorithm showed a gender **bias**.'], ['accountability', 'la responsabilité (rendre des comptes)', 'Who has **accountability** for the decision?'], ['to upskill', 'monter en compétences', 'Staff need to **upskill** quickly.'], ['unprecedented', 'sans précédent', 'The pace of change is **unprecedented**.']],
        read: {
          title: 'Augmentation, not replacement?',
          text: `Each wave of automation has been accompanied by predictions of mass unemployment, and each time the labour market has adapted, albeit painfully for some. What makes artificial intelligence different, many argue, is that it targets cognitive tasks — drafting, summarising, coding, analysing — that were long considered safe from machines.
Early evidence from workplaces suggests a mixed picture. In customer support and software development, AI assistants have boosted the productivity of less experienced employees in particular, narrowing the gap between novices and experts. At the same time, some entry-level roles that once served as training grounds are being reduced, raising questions about how future experts will acquire their skills.
There are also concerns about reliability and accountability. AI systems can produce confident but inaccurate answers, and models trained on historical data may reproduce existing biases, for instance in recruitment. When an automated decision harms someone, it is not always clear who should be held responsible: the developer, the company deploying the tool, or the employee who relied on it.
Most experts therefore advocate keeping a human "in the loop" for consequential decisions and investing heavily in upskilling. The question is less whether AI will change jobs than whether organisations will manage that change responsibly.`,
          qs: [
            { q: 'Why is AI considered different from previous automation?', o: ['It affects intellectual tasks', 'It is cheaper', 'It only affects factories', 'It creates no jobs'], a: 0 },
            { q: 'Which employees benefited most from AI assistants in early studies?', o: ['Less experienced staff', 'Senior experts', 'Managers', 'Nobody'], a: 0 },
            { q: 'What worry is raised about entry-level jobs?', o: ['Fewer chances for beginners to learn the trade', 'They are too well paid', 'They require AI degrees', 'They are too boring'], a: 0 },
            { q: 'What does "keeping a human in the loop" mean?', o: ['A person supervises important decisions', 'Humans and machines compete', 'AI is switched off', 'Employees train the AI daily'], a: 0 },
          ],
        },
        listen: {
          intro: 'Extrait d\'un podcast tech.',
          say: "The real risk isn't that AI will take your job tomorrow. It's that someone who knows how to use AI well will. The good news is that the core skills are learnable: asking precise questions, checking the output critically, and knowing when not to trust the machine.",
          qs: [
            { q: 'According to the speaker, what is the real risk?', o: ['Being replaced by someone who uses AI better', 'AI taking all jobs tomorrow', 'AI becoming conscious', 'Computers breaking down'], a: 0 },
            { q: 'Which skill is NOT mentioned?', o: ['Programming neural networks', 'Asking precise questions', 'Checking results critically', 'Knowing when not to trust it'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'The recruitment tool was withdrawn because of a gender ___.', a: ['bias'], sk: 'V' },
          { t: 'trans', fr: "L'IA devrait aider les salariés, pas les remplacer.", a: ['AI should help employees, not replace them', 'AI should augment workers, not replace them', 'AI should help workers, not replace them', 'AI should support employees rather than replace them'], keys: ['ai should', 'not replace', 'them'] },
          { t: 'rewrite', task: 'Mets au passif.', src: 'Companies are automating many repetitive tasks.', a: ['Many repetitive tasks are being automated by companies', 'Many repetitive tasks are being automated'], keys: ['are being automated'], sk: 'G' },
          { t: 'mcq', q: '"albeit" means…', o: ['although', 'because', 'therefore', 'unless'], a: 0, sk: 'V' },
          { t: 'diff', say: 'Models trained on historical data may reproduce existing biases.', shown: 'Models trained on old data can reproduce existing biases.', diffs: [3, 5] },
        ],
        write: { prompt: 'Your company plans to use AI to screen job applications. Write an email to HR expressing one benefit and two concerns.', min: 100, max: 180, must: ['bias', 'accountability', 'in the loop'], model: "Dear Sophie,\nThank you for sharing the proposal to use AI to screen job applications. I can see a clear benefit: the tool would allow us to process hundreds of applications quickly and respond to candidates faster.\nHowever, I have two concerns. First, if the system is trained on our past hiring decisions, it may reproduce existing **bias**, for example against candidates with unconventional career paths. Second, there is the question of **accountability**: if a strong candidate is wrongly rejected, who will be responsible?\nI would therefore suggest keeping a recruiter **in the loop** for every rejection and auditing the results regularly.\nBest regards,\nThomas" },
      },
      {
        id: 'tech3', lvl: 'C2', title: 'Gene editing and ethics', sub: 'Texte scientifique et débat éthique',
        vocab: [['a breakthrough', 'une percée, une avancée majeure', 'CRISPR was a scientific **breakthrough**.'], ['hereditary', 'héréditaire', 'Changes to embryos are **hereditary**.'], ['a slippery slope', 'une pente glissante', 'Critics fear a **slippery slope** towards "designer babies".'], ['to tamper with', 'trafiquer, toucher à', "We shouldn't **tamper with** nature."], ['off-target effects', 'effets hors cible', 'There is a risk of **off-target effects**.'], ['a moratorium', 'un moratoire', 'Scientists called for a **moratorium**.']],
        read: {
          title: 'Editing life: where should we draw the line?',
          text: `Few scientific breakthroughs have moved from the laboratory to the clinic as quickly as CRISPR, a technique that allows researchers to cut and modify DNA with unprecedented precision. Therapies based on it have already transformed the outlook for patients with certain inherited blood disorders, offering what amounts to a cure for conditions that once required lifelong treatment.
Such treatments modify cells in the patient's body only; the changes are not passed on to children. Ethically, they resemble other forms of medicine. The controversy centres instead on editing embryos, where alterations become hereditary and affect future generations who cannot consent.
Proponents argue that, once safe, germline editing could eradicate devastating diseases from family lines. Opponents counter that the technique still carries a risk of off-target effects — unintended changes elsewhere in the genome — whose consequences might only emerge decades later. Many also fear a slippery slope: if we accept editing to prevent disease, what stops wealthy parents from paying for enhancements such as height or intelligence, entrenching inequality at a biological level?
After a widely condemned experiment on embryos in 2018, numerous scientists called for an international moratorium. The debate, however, is far from settled, and it is unlikely to be resolved by scientists alone.`,
          qs: [
            { q: 'Which kind of gene editing is the least controversial?', o: ['Editing cells that are not passed to children', 'Editing embryos', 'Enhancing intelligence', 'Changing height'], a: 0 },
            { q: 'Why is editing embryos ethically sensitive?', o: ['The changes are inherited and future people cannot consent', 'It is too expensive', 'It does not work at all', 'It is only possible in animals'], a: 0 },
            { q: 'What are "off-target effects"?', o: ['Unintended changes in other parts of the DNA', 'Side effects of anaesthesia', 'Failed experiments', 'Effects on the environment'], a: 0 },
            { q: 'What does the final sentence suggest?', o: ['Society as a whole must take part in the debate', 'Scientists have solved the issue', 'The moratorium is permanent', 'Gene editing is now banned everywhere'], a: 0 },
          ],
        },
        listen: {
          intro: 'Débat entre deux étudiants en bioéthique.',
          dlg: [
            { who: 'A', name: 'Hannah', t: "If we could eliminate a fatal disease from a family forever, wouldn't it be unethical not to?" },
            { who: 'B', name: 'Omar', t: "In principle, maybe. But we can't yet guarantee there are no off-target effects, and those changes would be inherited." },
            { who: 'A', name: 'Hannah', t: "So your objection is about safety, not about editing as such." },
            { who: 'B', name: 'Omar', t: "Partly. I'm also worried about where it leads. Preventing disease is one thing; selecting traits for children is quite another." },
          ],
          qs: [
            { q: "What is Hannah's position?", o: ['Refusing to prevent disease could be wrong', 'Gene editing should be banned', 'Only animals should be edited', 'Safety is not important'], a: 0 },
            { q: "What is Omar's first objection?", o: ['Safety', 'Cost', 'Religion', 'Lack of research'], a: 0 },
            { q: "Omar's second concern is…", o: ['a slippery slope towards choosing traits', 'the price of treatment', 'the lack of doctors', 'animal welfare'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Critics warn of a slippery ___ towards designer babies.', a: ['slope'], sk: 'V' },
          { t: 'trans', fr: 'Cette découverte a été une avancée majeure pour les patients.', a: ['This discovery was a breakthrough for patients', 'This discovery was a major breakthrough for patients', 'The discovery was a major breakthrough for patients'], keys: ['breakthrough', 'patients'] },
          { t: 'rewrite', task: 'Réécris en commençant par « Were… » (conditionnel inversé).', src: 'If germline editing were proven safe, many diseases could be eradicated.', a: ['Were germline editing proven safe many diseases could be eradicated', 'Were germline editing to be proven safe many diseases could be eradicated'], keys: ['were germline editing'], sk: 'G' },
          { t: 'mcq', q: '"Preventing disease is one thing; selecting traits is quite another." This structure is used to…', o: ['contrast two ideas', 'list examples', 'express a condition', 'give a definition'], a: 0, sk: 'V' },
          { t: 'dict', say: 'The debate is far from settled and unlikely to be resolved soon.', gaps: [4, 5, 8, 11] },
        ],
        write: { prompt: 'Write a balanced essay paragraph: "Should gene editing of human embryos be allowed?"', min: 130, max: 220, must: ['proponents argue', 'opponents counter', 'on balance'], model: "Gene editing of human embryos raises some of the most profound ethical questions of our time. **Proponents argue** that, once the technique is safe, it would be irresponsible not to use it to eradicate devastating hereditary diseases. **Opponents counter** that the long-term effects of altering the human germline are unknown and that the technology could gradually shift from preventing illness to enhancing traits, deepening social inequality. **On balance**, a cautious approach seems wisest: clinical use on embryos should remain prohibited until safety is demonstrated beyond doubt, and any future authorisation should be limited to serious diseases and governed by strict international rules." },
      },
    ],
  },
  {
    id: 'culture', name: 'Culture, cinéma et séries', icon: '🎬', color: '#9b5de5', desc: 'Critiques, binge-watching, musique : l\'anglais des loisirs et de la culture.',
    units: [
      {
        id: 'cult1', lvl: 'B2', title: 'Talking about series', sub: 'Recommander, critiquer, éviter les spoilers',
        vocab: [['to binge-watch', 'regarder d\'affilée', 'We **binge-watched** the whole season.'], ['a spoiler', 'un divulgâcheur', 'No **spoilers**, please!'], ['a plot twist', 'un rebondissement', 'What a **plot twist**!'], ['the cast', 'la distribution (acteurs)', 'The **cast** is amazing.'], ['gripping', 'captivant', 'It\'s absolutely **gripping**.'], ['to be hooked', 'être accro', "I was **hooked** from the first episode."]],
        read: {
          title: 'Review: "The Lighthouse Keeper"',
          text: `Every so often a series comes along that you cannot stop thinking about, and "The Lighthouse Keeper" is one of them. Set on a remote Scottish island in the 1970s, it follows Elsie, a young widow who takes over her late husband's job tending the lighthouse — and soon begins to suspect that his death was no accident.
The first two episodes are slow, almost meditative, and some viewers may be tempted to give up. Don't. The patient build-up pays off spectacularly in episode three, which contains one of the most shocking plot twists of recent years.
The cast is outstanding. Newcomer Ailsa Grant gives a performance of remarkable restraint as Elsie, conveying fear and determination with barely a word. The island itself is almost a character: wind, rain and endless grey sea create an atmosphere that is as beautiful as it is oppressive.
If the series has a weakness, it is the final episode, which ties up the mystery a little too neatly. Still, that is a minor complaint. Six episodes, no filler, and a story that stays with you long after the credits roll: this is television at its best.`,
          qs: [
            { q: 'Where and when is the series set?', o: ['A Scottish island in the 1970s', 'London today', 'An Irish village in the 1950s', 'A ship in the 1990s'], a: 0 },
            { q: 'What does the reviewer say about the first two episodes?', o: ['They are slow but worth it', 'They are the best', 'They should be skipped', 'They are too violent'], a: 0 },
            { q: "How does the reviewer describe the lead actress's performance?", o: ['Subtle and controlled', 'Over the top', 'Disappointing', 'Comic'], a: 0 },
            { q: 'What is the main criticism?', o: ['The ending is too tidy', 'The cast is weak', 'It is too long', 'The setting is boring'], a: 0 },
          ],
        },
        listen: {
          intro: 'Deux amis parlent séries.',
          dlg: [
            { who: 'A', name: 'Jess', t: "Have you started that new crime series everyone's talking about?" },
            { who: 'B', name: 'Tom', t: "Started it? I binge-watched the whole thing at the weekend. I was hooked after the first episode." },
            { who: 'A', name: 'Jess', t: "No spoilers! I'm only on episode two. Is it worth carrying on? It feels a bit slow." },
            { who: 'B', name: 'Tom', t: "Trust me, stick with it. Episode three changes everything. I won't say any more." },
          ],
          qs: [
            { q: 'When did Tom watch the series?', o: ['At the weekend', 'Last night', 'On holiday', 'During lunch'], a: 0 },
            { q: "What is Jess's problem with the series?", o: ['She finds it a bit slow', 'She hates the actors', 'She can\'t find it', 'It is too scary'], a: 0 },
            { q: 'What does "stick with it" mean?', o: ['Keep watching', 'Stop watching', 'Watch it again', 'Watch it together'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: "Don't tell me the ending! No ___, please.", a: ['spoilers'], sk: 'V' },
          { t: 'trans', fr: "J'ai été accro dès le premier épisode.", a: ['I was hooked from the first episode', 'I was hooked from the very first episode', 'I got hooked from the first episode'], keys: ['hooked', 'first episode'] },
          { t: 'mcq', q: 'A film that is "as beautiful as it is oppressive" is…', o: ['both beautiful and oppressive', 'more beautiful than oppressive', 'neither beautiful nor oppressive', 'not beautiful'], a: 0, sk: 'G' },
          { t: 'dict', say: 'The patient build-up pays off in the third episode.', gaps: [2, 3, 4, 8] },
          { t: 'match', q: 'Associe.', pairs: [['a plot twist', 'un rebondissement'], ['the cast', 'les acteurs'], ['gripping', 'captivant'], ['the credits', 'le générique'], ['a sequel', 'une suite'], ['dubbed', 'doublé']], sk: 'V' },
        ],
        write: { prompt: 'Write a short review (no spoilers!) of a film or series you liked recently.', min: 80, max: 150, must: ['set in', 'the cast', 'I would recommend'], model: "\"Slow Horses\" is a spy series **set in** London that follows a group of failed MI5 agents sent to a run-down office where careers go to die. What makes it special is its mix of genuine tension and very dry humour. **The cast** is superb, especially Gary Oldman as their sarcastic, scruffy boss, who steals every scene he's in. The plots are clever without being confusing, and each season is short enough to watch in a weekend. **I would recommend** it to anyone who enjoys thrillers but is tired of glamorous, perfect heroes." },
      },
      {
        id: 'cult2', lvl: 'C1', title: 'Is streaming killing cinema?', sub: 'Argumenter sur un sujet culturel',
        vocab: [['a box-office hit', 'un succès au box-office', 'The film was a **box-office hit**.'], ['a release', 'une sortie (de film)', 'The **release** has been delayed.'], ['a blockbuster', 'un film à grand spectacle', 'Summer is the season of **blockbusters**.'], ['to dwindle', 'diminuer, s\'amenuiser', 'Audiences have **dwindled**.'], ['an arthouse film', 'un film d\'art et essai', 'She prefers **arthouse films**.'], ['a communal experience', 'une expérience collective', 'Cinema is a **communal experience**.']],
        read: {
          title: 'The big screen fights back',
          text: `For a while, it seemed only a matter of time before streaming platforms finished off the cinema. Audiences had dwindled for years, studios began releasing films online on the same day as in theatres, and the pandemic closed screens around the world for months.
And yet cinemas have proved surprisingly resilient. Major blockbusters still earn the bulk of their revenue in theatres, and occasional cultural phenomena have reminded everyone that people will happily pay to share an experience with a crowd. Laughing, gasping or crying alongside strangers remains something a living room cannot replicate.
What has changed is the middle of the market. Mid-budget dramas and comedies — once the backbone of cinema — now often go straight to streaming, where they compete for attention with endless series. Arthouse films, meanwhile, survive thanks to festivals, independent cinemas and a loyal audience.
Cinemas have responded by turning a trip to the movies into an event: reclining seats, premium sound, food and drink, special screenings with live introductions. The strategy works, but it comes at a price, and critics worry that cinema-going may become a luxury rather than the popular pastime it has been for a century.`,
          qs: [
            { q: 'Which films still make most of their money in theatres?', o: ['Big blockbusters', 'Arthouse films', 'Documentaries', 'Mid-budget dramas'], a: 0 },
            { q: 'What has happened to many mid-budget films?', o: ['They are released directly on streaming', 'They have disappeared completely', 'They are only shown at festivals', 'They have become blockbusters'], a: 0 },
            { q: 'How have cinemas adapted?', o: ['By offering a more premium experience', 'By lowering prices', 'By showing only old films', 'By closing at weekends'], a: 0 },
            { q: 'What is the critics\' concern?', o: ['Going to the cinema may become expensive and exclusive', 'Cinemas will show too many films', 'Streaming will become free', 'Films are getting too long'], a: 0 },
          ],
        },
        listen: {
          intro: 'Un critique de cinéma à la radio.',
          say: "I don't believe streaming will kill the cinema any more than television did in the nineteen-fifties. What it will do is force cinemas to justify the ticket price. If the experience is not better than watching at home, people will simply stay on the sofa.",
          qs: [
            { q: 'What comparison does the critic make?', o: ['With television in the 1950s', 'With radio in the 1920s', 'With theatre', 'With video games'], a: 0 },
            { q: 'According to the critic, what must cinemas do?', o: ['Offer an experience worth the price', 'Lower their prices', 'Show only blockbusters', 'Partner with streaming platforms'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Cinema audiences ___ for years before the recent recovery (diminuer).', a: ['dwindled', 'declined'], sk: 'V' },
          { t: 'trans', fr: "Rien ne remplace l'expérience collective d'une salle de cinéma.", a: ['Nothing replaces the communal experience of a cinema', 'Nothing can replace the communal experience of a cinema', 'Nothing replaces the shared experience of a cinema'], keys: ['nothing', 'replace', 'experience'] },
          { t: 'rewrite', task: 'Relie les deux phrases avec « whereas ».', src: 'Blockbusters thrive in cinemas. Mid-budget films go straight to streaming.', a: ['Blockbusters thrive in cinemas whereas mid-budget films go straight to streaming'], keys: ['whereas'], sk: 'W' },
          { t: 'mcq', q: 'Which word describes something that recovers quickly from difficulties?', o: ['resilient', 'reluctant', 'resentful', 'redundant'], a: 0, sk: 'V' },
          { t: 'diff', say: 'People will happily pay to share an experience with a crowd.', shown: 'People will gladly pay to share a moment with a crowd.', diffs: [2, 6] },
        ],
        write: { prompt: 'Do you prefer watching films at the cinema or at home? Justify your answer with two arguments and an example.', min: 100, max: 170, must: ['whereas', 'for instance', 'all things considered'], model: "I have to admit that I watch most films at home, **whereas** ten years ago I went to the cinema almost every week. Streaming is cheaper, more flexible, and I can pause whenever I want. However, some films deserve the big screen. **For instance**, I saw \"Dune\" in an IMAX cinema, and the sound and images were so overwhelming that watching it on my laptop afterwards felt like a completely different film. **All things considered**, I think the two can coexist: home for comfort and series, the cinema for the rare films that are an event." },
      },
      {
        id: 'cult3', lvl: 'C2', title: 'Literature and translation', sub: 'Langue littéraire et nuances',
        vocab: [['to convey', 'transmettre, rendre', 'It is hard to **convey** irony in translation.'], ['untranslatable', 'intraduisible', 'Some puns are **untranslatable**.'], ['a nuance', 'une nuance', 'Translators must capture every **nuance**.'], ['faithful (to)', 'fidèle (à)', 'Is it **faithful to** the original?'], ['wordplay', 'jeux de mots', 'The novel is full of **wordplay**.'], ['to render', 'rendre, traduire', 'How would you **render** this phrase in French?']],
        read: {
          title: 'The invisible artist',
          text: `A translator, it is often said, is most successful when nobody notices them. Readers of a novel translated from Japanese or Portuguese should feel that they are reading the author, not an intermediary. Yet this ideal of invisibility conceals a craft of extraordinary subtlety.
Consider humour. A pun works only because two meanings happen to coincide in one language; in another, they almost never do. The translator must choose between preserving the meaning and losing the joke, or inventing a new joke that serves the same purpose — a decision that some would call betrayal and others creative fidelity.
Register poses similar dilemmas. A character who speaks in a regional dialect may reveal class, origin and attitude in a few words. Render that dialect with a regional variety of the target language, and the character may seem bizarrely transplanted; erase it, and something essential is lost.
For these reasons, many translators reject the old opposition between "faithful" and "free" translation. Faithfulness, they argue, is owed not to individual words but to the effect the original has on its readers. Paradoxically, being faithful to that effect sometimes requires departing considerably from the letter of the text.`,
          qs: [
            { q: 'When is a translator said to be most successful?', o: ['When readers do not notice the translation', 'When the translation is literal', 'When they add footnotes', 'When they change the plot'], a: 0 },
            { q: 'Why are puns difficult to translate?', o: ['The double meaning rarely exists in another language', 'They are too long', 'They are rude', 'Readers dislike them'], a: 0 },
            { q: 'What problem does dialect create?', o: ['Equivalent dialects can feel out of place, but removing them loses meaning', 'Dialects are always easy to translate', 'Dialects never matter', 'Publishers ban them'], a: 0 },
            { q: 'According to many translators, what should a translation be faithful to?', o: ['The effect of the original on readers', 'Each individual word', 'The punctuation', 'The length of the book'], a: 0 },
          ],
        },
        listen: {
          intro: 'Une traductrice parle de son métier.',
          say: "People assume my job is to find the right word. In reality, I spend most of my time listening to the rhythm of a sentence. If the original is short and abrupt, my translation has to feel short and abrupt too, even if that means changing the vocabulary entirely.",
          qs: [
            { q: 'What does the translator spend most of her time on?', o: ['The rhythm of sentences', 'Looking up words in dictionaries', 'Talking to authors', 'Checking grammar'], a: 0 },
            { q: 'What is she willing to sacrifice?', o: ['The exact vocabulary', 'The rhythm', 'The meaning of the story', 'The author\'s name'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'It is notoriously difficult to ___ irony in another language (transmettre).', a: ['convey'], sk: 'V' },
          { t: 'trans', fr: "Ce jeu de mots est intraduisible.", a: ['This pun is untranslatable', 'This wordplay is untranslatable', 'That pun is untranslatable', 'This play on words is untranslatable'], keys: ['untranslatable'] },
          { t: 'rewrite', task: 'Commence par « Paradoxically, … » et utilise « requires ».', src: 'Being faithful to the original sometimes means moving away from its words.', a: ['Paradoxically being faithful to the original sometimes requires moving away from its words', 'Paradoxically being faithful to the original sometimes requires departing from its words'], keys: ['paradoxically', 'requires'], sk: 'W' },
          { t: 'mcq', q: '"Creative fidelity" is an example of…', o: ['an oxymoron (apparent contradiction)', 'a metaphor', 'an idiom', 'a pun'], a: 0, sk: 'V' },
          { t: 'dict', say: 'Faithfulness is owed not to individual words but to their effect.', gaps: [0, 2, 6, 10] },
        ],
        write: { prompt: 'Choose a French expression you find hard to translate into English. Explain why and propose two possible translations.', min: 100, max: 180, must: ['convey', 'nuance', 'whereas'], model: "The French expression \"l'esprit de l'escalier\" is surprisingly hard to translate. It describes the moment when you think of the perfect reply too late, once you have already left the conversation — literally \"on the staircase\". A literal translation, \"the spirit of the staircase\", would mean nothing to most English speakers, **whereas** a paraphrase such as \"thinking of the right answer too late\" is clear but loses the humour and the image. Interestingly, English sometimes borrows the French phrase directly, which suggests that no native expression can fully **convey** its **nuance**. In a novel, I would probably keep the French expression in italics and let the context explain it." },
      },
    ],
  },
];
