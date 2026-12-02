// Thèmes 5 à 8 : Voyage et expatriation, Santé et sport, Argent et finance, Environnement.
export const THEMES_B = [
  {
    id: 'travel', name: 'Voyage et vie à l\'étranger', icon: '✈️', color: '#f77f00', desc: 'Aéroport, hôtel, imprévus, expatriation et choc culturel.',
    units: [
      {
        id: 'trav1', lvl: 'B2', title: 'Travel trouble', sub: 'Gérer un vol annulé, une réclamation, un imprévu',
        vocab: [['a layover', 'une escale', 'We have a three-hour **layover** in Dubai.'], ['to rebook', 'rebooker, changer de réservation', 'They **rebooked** us on the next flight.'], ['compensation', 'une indemnisation', 'You may be entitled to **compensation**.'], ['an overbooked flight', 'un vol surréservé', 'The flight was **overbooked**.'], ['a boarding pass', 'une carte d\'embarquement', 'Have your **boarding pass** ready.'], ['to be stranded', 'être bloqué', 'We were **stranded** at the airport overnight.']],
        read: {
          title: 'Know your rights when your flight is cancelled',
          text: `Few things ruin a holiday faster than a cancelled flight. Yet many passengers are unaware that, depending on where they are flying, the law may protect them generously.
Under European rules, for example, if your flight is cancelled less than two weeks before departure, the airline must offer you a choice: a refund or an alternative flight to your destination. In many cases you are also entitled to financial compensation, which can reach several hundred euros depending on the distance of the flight — unless the cancellation was caused by "extraordinary circumstances" such as severe weather or air traffic control strikes.
While you wait, the airline must also provide care: meals and refreshments in proportion to the waiting time and, if you are stranded overnight, a hotel room and transport to it.
The key is to keep evidence. Take a photo of the departure board, keep your boarding pass and receipts for any expenses, and ask staff for the reason for the cancellation in writing. Airlines sometimes reject claims at first, hoping passengers will give up. A polite but firm follow-up, citing the relevant regulation, is often enough to change their mind.`,
          qs: [
            { q: 'What must the airline offer when a flight is cancelled at short notice?', o: ['A refund or another flight', 'Only a voucher', 'Nothing', 'A free holiday'], a: 0 },
            { q: 'When is compensation NOT usually paid?', o: ['In extraordinary circumstances like severe weather', 'On long flights', 'When the flight is full', 'At weekends'], a: 0 },
            { q: 'What should stranded passengers receive overnight?', o: ['A hotel room and transport', 'A new passport', 'Cash only', 'Free flights for a year'], a: 0 },
            { q: 'Why should you keep evidence?', o: ['To support a claim if the airline refuses', 'To post on social media', 'Because it is compulsory', 'To get a discount on food'], a: 0 },
          ],
        },
        listen: {
          intro: 'Au comptoir d\'une compagnie aérienne.',
          dlg: [
            { who: 'A', name: 'Passenger', t: "Hi, my flight to Boston has just been cancelled. What are my options?" },
            { who: 'B', name: 'Agent', t: "I'm very sorry about that. I can rebook you on tomorrow's flight at nine fifteen, or on a flight tonight via Frankfurt with a two-hour layover." },
            { who: 'A', name: 'Passenger', t: "I'd rather get there tonight. What time would I land?" },
            { who: 'B', name: 'Agent', t: "Just before midnight, local time. Here's your new boarding pass, and a meal voucher for the wait." },
          ],
          qs: [
            { q: 'What does the passenger choose?', o: ['The flight tonight via Frankfurt', "Tomorrow's direct flight", 'A refund', 'A train'], a: 0 },
            { q: 'How long is the layover?', o: ['Two hours', 'Nine hours', 'One hour', 'Fifteen minutes'], a: 0 },
            { q: 'What does the agent give the passenger?', o: ['A boarding pass and a meal voucher', 'Cash compensation', 'A hotel room', 'A free upgrade'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Because of the snowstorm, hundreds of passengers were ___ at the airport.', a: ['stranded'], sk: 'V' },
          { t: 'trans', fr: "Nous avons une escale de trois heures à Londres.", a: ['We have a three-hour layover in London', "We've got a three-hour layover in London", 'We have a three-hour stopover in London'], keys: ['three-hour', 'london'] },
          { t: 'dict', say: 'Please have your passport and boarding pass ready.', gaps: [1, 3, 5, 6] },
          { t: 'mcq', q: '"I\'d rather get there tonight" means…', o: ['I prefer to arrive tonight', 'I must arrive tonight', 'I will arrive tonight', 'I arrived last night'], a: 0, sk: 'G' },
          { t: 'diff', say: 'You may be entitled to compensation of up to six hundred euros.', shown: 'You might be entitled to a refund of up to six hundred euros.', diffs: [] },
        ],
        write: { prompt: 'Write a complaint email to an airline: your flight was cancelled, you waited 9 hours without food and you want compensation.', min: 90, max: 160, must: ['I am writing to', 'compensation', 'I look forward to'], model: "Dear Sir or Madam,\n**I am writing to** complain about the cancellation of flight AB123 from Paris to Dublin on 12 June. My booking reference is XK9P2L.\nThe flight was cancelled only two hours before departure, and I was rebooked on a flight that left nine hours later. During this time, no meals or refreshments were provided, despite my repeated requests.\nUnder EU Regulation 261/2004, I believe I am entitled to **compensation** of 250 euros, as well as a refund of my meal expenses (receipts attached).\n**I look forward to** your reply within 14 days.\nYours faithfully,\nLéa Bernard" },
      },
      {
        id: 'trav2', lvl: 'C1', title: 'Culture shock', sub: 'S\'installer dans un pays anglophone',
        vocab: [['culture shock', 'le choc culturel', 'I experienced real **culture shock**.'], ['to settle in', 's\'installer, s\'adapter', 'It took me months to **settle in**.'], ['small talk', 'les banalités (conversation légère)', 'British people love **small talk** about the weather.'], ['homesick', 'qui a le mal du pays', 'I was **homesick** during the first winter.'], ['an expat', 'un expatrié', 'There is a big **expat** community.'], ['to fit in', 's\'intégrer', 'I finally feel I **fit in**.']],
        read: {
          title: 'The four stages of living abroad',
          text: `Psychologists often describe adaptation to a new culture in four stages, and although not everyone experiences them in the same order, most expats recognise themselves in the description.
The first is the honeymoon phase. Everything feels exciting: the food, the architecture, even the different way people queue. Newcomers tend to notice what is better than at home and overlook the inconveniences.
Then comes frustration, sometimes called culture shock proper. Small differences that once seemed charming begin to irritate. Bureaucracy is baffling, jokes fall flat, and the effort of constantly operating in a second language becomes exhausting. This is when homesickness typically peaks.
The third stage is adjustment. Routines form, friendships develop, and the newcomer starts to understand the unwritten rules — for instance, that in Britain an invitation to "pop round any time" is not always meant literally.
Finally, many reach acceptance, or even a bicultural identity: they feel at home in both cultures, while seeing each more clearly. Interestingly, a fifth stage is increasingly discussed: reverse culture shock, the disorientation many feel when they eventually return home and discover that both they and their country have changed.`,
          qs: [
            { q: 'What characterises the honeymoon phase?', o: ['Enthusiasm and focusing on the positives', 'Homesickness', 'Anger at bureaucracy', 'Wanting to go home'], a: 0 },
            { q: 'When does homesickness usually peak?', o: ['During the frustration stage', 'During the honeymoon', 'During acceptance', 'After returning home'], a: 0 },
            { q: 'What does the example "pop round any time" illustrate?', o: ['Unwritten social rules', 'British generosity', 'Language mistakes', 'Bureaucracy'], a: 0 },
            { q: 'What is "reverse culture shock"?', o: ['Feeling lost when returning to your own country', 'Being shocked by a new culture', 'Rejecting your own culture', 'Learning a third language'], a: 0 },
          ],
        },
        listen: {
          intro: 'Une expatriée française raconte son arrivée à Manchester.',
          say: "The first month was wonderful. Then winter arrived, and I realised I didn't really have friends, just colleagues who were polite but distant. What changed everything was joining a running club. After a few weeks of muddy Sunday mornings, people started inviting me to the pub, and I finally felt I fitted in.",
          qs: [
            { q: 'When did things become difficult?', o: ['When winter arrived', 'In the first week', 'After a year', 'When she changed jobs'], a: 0 },
            { q: 'How did she describe her colleagues?', o: ['Polite but distant', 'Rude', 'Very friendly', 'Absent'], a: 0 },
            { q: 'What helped her integrate?', o: ['Joining a running club', 'Taking English lessons', 'Moving flat', 'Working from home'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'It took me almost a year to settle ___.', a: ['in'], sk: 'V' },
          { t: 'trans', fr: "J'ai eu le mal du pays pendant le premier hiver.", a: ['I was homesick during the first winter', 'I felt homesick during the first winter', 'I was homesick in the first winter'], keys: ['homesick', 'first winter'] },
          { t: 'mcq', q: 'Typical British small talk topic:', o: ['The weather', 'Salaries', 'Religion', 'Politics'], a: 0, sk: 'V' },
          { t: 'rewrite', task: 'Utilise « used to » (habitude passée).', src: 'When I lived in Spain, I had dinner at 10 p.m. every day.', a: ['When I lived in Spain I used to have dinner at 10 pm', 'When I lived in Spain I used to have dinner at 10 p.m.', 'I used to have dinner at 10 pm when I lived in Spain'], keys: ['used to have dinner'], sk: 'G' },
          { t: 'dict', say: 'Jokes fall flat and bureaucracy is baffling at first.', gaps: [1, 3, 5, 6] },
        ],
        write: { prompt: 'Write a message to a friend who is about to move abroad. Give three pieces of advice to fit in quickly.', min: 90, max: 150, must: ['fit in', 'small talk', "don't be afraid to"], model: "Hi Jules,\nI'm so excited for you! Having moved to Dublin three years ago, here's my advice to help you **fit in** quickly.\nFirst, join a club or a class as soon as you arrive — sport, music, anything. It's much easier to make friends when you share an activity.\nSecond, learn the art of **small talk**. Chatting about the weather or the weekend may seem pointless, but it's how relationships start.\nFinally, **don't be afraid to** say yes to invitations, even when you're tired. The first months are hard, but it gets so much better.\nGood luck!\nMaud" },
      },
      {
        id: 'trav3', lvl: 'C2', title: 'The ethics of tourism', sub: 'Surtourisme et voyage responsable',
        vocab: [['overtourism', 'le surtourisme', 'Venice suffers from **overtourism**.'], ['a carbon footprint', 'une empreinte carbone', 'Flying increases your **carbon footprint**.'], ['to be priced out', 'être chassé par les prix', 'Locals are being **priced out** of the centre.'], ['off the beaten track', 'hors des sentiers battus', 'We prefer places **off the beaten track**.'], ['a tourist trap', 'un attrape-touristes', 'That restaurant is a **tourist trap**.'], ['to curb', 'freiner, limiter', 'The city wants to **curb** cruise ships.']],
        read: {
          title: 'Loving places to death',
          text: `In a handful of destinations, residents have taken to the streets with an unusual message: tourists, go home. The protests may seem paradoxical in cities whose economies depend heavily on visitors, yet they reflect a growing sense that tourism, beyond a certain threshold, erodes the very qualities that made a place attractive.
The symptoms of overtourism are by now familiar. Historic centres are hollowed out as flats are converted into holiday rentals and residents are priced out. Local shops give way to souvenir outlets and tourist traps. Fragile natural sites suffer erosion and pollution, while infrastructure designed for a small population buckles under seasonal crowds.
Authorities have experimented with a range of remedies: entry fees for day-trippers, caps on cruise ships, limits on new hotels and restrictions on short-term lets. Critics argue that such measures risk turning cities into theme parks accessible only to the affluent, while supporters reply that without them, there may soon be little authentic left to visit.
Travellers, too, face a dilemma. Seeking out places off the beaten track spreads the benefits more widely but also risks exporting the problem. Perhaps the most responsible approach is the least glamorous: travelling less often, staying longer, visiting outside peak season, and spending money in ways that benefit the people who actually live there.`,
          qs: [
            { q: 'Why might the residents\' protests seem paradoxical?', o: ['Their cities depend on tourism financially', 'Tourists are welcome everywhere', 'The protests are illegal', 'Residents are tourists themselves'], a: 0 },
            { q: 'What does "hollowed out" suggest about historic centres?', o: ['They lose their residents and everyday life', 'They are being rebuilt', 'They become more crowded with locals', 'They are protected by law'], a: 0 },
            { q: 'What is a criticism of entry fees and caps?', o: ['Cities may become reserved for rich visitors', 'They are too cheap', 'They attract more tourists', 'They are never enforced'], a: 0 },
            { q: 'What does the author consider the most responsible approach?', o: ['Fewer, longer, off-peak trips benefiting locals', 'Only visiting famous cities', 'Never travelling again', 'Travelling only by cruise ship'], a: 0 },
          ],
        },
        listen: {
          intro: 'Un maire interviewé à la radio.',
          dlg: [
            { who: 'A', name: 'Journalist', t: "Mayor, critics say your new entry fee turns the old town into a museum. How do you respond?" },
            { who: 'B', name: 'Mayor', t: "I understand the concern, but doing nothing was not an option. On some days we had forty thousand visitors in a centre where barely ten thousand people live." },
            { who: 'A', name: 'Journalist', t: "And has it worked?" },
            { who: 'B', name: 'Mayor', t: "It's early days, but peak-day crowds are down by around a fifth, and the revenue goes directly into housing for local families." },
          ],
          qs: [
            { q: 'How many people live in the old town?', o: ['About 10,000', 'About 40,000', 'About 20,000', 'About 5,000'], a: 0 },
            { q: 'By how much have peak-day crowds fallen?', o: ['About 20%', 'About 50%', 'About 10%', 'They have not changed'], a: 0 },
            { q: 'What is the fee revenue used for?', o: ['Housing for local families', 'Tourist advertising', 'New hotels', 'Cruise terminals'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Young families are being priced ___ of the city centre.', a: ['out'], sk: 'V' },
          { t: 'trans', fr: "Nous préférons voyager hors des sentiers battus.", a: ['We prefer to travel off the beaten track', 'We prefer travelling off the beaten track', 'We prefer to go off the beaten track', 'We prefer travelling off the beaten path', 'We prefer to travel off the beaten path'], keys: ['off the beaten'] },
          { t: 'rewrite', task: 'Rends la phrase plus soutenue avec « Without such measures, … » + conditionnel.', src: 'If the city does nothing, there will soon be nothing authentic left.', a: ['Without such measures there would soon be nothing authentic left', 'Without such measures there would soon be little authentic left'], keys: ['without such measures', 'would'], sk: 'W' },
          { t: 'mcq', q: '"It\'s early days" means…', o: ["It's too soon to judge", "It's very early in the morning", 'It happened long ago', "It's a holiday"], a: 0, sk: 'V' },
          { t: 'dict', say: 'Tourism beyond a certain threshold erodes the qualities that made a place attractive.', gaps: [2, 4, 6, 11] },
        ],
        write: { prompt: 'Should popular cities charge tourists an entry fee? Write a nuanced argumentative paragraph.', min: 130, max: 210, must: ['overtourism', 'admittedly', 'nevertheless'], model: "Charging tourists an entry fee may sound like a contradiction for cities that rely on tourism, yet it is one of the few tools available against **overtourism**. **Admittedly**, a fee risks turning historic centres into open-air museums reserved for wealthier visitors, and it does little to address the underlying problem of short-term rentals pushing out residents. **Nevertheless**, a modest charge on day-trippers, combined with limits on cruise ships and holiday lets, can reduce peak crowds and fund housing for local families. The key is to treat the fee not as a source of profit but as a way of protecting the place for those who live there." },
      },
    ],
  },
  {
    id: 'health', name: 'Santé et sport', icon: '🏃', color: '#ef476f', desc: 'Médecin, bien-être, sport et alimentation.',
    units: [
      {
        id: 'hlth1', lvl: 'B2', title: 'At the doctor\'s', sub: 'Décrire des symptômes, comprendre un traitement',
        vocab: [['a symptom', 'un symptôme', 'What are your **symptoms**?'], ['a prescription', 'une ordonnance', 'I need a **prescription** for this.'], ['to sprain', 'se fouler', 'I **sprained** my ankle playing football.'], ['a sore throat', 'un mal de gorge', 'I have a **sore throat**.'], ['side effects', 'effets secondaires', 'Are there any **side effects**?'], ['to recover', 'se rétablir', 'She **recovered** quickly.']],
        read: {
          title: 'Getting the most out of a ten-minute appointment',
          text: `In many countries, a typical appointment with a general practitioner lasts around ten minutes. That is not much time to explain a problem, be examined and understand the treatment, so a little preparation goes a long way.
Before you go, write down your main symptoms, when they started and whether anything makes them better or worse. Doctors find it particularly helpful when patients describe pain precisely: is it sharp or dull, constant or does it come and go?
Bring a list of any medication you are already taking, including vitamins and herbal remedies, as some of these can interact with prescriptions.
During the appointment, start with your most important concern rather than leaving it until the end. Many doctors report that patients mention their real worry only as they are about to leave — the so-called "doorknob moment".
Finally, do not hesitate to ask questions. What are the possible side effects? How long should I take this for? When should I come back if things do not improve? A good doctor will be glad you asked.`,
          qs: [
            { q: 'Why is preparation important?', o: ['Appointments are short', 'Doctors are rude', 'It is required by law', 'It reduces the price'], a: 0 },
            { q: 'Why should you mention vitamins and herbal remedies?', o: ['They may interact with new medicine', 'They are always dangerous', 'The doctor sells them', 'They replace prescriptions'], a: 0 },
            { q: 'What is the "doorknob moment"?', o: ['Mentioning the real problem at the very end', 'Forgetting your coat', 'Arriving late', 'Paying at the door'], a: 0 },
            { q: 'Which question is NOT suggested in the text?', o: ['How much does the doctor earn?', 'What are the side effects?', 'How long should I take it?', 'When should I come back?'], a: 0 },
          ],
        },
        listen: {
          intro: 'Une consultation chez le médecin.',
          dlg: [
            { who: 'A', name: 'Doctor', t: "So, what seems to be the problem?" },
            { who: 'B', name: 'Patient', t: "I've had a sore throat and a high temperature for three days, and I feel exhausted." },
            { who: 'A', name: 'Doctor', t: "Let me have a look. Hmm, your throat is quite inflamed. I'm going to prescribe some antibiotics. Take one tablet twice a day, with food, for seven days." },
            { who: 'B', name: 'Patient', t: "Are there any side effects?" },
            { who: 'A', name: 'Doctor', t: "Some people get a slightly upset stomach. And make sure you finish the course, even if you feel better." },
          ],
          qs: [
            { q: 'How long has the patient been ill?', o: ['Three days', 'One week', 'Two days', 'A month'], a: 0 },
            { q: 'How should the patient take the medicine?', o: ['Twice a day with food for a week', 'Once a day for three days', 'Three times a day', 'Only when in pain'], a: 0 },
            { q: 'What is the doctor\'s final advice?', o: ['Complete the whole treatment', 'Stop when you feel better', 'Avoid food', 'Come back tomorrow'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'I ___ my ankle while running last week (se fouler).', a: ['sprained', 'twisted'], sk: 'V' },
          { t: 'trans', fr: "J'ai mal à la gorge depuis deux jours.", a: ["I've had a sore throat for two days", 'I have had a sore throat for two days'], keys: ['sore throat', 'for two days'], why: 'Present perfect + for : la douleur dure encore.' },
          { t: 'dict', say: 'Take one tablet twice a day after meals.', gaps: [1, 2, 3, 6] },
          { t: 'mcq', q: '"What seems to be the problem?" is said by…', o: ['a doctor', 'a patient', 'a pharmacist only', 'a receptionist only'], a: 0, sk: 'V' },
          { t: 'match', q: 'Associe le symptôme à sa traduction.', pairs: [['a headache', 'mal de tête'], ['a rash', 'une éruption cutanée'], ['dizzy', 'pris de vertiges'], ['a runny nose', 'le nez qui coule'], ['a cough', 'une toux'], ['swollen', 'enflé']], sk: 'V' },
        ],
        write: { prompt: 'Write an email to your manager explaining that you are ill and cannot come to work for two days.', min: 50, max: 100, must: ['unfortunately', 'symptoms', 'recover'], model: "Hi Karen,\n**Unfortunately**, I won't be able to come to work today or tomorrow. I've had a high temperature and flu-like **symptoms** since last night, and my doctor has advised me to rest.\nI've let Julien know about the client call this afternoon, and he has kindly agreed to cover it. I'll keep an eye on urgent emails if I can.\nI hope to **recover** quickly and be back on Thursday.\nBest regards,\nNina" },
      },
      {
        id: 'hlth2', lvl: 'C1', title: 'The science of sleep', sub: 'Comprendre un texte scientifique grand public',
        vocab: [['sleep deprivation', 'le manque de sommeil', '**Sleep deprivation** affects memory.'], ['circadian rhythm', 'le rythme circadien', 'Light regulates our **circadian rhythm**.'], ['to nap', 'faire une sieste', 'A short **nap** can boost alertness.'], ['drowsy', 'somnolent', 'This medicine may make you **drowsy**.'], ['to toss and turn', 'se tourner et se retourner', 'I **tossed and turned** all night.'], ['impaired', 'altéré, diminué', 'Judgement is **impaired** after a sleepless night.']],
        read: {
          title: 'Why we cannot "catch up" on sleep',
          text: `Many people treat sleep as a flexible resource: cut it during the week, repay the debt at the weekend. Research suggests the bargain is less favourable than it appears.
After just one night of severely restricted sleep, reaction times slow and judgement is impaired to a degree comparable with mild intoxication. Crucially, people consistently underestimate how affected they are; the tired brain is a poor judge of its own performance.
Over longer periods, chronic sleep deprivation has been linked to weight gain, weakened immunity, and a higher risk of cardiovascular disease. During deep sleep, the brain also appears to clear away waste products that accumulate while we are awake, a process some scientists believe may play a role in long-term brain health.
Weekend lie-ins can reduce sleepiness, but studies indicate they do not fully reverse the metabolic effects of a week of short nights. Moreover, sleeping late shifts our circadian rhythm, making it harder to fall asleep on Sunday evening — the familiar Monday-morning fog.
The most effective strategies are unglamorous: a consistent schedule, even at weekends; morning daylight; a cool, dark bedroom; and limiting caffeine after lunch. A short afternoon nap of twenty minutes can also help, provided it does not stretch into deeper sleep.`,
          qs: [
            { q: 'After one very short night, our performance is compared to…', o: ['being slightly drunk', 'being asleep', 'running a marathon', 'being hungry'], a: 0 },
            { q: 'Why is sleep deprivation particularly dangerous?', o: ['People underestimate how impaired they are', 'It is always visible', 'It only affects children', 'It improves reaction time'], a: 0 },
            { q: 'What is the problem with weekend lie-ins?', o: ['They disturb the circadian rhythm', 'They are too short', 'They cause weight loss', 'They are always harmful'], a: 0 },
            { q: 'What is said about naps?', o: ['Short ones can help if they stay short', 'They should last two hours', 'They are always harmful', 'They replace night sleep'], a: 0 },
          ],
        },
        listen: {
          intro: 'Conseil d\'un médecin à la radio.',
          say: "If you toss and turn for more than twenty minutes, get up. Go to another room, read something boring in dim light, and only go back to bed when you feel drowsy. Lying awake in bed teaches your brain that bed is a place for worrying, not sleeping.",
          qs: [
            { q: 'What should you do if you cannot sleep for 20 minutes?', o: ['Get up and do something calm elsewhere', 'Stay in bed and wait', 'Check your phone', 'Have a coffee'], a: 0 },
            { q: 'Why is lying awake in bed a problem?', o: ['Your brain associates bed with worrying', 'It is uncomfortable', 'It wakes your partner', 'It is cold'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'After a sleepless night, our judgement is ___ (altéré).', a: ['impaired'], sk: 'V' },
          { t: 'trans', fr: "Je me suis tourné et retourné toute la nuit.", a: ['I tossed and turned all night', 'I was tossing and turning all night', "I've been tossing and turning all night"], keys: ['toss', 'all night'] },
          { t: 'rewrite', task: 'Utilise « provided (that) ».', src: 'A nap can help, but only if it lasts less than twenty minutes.', a: ['A nap can help provided that it lasts less than twenty minutes', 'A nap can help provided it lasts less than twenty minutes', 'Provided it lasts less than twenty minutes a nap can help'], keys: ['provided'], sk: 'G' },
          { t: 'mcq', q: '"Moreover" introduces…', o: ['an additional argument', 'a contrast', 'a consequence', 'an example'], a: 0, sk: 'V' },
          { t: 'diff', say: 'A consistent schedule is the most effective strategy for better sleep.', shown: 'A regular schedule is the most efficient strategy for better sleep.', diffs: [] },
        ],
        write: { prompt: 'Write a short article for your company newsletter: "Three tips to sleep better".', min: 100, max: 170, must: ['consistent', 'drowsy', 'it is worth'], model: "Three tips to sleep better\nAre you tired of feeling tired? Here are three evidence-based tips.\n1. Keep a **consistent** schedule. Going to bed and waking up at the same time every day, weekends included, stabilises your body clock.\n2. Get daylight in the morning and dim the lights in the evening. Light is the strongest signal telling your brain when to be awake.\n3. If you can't sleep, get up. Read something calm in another room and return to bed only when you feel **drowsy**.\nNone of this is glamorous, but **it is worth** trying for two weeks: the results may surprise you." },
      },
      {
        id: 'hlth3', lvl: 'C2', title: 'Doping and fair play', sub: 'Débat éthique sur le sport de haut niveau',
        vocab: [['performance-enhancing drugs', 'produits dopants', 'He was caught taking **performance-enhancing drugs**.'], ['a level playing field', 'des conditions équitables', 'Rules aim to create **a level playing field**.'], ['to be stripped of', 'être déchu de', 'She was **stripped of** her medal.'], ['a loophole', 'une faille juridique', 'Some athletes exploit **loopholes**.'], ['to clamp down on', 'sévir contre', 'Authorities **clamped down on** doping.'], ['an exemption', 'une dérogation', 'He had a medical **exemption**.']],
        read: {
          title: 'Should we legalise doping?',
          text: `Every few years, a high-profile scandal revives an argument that once seemed unthinkable: since anti-doping efforts have failed to eliminate cheating, why not simply allow performance-enhancing drugs under medical supervision?
Advocates of this position make a superficially compelling case. Testing, they argue, is perpetually a step behind the cheats, who exploit new substances and loopholes such as dubious therapeutic exemptions. The current system therefore penalises the unlucky or the poorly advised rather than the dishonest, and it hardly guarantees a level playing field. Supervised use would at least bring the practice into the open and reduce the dangers of black-market products.
Opponents counter that this reasoning confuses the difficulty of enforcing a rule with its legitimacy. Legalisation would not create equality but an arms race in which athletes — including teenagers — would feel compelled to take ever greater risks with their health in order to remain competitive. It would also transform the nature of sport, shifting success from training and talent towards pharmacology and wealth.
There is, moreover, the question of what spectators value. Part of sport's appeal lies in witnessing the limits of the human body. If records were set by whoever had the best chemists, it is far from certain that audiences would continue to care.`,
          qs: [
            { q: 'What triggers renewed debate about legalising doping?', o: ['Major doping scandals', 'New world records', 'Medical discoveries', 'Falling audiences'], a: 0 },
            { q: 'According to advocates, who does the current system punish?', o: ['The unlucky or badly advised rather than the dishonest', 'Only the dishonest', 'Spectators', 'Coaches only'], a: 0 },
            { q: 'What do opponents mean by "an arms race"?', o: ['Athletes would take increasing risks to keep up', 'Countries would go to war', 'Sports would become violent', 'Testing would get cheaper'], a: 0 },
            { q: 'What is the final argument about spectators?', o: ['They may lose interest if records depend on chemistry', 'They want more drugs', 'They do not care about records', 'They prefer amateur sport'], a: 0 },
          ],
        },
        listen: {
          intro: 'Interview d\'une ancienne championne cycliste.',
          dlg: [
            { who: 'A', name: 'Journalist', t: "Some say testing will never catch everyone, so we should give up. What's your view?" },
            { who: 'B', name: 'Champion', t: "We don't legalise burglary just because the police can't catch every burglar. The rule still protects the clean athletes." },
            { who: 'A', name: 'Journalist', t: "But you competed against people who were later stripped of their titles." },
            { who: 'B', name: 'Champion', t: "Exactly. I lost a world title to someone who cheated. Nobody gives you back that moment on the podium." },
          ],
          qs: [
            { q: 'What analogy does the champion use?', o: ['Burglary and the police', 'A football match', 'School exams', 'Speed limits'], a: 0 },
            { q: 'What happened to the champion personally?', o: ['She lost a title to a cheat', 'She was caught doping', 'She retired injured', 'She became a coach'], a: 0 },
            { q: 'What is her position?', o: ['Doping should remain banned', 'Doping should be legalised', 'Testing should stop', 'Titles should not be removed'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'The cyclist was ___ of all his titles after the investigation.', a: ['stripped'], sk: 'V' },
          { t: 'trans', fr: "Les règles visent à garantir des conditions équitables.", a: ['The rules aim to ensure a level playing field', 'The rules aim to guarantee a level playing field', 'Rules aim to create a level playing field', 'The rules are meant to ensure a level playing field'], keys: ['level playing field'] },
          { t: 'rewrite', task: 'Commence par « It is far from certain that… »', src: 'Perhaps audiences would no longer care.', a: ['It is far from certain that audiences would still care', 'It is far from certain that audiences would continue to care'], keys: ['far from certain that audiences would'], sk: 'W' },
          { t: 'mcq', q: '"Superficially compelling" means…', o: ['convincing at first sight only', 'deeply convincing', 'completely absurd', 'very superficial and boring'], a: 0, sk: 'V' },
          { t: 'dict', say: 'This reasoning confuses the difficulty of enforcing a rule with its legitimacy.', gaps: [2, 5, 7, 11] },
        ],
        write: { prompt: 'Should performance-enhancing drugs be legalised in professional sport? Write a structured opinion with a counter-argument and a rebuttal.', min: 140, max: 230, must: ['level playing field', 'one might argue', 'this overlooks'], model: "The idea of legalising doping resurfaces with every scandal, but I remain convinced that it would be a mistake. **One might argue** that, since testing cannot catch every cheat, a regulated system would at least be honest and safer than the black market. **This overlooks**, however, the pressure such a system would create. If drugs were legal, clean athletes would be forced to choose between their health and their careers, and young competitors would be the first victims. Far from establishing a **level playing field**, legalisation would favour the richest teams with the best doctors. Rather than giving up, sport should invest in smarter testing, longer storage of samples and harsher sanctions for those who supply the drugs." },
      },
    ],
  },
  {
    id: 'money', name: 'Argent et finance', icon: '💰', color: '#2a9d8f', desc: 'Budget, banque, investissement et économie.',
    units: [
      {
        id: 'mon1', lvl: 'B2', title: 'Managing your budget', sub: 'Banque, dépenses, épargne',
        vocab: [['to save up (for)', 'économiser (pour)', "I'm **saving up for** a car."], ['an overdraft', 'un découvert', "I'm in my **overdraft** again."], ['a direct debit', 'un prélèvement automatique', 'The rent is paid by **direct debit**.'], ['to cut back on', 'réduire (ses dépenses en)', "I'm **cutting back on** eating out."], ['to afford', 'avoir les moyens de', "We can't **afford** a holiday this year."], ['a rainy-day fund', 'une épargne de précaution', 'Build a **rainy-day fund** first.']],
        read: {
          title: 'The 50/30/20 rule',
          text: `If budgeting sounds complicated, the 50/30/20 rule offers a simple starting point. The idea is to divide your income after tax into three categories.
Around 50 percent goes on needs: rent or mortgage, bills, groceries, transport and minimum debt repayments — everything you genuinely cannot avoid. About 30 percent covers wants: eating out, holidays, subscriptions, new clothes you do not strictly need. The remaining 20 percent is for the future: savings, investments and paying off debts faster.
The rule is not a law of nature. In expensive cities, needs may easily take 60 or 70 percent of a salary, and the proportions must be adjusted. Its value lies in forcing you to look at where your money actually goes.
Financial advisers generally recommend building a rainy-day fund before anything else — ideally three to six months of essential expenses — so that an unexpected bill does not push you into an overdraft or onto a credit card with a high interest rate.
Finally, automate what you can. Setting up a direct debit to a savings account on payday means you save first and spend what is left, rather than the other way round.`,
          qs: [
            { q: 'What does the 20% category cover?', o: ['Savings and paying off debt', 'Rent and bills', 'Holidays', 'Taxes'], a: 0 },
            { q: 'What does the author say about the rule?', o: ['It must be adapted to your situation', 'It is a strict law', 'It only works for the rich', 'It is useless'], a: 0 },
            { q: 'What should you build first, according to advisers?', o: ['An emergency fund', 'A share portfolio', 'A holiday fund', 'A credit card balance'], a: 0 },
            { q: 'Why automate savings on payday?', o: ['You save before spending', 'Banks require it', 'It earns double interest', 'It avoids taxes'], a: 0 },
          ],
        },
        listen: {
          intro: 'Deux colocataires parlent d\'argent.',
          dlg: [
            { who: 'A', name: 'Anna', t: "I'm in my overdraft again and it's only the twentieth. I don't know where my money goes." },
            { who: 'B', name: 'Rob', t: "Have you checked your subscriptions? I found I was paying for three streaming services I never used." },
            { who: 'A', name: 'Anna', t: "Probably. And I eat out way too much. I really need to cut back." },
            { who: 'B', name: 'Rob', t: "Try cooking at home on weekdays. I saved nearly two hundred pounds last month just doing that." },
          ],
          qs: [
            { q: "What is Anna's problem?", o: ['She runs out of money before the end of the month', 'She lost her job', 'She has too much money', 'Her bank closed'], a: 0 },
            { q: 'What did Rob discover?', o: ['He was paying for unused subscriptions', 'He had won money', 'His rent had increased', 'He had a new job'], a: 0 },
            { q: 'How much did Rob save by cooking at home?', o: ['Nearly £200', '£20', '£2,000', '£100'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: "We can't ___ a new car at the moment (avoir les moyens).", a: ['afford'], sk: 'V' },
          { t: 'trans', fr: "J'économise pour un voyage au Japon.", a: ["I'm saving up for a trip to Japan", 'I am saving up for a trip to Japan', "I'm saving for a trip to Japan", 'I am saving for a trip to Japan'], keys: ['saving', 'trip to japan'] },
          { t: 'spot', s: "I can't afford to buying a new phone this month.", bad: [4], fix: "I can't afford to buy a new phone this month.", sk: 'G' },
          { t: 'dict', say: 'Set up a direct debit to your savings account on payday.', gaps: [1, 4, 5, 8] },
          { t: 'mcq', q: '"Cut back on" means…', o: ['reduce', 'increase', 'stop completely', 'borrow'], a: 0, sk: 'V' },
        ],
        write: { prompt: 'A friend always runs out of money. Write them a message with practical advice (at least three tips).', min: 70, max: 130, must: ['cut back on', 'afford', 'rainy-day fund'], model: "Hey Sam,\nI know money's been tight lately, so here are a few ideas that really helped me.\nFirst, check your bank statements and cancel any subscriptions you don't use. Then try to **cut back on** takeaways — cooking at home twice more a week makes a huge difference.\nAlso, set up an automatic transfer to a savings account on payday, even just 50 pounds. Over time you'll build a **rainy-day fund**, so you won't panic when an unexpected bill arrives.\nFinally, before buying something big, wait 48 hours and ask yourself if you can really **afford** it.\nGood luck!" },
      },
      {
        id: 'mon2', lvl: 'C1', title: 'Investing for beginners', sub: 'Actions, risques, intérêts composés',
        vocab: [['compound interest', 'les intérêts composés', '**Compound interest** is a powerful force.'], ['an index fund', 'un fonds indiciel', 'I invest in a low-cost **index fund**.'], ['to diversify', 'diversifier', "Don't forget to **diversify**."], ['volatile', 'volatil, instable', 'Crypto is extremely **volatile**.'], ['returns', 'les rendements', 'Past **returns** are no guarantee of future results.'], ['a fee', 'des frais', 'High **fees** eat into your returns.']],
        read: {
          title: 'Time in the market beats timing the market',
          text: `Ask professional investors for the single most important factor in building wealth and many will give the same unexciting answer: time. Thanks to compound interest, returns themselves generate returns, so money invested early has decades to grow. Someone who invests modest sums from their twenties may well end up with more than someone who invests far larger amounts starting in their forties.
Beginners are often tempted to pick individual shares or to wait for "the right moment" to buy. The evidence is not encouraging. Even professional fund managers frequently fail to beat the market over the long term, especially once their fees are taken into account. Attempting to time the market is equally hazardous: missing just a handful of the best days over a decade can dramatically reduce overall returns.
For this reason, many advisers recommend low-cost index funds, which simply track a broad market and therefore offer instant diversification. Fees matter more than most people realise: a difference of one percentage point a year can consume a significant share of the final pot.
None of this removes risk. Markets are volatile, and investments can fall sharply. The crucial question is not whether prices will drop — they will — but whether you can afford to leave your money untouched until they recover.`,
          qs: [
            { q: 'Why is starting early so important?', o: ['Compound interest has more time to work', 'Shares are cheaper for young people', 'Banks give bonuses', 'Taxes are lower'], a: 0 },
            { q: 'What does the text say about professional fund managers?', o: ['Many fail to beat the market after fees', 'They always win', 'They charge no fees', 'They only invest in crypto'], a: 0 },
            { q: 'Why are index funds recommended?', o: ['They are cheap and diversified', 'They never lose money', 'They guarantee high returns', 'They avoid all risk'], a: 0 },
            { q: 'What is the "crucial question" for investors?', o: ['Whether they can leave money invested until prices recover', 'Whether prices will fall', 'Which share to buy', 'When to sell everything'], a: 0 },
          ],
        },
        listen: {
          intro: 'Une conseillère financière répond à une question.',
          say: "Should you invest if you still have credit card debt? Usually not. If your card charges twenty percent interest, paying it off is like getting a guaranteed twenty percent return. No investment can promise that.",
          qs: [
            { q: "What is the adviser's recommendation?", o: ['Pay off credit card debt first', 'Invest before paying debt', 'Open more credit cards', 'Buy shares with your card'], a: 0 },
            { q: 'Why?', o: ['Repaying high-interest debt is a guaranteed gain', 'Shares are too risky', 'Banks forbid it', 'Interest rates are low'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: "Don't put all your eggs in one basket: ___ your investments.", a: ['diversify'], sk: 'V' },
          { t: 'trans', fr: "Les performances passées ne garantissent pas les résultats futurs.", a: ['Past performance is no guarantee of future results', 'Past performance does not guarantee future results', 'Past returns are no guarantee of future results', 'Past performance is not a guarantee of future results'], keys: ['past', 'future results'] },
          { t: 'rewrite', task: 'Phrase comparative avec « the… the… ».', src: 'If you start investing earlier, your money grows more.', a: ['The earlier you start investing the more your money grows', 'The earlier you start investing the more your money will grow', 'The earlier you start the more your money grows'], keys: ['the earlier', 'the more'], sk: 'G' },
          { t: 'mcq', q: '"Nest egg" means…', o: ['savings for the future', 'a risky investment', 'a bank loan', 'a breakfast'], a: 0, sk: 'V' },
          { t: 'diff', say: 'High fees can consume a significant share of your final returns.', shown: 'High costs can consume a large share of your final returns.', diffs: [] },
        ],
        write: { prompt: 'Explain to a 20-year-old cousin why they should start investing small amounts now. Use at least one example with numbers.', min: 100, max: 170, must: ['compound interest', 'the earlier', 'volatile'], model: "Hi Léo,\nYou asked me whether it's worth investing when you only earn a little. The answer is yes, because of **compound interest**: your gains start producing gains of their own.\nFor example, if you invest 100 euros a month from age 20 and earn an average of 6% a year, you could have around 200,000 euros by 60. If you wait until 35, you'd end up with roughly half that, even investing the same monthly amount. **The earlier** you start, the more time does the work for you.\nJust remember that markets are **volatile**: some years you'll lose money. Choose a cheap index fund, don't panic when prices fall, and only invest money you won't need for many years.\nCheers,\nCamille" },
      },
      {
        id: 'mon3', lvl: 'C2', title: 'Inflation explained', sub: 'Économie : comprendre et expliquer',
        vocab: [['the cost of living', 'le coût de la vie', 'The **cost of living** has soared.'], ['purchasing power', 'le pouvoir d\'achat', 'Inflation erodes **purchasing power**.'], ['to hike interest rates', 'relever les taux', 'The central bank **hiked interest rates**.'], ['a wage-price spiral', 'une spirale prix-salaires', 'Economists feared a **wage-price spiral**.'], ['to stifle', 'étouffer', 'High rates can **stifle** growth.'], ['a recession', 'une récession', 'The country narrowly avoided a **recession**.']],
        read: {
          title: 'The central bank\'s dilemma',
          text: `When prices rise rapidly, central banks reach for their principal tool: interest rates. By making borrowing more expensive, higher rates cool demand — households postpone large purchases, firms delay investment — and, eventually, price growth slows. The mechanism is blunt, however, and notoriously slow-acting; its full effects may take a year or more to materialise.
The difficulty is that not all inflation is alike. When prices rise because consumers are spending more than the economy can produce, raising rates addresses the root cause. When they rise because of a supply shock — an energy crisis, say, or disrupted supply chains — higher rates cannot conjure up more oil or more microchips. They merely reduce demand until it matches the diminished supply, at the cost of slower growth and job losses.
Central bankers nevertheless argue that inaction carries its own dangers. If households and firms come to expect persistently high inflation, workers demand larger pay rises and companies pre-emptively raise prices, potentially triggering a wage-price spiral that becomes self-sustaining. Keeping expectations "anchored" is therefore considered paramount.
The result is a delicate balancing act. Raise rates too little and inflation becomes entrenched; raise them too far and you risk stifling growth or tipping the economy into recession. Rarely is it clear, at the time, which mistake is being made.`,
          qs: [
            { q: 'How do higher interest rates reduce inflation?', o: ['By reducing demand', 'By increasing supply', 'By printing money', 'By raising wages'], a: 0 },
            { q: 'Why are rate rises less effective against supply shocks?', o: ['They cannot increase the supply of goods', 'They act too fast', 'They increase demand', 'They are illegal in a crisis'], a: 0 },
            { q: 'What is meant by keeping expectations "anchored"?', o: ['Preventing people from expecting continued high inflation', 'Keeping prices fixed by law', 'Stopping wage increases', 'Tying the currency to gold'], a: 0 },
            { q: 'What does the last sentence suggest?', o: ['It is hard to know in real time whether policy is right', 'Central banks never make mistakes', 'Recessions are always caused by inflation', 'Rates should never change'], a: 0 },
          ],
        },
        listen: {
          intro: 'Extrait d\'un journal économique.',
          say: "The central bank left interest rates unchanged today, but signalled that further hikes were possible if inflation did not continue to ease. Markets had largely expected the decision, and the pound was little changed against the dollar.",
          qs: [
            { q: 'What did the central bank do?', o: ['Kept interest rates the same', 'Raised rates', 'Cut rates', 'Resigned'], a: 0 },
            { q: 'How did the markets react?', o: ['Very little; the decision was expected', 'They crashed', 'They rose sharply', 'They closed'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Inflation steadily erodes our purchasing ___.', a: ['power'], sk: 'V' },
          { t: 'trans', fr: "La banque centrale a relevé ses taux pour la troisième fois cette année.", a: ['The central bank raised its rates for the third time this year', 'The central bank has raised interest rates for the third time this year', 'The central bank hiked its rates for the third time this year', 'The central bank raised interest rates for the third time this year'], keys: ['central bank', 'third time this year'] },
          { t: 'rewrite', task: 'Commence par « Rarely… » (inversion).', src: 'It is rarely clear at the time which mistake is being made.', a: ['Rarely is it clear at the time which mistake is being made'], keys: ['rarely is it clear'], sk: 'G' },
          { t: 'mcq', q: '"Blunt" (as in "a blunt tool") means…', o: ['imprecise', 'sharp', 'cheap', 'new'], a: 0, sk: 'V' },
          { t: 'dict', say: 'Raise rates too far and you risk tipping the economy into recession.', gaps: [0, 2, 7, 11] },
        ],
        write: { prompt: 'Explain in simple terms to a teenager why prices go up (inflation) and what a central bank can do about it.', min: 120, max: 200, must: ['purchasing power', 'interest rates', 'in other words'], model: "Imagine that everyone suddenly has more money to spend, but shops have the same number of products. Sellers can raise their prices because people are willing to pay. That's inflation: the general rise in prices over time. **In other words**, the same 10 euros buys a little less each year, which means your **purchasing power** falls.\nTo fight it, the central bank can raise **interest rates**. Borrowing becomes more expensive, so people and companies spend less, and prices stop rising so fast.\nThe problem is that if rates go up too much, companies may stop hiring and the economy can slow down. So central banks are always trying to find the right balance, a bit like driving a car with a very slow brake." },
      },
    ],
  },
  {
    id: 'env', name: 'Environnement', icon: '🌱', color: '#43aa8b', desc: 'Climat, énergie, consommation responsable : comprendre et argumenter.',
    units: [
      {
        id: 'env1', lvl: 'B2', title: 'Living greener', sub: 'Gestes du quotidien, déchets, recyclage',
        vocab: [['single-use plastic', 'plastique à usage unique', 'Many countries have banned **single-use plastic**.'], ['to recycle', 'recycler', 'Do you **recycle** glass?'], ['compost', 'le compost', 'We turn food waste into **compost**.'], ['to reduce waste', 'réduire les déchets', 'The first step is to **reduce waste**.'], ['second-hand', 'd\'occasion', 'I buy most of my clothes **second-hand**.'], ['eco-friendly', 'écologique', 'Is this product really **eco-friendly**?']],
        read: {
          title: 'Reduce, reuse… and only then recycle',
          text: `Recycling has become a symbol of environmental good behaviour, but experts point out that it should be the last resort rather than the first. The well-known slogan "reduce, reuse, recycle" lists the steps in order of importance.
Reducing comes first because the most sustainable product is the one that is never made. Every item requires raw materials, energy and transport long before it reaches us. Buying less, choosing durable goods and repairing things when they break have a far greater impact than sorting our rubbish carefully.
Reusing comes second. Refillable bottles, cloth bags and second-hand furniture keep objects in use for longer. The second-hand clothing market in particular has grown rapidly, helped by apps that make buying and selling easy.
Recycling is still useful, but it has limits. Many plastics can only be recycled once or twice before their quality becomes too poor, and a significant share of what we put in recycling bins ends up being burned or sent abroad.
Composting food waste is another simple step: in many households, food makes up a large part of the rubbish, and compost returns nutrients to the soil instead of producing methane in landfill sites.`,
          qs: [
            { q: 'Why is "reduce" the most important step?', o: ['Products not made have no environmental cost', 'Recycling is illegal', 'It saves time', 'Shops prefer it'], a: 0 },
            { q: 'What has helped the second-hand clothing market grow?', o: ['Apps for buying and selling', 'New laws', 'Higher wages', 'Fashion shows'], a: 0 },
            { q: 'What is a limit of plastic recycling?', o: ['Plastic loses quality after one or two cycles', 'It is too cheap', 'It is always burned', 'It cannot be collected'], a: 0 },
            { q: 'What happens to food waste in landfill?', o: ['It produces methane', 'It becomes compost', 'It disappears quickly', 'It is recycled into plastic'], a: 0 },
          ],
        },
        listen: {
          intro: 'Deux voisins parlent de recyclage.',
          dlg: [
            { who: 'A', name: 'Mia', t: "Do you know if pizza boxes go in the recycling? They're cardboard, right?" },
            { who: 'B', name: 'Joe', t: "Only if they're clean. If they're covered in grease, they go in the general waste, or the compost if your council accepts it." },
            { who: 'A', name: 'Mia', t: "I had no idea. I've been putting them in the recycling for years." },
            { who: 'B', name: 'Joe', t: "Don't worry, so did I until last month. The council sent a leaflet explaining it." },
          ],
          qs: [
            { q: 'When can pizza boxes be recycled?', o: ['When they are clean', 'Always', 'Never', 'Only on Mondays'], a: 0 },
            { q: 'How did Joe find out?', o: ['From a council leaflet', 'On TV', 'From Mia', 'At work'], a: 0 },
            { q: 'What has Mia been doing?', o: ['Putting greasy boxes in the recycling', 'Burning boxes', 'Composting everything', 'Never recycling'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'I buy most of my furniture ___-hand.', a: ['second'], sk: 'V' },
          { t: 'trans', fr: "Le produit le plus écologique est celui qu'on n'achète pas.", a: ["The most eco-friendly product is the one you don't buy", 'The greenest product is the one you do not buy', "The greenest product is the one you don't buy", 'The most eco-friendly product is the one you do not buy'], keys: ['product', 'the one', 'buy'] },
          { t: 'dict', say: 'Repairing things when they break has a far greater impact.', gaps: [0, 4, 6, 8] },
          { t: 'mcq', q: '"So did I" in "Don\'t worry, so did I" means…', o: ['I did the same', 'I disagree', 'I did not', 'I will do it'], a: 0, sk: 'G' },
          { t: 'spot', s: 'Recycling is useful but it has its limits and it should be the last resort.', bad: [], fix: 'La phrase est correcte.', sk: 'G' },
        ],
        write: { prompt: 'Write a short post for your building\'s noticeboard encouraging neighbours to reduce waste (3 ideas).', min: 70, max: 130, must: ['reduce waste', 'second-hand', 'compost'], model: "Let's **reduce waste** together!\nDear neighbours,\nOur building produces a huge amount of rubbish every week. Here are three easy ideas:\n1. Bring your own bags and containers when shopping.\n2. Before throwing something away, offer it to others: we've set up a **second-hand** shelf in the entrance hall for books, toys and kitchen items.\n3. Use the new **compost** bin in the courtyard for fruit and vegetable peelings.\nSmall changes, big difference. Thank you!\nThe residents' committee" },
      },
      {
        id: 'env2', lvl: 'C1', title: 'The energy transition', sub: 'Renouvelables, nucléaire, stockage',
        vocab: [['renewables', 'les énergies renouvelables', '**Renewables** now supply a third of our electricity.'], ['intermittent', 'intermittent', 'Solar and wind are **intermittent**.'], ['the grid', 'le réseau électrique', 'The **grid** needs modernising.'], ['to phase out', 'supprimer progressivement', 'Coal will be **phased out** by 2030.'], ['carbon-neutral', 'neutre en carbone', 'The goal is to be **carbon-neutral** by 2050.'], ['storage', 'le stockage', 'Battery **storage** is getting cheaper.']],
        read: {
          title: 'When the wind doesn\'t blow',
          text: `The cost of solar panels and wind turbines has fallen so dramatically over the past decade that, in many regions, they are now the cheapest source of new electricity ever built. The challenge of the energy transition is therefore shifting from cost to reliability.
Unlike gas or coal plants, solar and wind are intermittent: they produce power when the sun shines and the wind blows, not necessarily when demand peaks. A cold, still winter evening is the nightmare scenario for a grid dominated by renewables.
Several solutions are being combined. Batteries can store surplus electricity for a few hours, smoothing daily fluctuations, but they are not yet practical for covering weeks of low wind. Stronger interconnections between countries allow electricity to flow from where it is windy to where it is calm. Demand can also be made more flexible — for instance, by charging electric cars when power is abundant and cheap.
For longer gaps, countries are making different choices. Some are investing in nuclear power, which produces low-carbon electricity around the clock but is expensive and slow to build. Others rely on hydroelectric reservoirs or are betting on hydrogen produced from surplus renewable power.
There is no single blueprint. What is clear is that phasing out fossil fuels requires rethinking not just how electricity is produced, but how the entire grid is managed.`,
          qs: [
            { q: 'What is now the main challenge of the energy transition?', o: ['Reliability of supply', 'The cost of solar panels', 'Public opinion', 'Lack of wind'], a: 0 },
            { q: 'What is the "nightmare scenario" for a renewable grid?', o: ['A cold, windless winter evening', 'A sunny summer day', 'A windy night', 'A holiday weekend'], a: 0 },
            { q: 'What is the limitation of batteries?', o: ['They cannot yet cover long periods of low wind', 'They are too expensive to exist', 'They pollute the air', 'They only work in summer'], a: 0 },
            { q: 'What is said about nuclear power?', o: ['Low-carbon and constant, but costly and slow to build', 'Cheap and quick to build', 'Intermittent', 'Banned everywhere'], a: 0 },
          ],
        },
        listen: {
          intro: 'Une ingénieure explique la flexibilité de la demande.',
          say: "Imagine millions of electric cars plugged in at night. If they all charge at six p.m., the grid struggles. But if smart chargers wait until the wind picks up or demand falls, those same cars become a giant flexible battery for the whole country.",
          qs: [
            { q: 'What problem does the engineer describe?', o: ['Everyone charging cars at the same time', 'Cars running out of battery', 'Too much wind', 'Broken chargers'], a: 0 },
            { q: 'What solution does she propose?', o: ['Smart chargers that choose the best time', 'Banning electric cars', 'Building more coal plants', 'Charging only at 6 p.m.'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'The government plans to phase ___ coal power by 2030.', a: ['out'], sk: 'V' },
          { t: 'trans', fr: "Le solaire et l'éolien sont des énergies intermittentes.", a: ['Solar and wind are intermittent energy sources', 'Solar and wind power are intermittent', 'Solar and wind energy are intermittent', 'Solar and wind are intermittent'], keys: ['solar', 'wind', 'intermittent'] },
          { t: 'rewrite', task: 'Utilise « Unlike… ».', src: 'Gas plants can produce power at any time. Wind turbines cannot.', a: ['Unlike gas plants wind turbines cannot produce power at any time', 'Unlike wind turbines gas plants can produce power at any time'], keys: ['unlike'], sk: 'W' },
          { t: 'mcq', q: '"There is no single blueprint" means…', o: ['There is no one model that suits everyone', 'There are no plans at all', 'The plan is secret', 'The plan is blue'], a: 0, sk: 'V' },
          { t: 'diff', say: 'Battery storage can smooth daily fluctuations in supply.', shown: 'Battery storage can reduce daily variations in supply.', diffs: [] },
        ],
        write: { prompt: 'Should your country invest more in nuclear power or in renewables? Give a reasoned opinion.', min: 120, max: 200, must: ['renewables', 'intermittent', 'while'], model: "In my view, the question should not be nuclear power or **renewables**, but how to combine them. Solar and wind are now the cheapest sources of new electricity and can be built quickly, so they should form the backbone of the system. However, they are **intermittent**, and batteries cannot yet cover long periods without wind or sun.\nThis is where nuclear power has a role to play. **While** new reactors are expensive and slow to build, they provide constant low-carbon electricity that complements renewables during winter evenings.\nI would therefore invest massively in renewables and the grid, **while** maintaining existing nuclear plants as long as they are safe." },
      },
      {
        id: 'env3', lvl: 'C2', title: 'Climate responsibility', sub: 'Justice climatique et argumentation avancée',
        vocab: [['historical emissions', 'émissions historiques', 'Rich nations bear most **historical emissions**.'], ['to shoulder the burden', 'porter le fardeau', 'Who should **shoulder the burden** of adaptation?'], ['greenwashing', 'écoblanchiment', "That advert is pure **greenwashing**."], ['to offset', 'compenser', 'Airlines invite passengers to **offset** emissions.'], ['a tipping point', 'un point de bascule', 'Scientists warn of climate **tipping points**.'], ['mitigation', 'l\'atténuation', 'Both **mitigation** and adaptation are needed.']],
        read: {
          title: 'Who pays for a warming world?',
          text: `International climate negotiations have long been shaped by an uncomfortable asymmetry. The countries most exposed to rising seas, droughts and extreme weather are frequently those that have contributed least to the problem, while the wealthiest economies are responsible for the bulk of historical emissions. This imbalance underpins the principle of "common but differentiated responsibilities": all countries must act, but not to the same extent.
Translating that principle into concrete commitments has proved fraught. Developing nations argue that richer countries should shoulder the burden of both mitigation — reducing emissions — and adaptation, and should also compensate for unavoidable losses. Wealthy nations, while broadly accepting a moral obligation, are wary of open-ended liability and point out that several emerging economies are now among the largest emitters in absolute terms.
Corporate responsibility raises parallel questions. Companies increasingly pledge to become "net zero", yet many rely heavily on purchasing offsets whose environmental integrity is contested. Critics denounce such strategies as greenwashing, arguing that they allow emissions to continue while conferring a veneer of virtue.
As scientists warn that certain tipping points — the collapse of ice sheets, for instance — may be irreversible once crossed, the debate over fairness is acquiring a new urgency. Arguably, the greatest injustice would be to allow the quarrel over who should act to delay action altogether.`,
          qs: [
            { q: 'What is the "uncomfortable asymmetry"?', o: ['Those suffering most have contributed least', 'Rich countries suffer most', 'All countries emit equally', 'Poor countries refuse to negotiate'], a: 0 },
            { q: 'What concern do wealthy nations raise?', o: ['Unlimited financial liability and large emissions from emerging economies', 'They deny climate change', 'They refuse any obligation', 'They want to stop all trade'], a: 0 },
            { q: 'Why are some net-zero pledges criticised?', o: ['They rely on offsets of doubtful value', 'They are too ambitious', 'They are illegal', 'They ban flights'], a: 0 },
            { q: 'What is the author\'s concluding point?', o: ['Arguing about fairness must not delay action', 'Rich countries should do nothing', 'Tipping points are a myth', 'Offsets solve everything'], a: 0 },
          ],
        },
        listen: {
          intro: 'Une négociatrice d\'un État insulaire s\'exprime.',
          say: "For my country, this is not an abstract debate about percentages. A rise of half a degree may decide whether our children grow up on the islands where their grandparents were born. We are not asking for charity. We are asking those who caused the problem to help us survive it.",
          qs: [
            { q: 'What does the speaker say is at stake for her country?', o: ['Whether people can keep living on their islands', 'Tourism revenue', 'Fishing quotas', 'A trade deal'], a: 0 },
            { q: 'How does she describe her request?', o: ['Not charity but responsibility', 'A demand for charity', 'A business proposal', 'A threat'], a: 0 },
          ],
        },
        ex: [
          { t: 'gap', q: 'Calling a product "green" without evidence is known as ___.', a: ['greenwashing'], sk: 'V' },
          { t: 'trans', fr: "Les pays riches devraient porter le fardeau de l'adaptation.", a: ['Rich countries should shoulder the burden of adaptation', 'Wealthy countries should shoulder the burden of adaptation', 'Rich nations should shoulder the burden of adaptation', 'Rich countries should bear the burden of adaptation'], keys: ['should', 'burden', 'adaptation'] },
          { t: 'rewrite', task: 'Réécris avec une phrase clivée « What… is… ».', src: 'The world needs faster action, not more promises.', a: ['What the world needs is faster action not more promises', 'What the world needs is faster action'], keys: ['what the world needs is'], sk: 'G' },
          { t: 'mcq', q: '"Fraught" (as in "has proved fraught") means…', o: ['full of difficulties', 'easy', 'quick', 'successful'], a: 0, sk: 'V' },
          { t: 'dict', say: 'Certain tipping points may be irreversible once crossed.', gaps: [1, 2, 5, 7] },
        ],
        write: { prompt: '"Individuals cannot solve climate change; only governments and companies can." Discuss in a structured essay paragraph.', min: 150, max: 240, must: ['admittedly', 'it would be misleading to', 'ultimately'], model: "**Admittedly**, the scale of the climate crisis dwarfs the impact of any single person. A household that recycles diligently will barely register against the emissions of a coal-fired power station, and it is governments that set carbon prices, building standards and energy policy. Yet **it would be misleading to** conclude that individual choices are irrelevant. Collectively, consumer behaviour shapes markets: the rapid growth of electric cars and plant-based foods owes much to individual demand. Citizens also act politically, voting for ambitious leaders and pressuring companies to abandon greenwashing. **Ultimately**, the dichotomy is false: systemic change requires governments and businesses to act, but they rarely do so without public pressure from individuals." },
      },
    ],
  },
];
