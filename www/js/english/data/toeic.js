// Trois tests au format TOEIC Listening & Reading (version courte : 35 questions chacun).
// Parties 2, 3, 4 (écoute) et 5, 6, 7 (lecture). Le score est converti sur 990 dans progress.js.
const P2 = { part: 2, sec: 'L', title: 'Question-Response', how: 'Écoute une question puis trois réponses (A, B, C). Choisis la réponse la plus logique. Les réponses ne sont pas écrites.' };
const P3 = { part: 3, sec: 'L', title: 'Conversations', how: 'Écoute la conversation, puis réponds aux questions.' };
const P4 = { part: 4, sec: 'L', title: 'Short Talks', how: 'Écoute l\'annonce ou le message, puis réponds aux questions.' };
const P5 = { part: 5, sec: 'R', title: 'Incomplete Sentences', how: 'Choisis le mot ou l\'expression qui complète la phrase.' };
const P6 = { part: 6, sec: 'R', title: 'Text Completion', how: 'Lis le texte et choisis ce qui complète chaque blanc.' };
const P7 = { part: 7, sec: 'R', title: 'Reading Comprehension', how: 'Lis le document et réponds aux questions.' };
const q2 = (say, o, a, why) => ({ t: 'listen', spoken: true, say, o, a, why, lvl: 'B2' });
const q5 = (q, o, a, why, lvl = 'B2') => ({ t: 'mcq', q, o, a, why, lvl, sk: 'G' });
import { TOEIC_MORE } from './toeic_more.js';

const TOEIC_BASE = [
  {
    id: 't1', name: 'TOEIC — Test 1', sub: 'Bureau, voyages d\'affaires, services',
    parts: [
      { ...P2, items: [
        q2('When does the training session start?', ['In conference room B.', 'At nine thirty tomorrow.', 'Yes, I trained them.'], 1, 'When → un moment.'),
        q2("Who's responsible for ordering office supplies?", ['Martin in accounting handles that.', 'At the stationery shop.', 'Some pens and paper.'], 0),
        q2("Would you like me to print the report for you?", ['It was reported yesterday.', "Thanks, that would be great.", 'The printer is new.'], 1),
        q2("Why was the flight delayed?", ['Because of the heavy fog.', 'Gate twelve.', 'About two hours ago.'], 0),
        q2("Haven't you sent the invoice yet?", ["I'll do it this afternoon.", 'Invoices are blue.', 'Yes, by train.'], 0, '« Pas encore » → réponse sur le moment de l\'envoi.'),
        q2("Should we meet in person or have a video call?", ['A video call is fine with me.', 'I met him last year.', 'Yes, we should.'], 0, 'Question « ou » : on choisit une option, pas « yes ».'),
      ] },
      { ...P3, items: [
        { t: 'listenset', lvl: 'B2', dlg: [
          { who: 'A', name: 'Woman', t: "Hi, I'm calling about the apartment on Elm Street. Is it still available?" },
          { who: 'B', name: 'Man', t: "It is. It's a two-bedroom on the third floor, and the rent includes heating and water." },
          { who: 'A', name: 'Woman', t: "That sounds good. Would it be possible to see it this Saturday morning?" },
          { who: 'B', name: 'Man', t: "Saturday's fine. How about ten o'clock? Just bring some ID and proof of income." },
        ], qs: [
          { q: 'Why is the woman calling?', o: ['To ask about an apartment', 'To complain about heating', 'To pay her rent', 'To book a hotel'], a: 0 },
          { q: 'What is included in the rent?', o: ['Heating and water', 'Internet', 'Parking', 'Furniture'], a: 0 },
          { q: 'What should the woman bring?', o: ['Identification and proof of income', 'A deposit in cash', 'Her furniture', 'A reference letter'], a: 0 },
        ] },
        { t: 'listenset', lvl: 'B2', dlg: [
          { who: 'A', name: 'Man', t: "Jenny, the projector in meeting room three isn't working again. The clients arrive in twenty minutes." },
          { who: 'B', name: 'Woman', t: "Oh no. Room five has a new one, but I think the sales team booked it until eleven." },
          { who: 'A', name: 'Man', t: "Could you ask them if we could swap rooms? Our presentation really needs a screen." },
          { who: 'B', name: 'Woman', t: "Sure, I'll call Daniel now. And I'll ask maintenance to look at room three this afternoon." },
        ], qs: [
          { q: 'What is the problem?', o: ['A projector is broken', 'The clients cancelled', 'A room is double-booked', 'The internet is down'], a: 0 },
          { q: 'What does the man ask the woman to do?', o: ['Ask another team to change rooms', 'Cancel the meeting', 'Buy a new projector', 'Call the clients'], a: 0 },
          { q: 'What will happen this afternoon?', o: ['Maintenance will check the room', 'The clients will return', 'The sales team will present', 'A new room will be built'], a: 0 },
        ] },
      ] },
      { ...P4, items: [
        { t: 'listenset', lvl: 'B2', say: "Attention, passengers on the eleven fifteen train to Manchester. Due to engineering work, this service will depart from platform nine instead of platform four. The train will also call at Stockport. Passengers for Macclesfield should change at Stockport. We apologise for any inconvenience.", qs: [
          { q: 'What has changed?', o: ['The departure platform', 'The departure time', 'The destination', 'The ticket price'], a: 0 },
          { q: 'Why has it changed?', o: ['Engineering work', 'Bad weather', 'A strike', 'A late train'], a: 0 },
          { q: 'What should passengers for Macclesfield do?', o: ['Change trains at Stockport', 'Go to platform four', 'Wait for the next train', 'Take a bus'], a: 0 },
        ] },
      ] },
      { ...P5, items: [
        q5('All employees must ___ their timesheets by Friday.', ['submit', 'submission', 'submitting', 'submitted'], 0, 'must + base verbale.'),
        q5('The new software is ___ easier to use than the old version.', ['considerably', 'considerable', 'consider', 'consideration'], 0, 'Un adverbe modifie un comparatif.'),
        q5('Ms Patel has been with the company ___ 2015.', ['since', 'for', 'during', 'from'], 0),
        q5('Please let us know ___ you will attend the dinner.', ['whether', 'either', 'unless', 'despite'], 0),
        q5('The manager asked ___ to finish the project before the holidays.', ['us', 'our', 'we', 'ours'], 0),
        q5('Our sales figures were ___ than expected this quarter.', ['higher', 'highest', 'high', 'highly'], 0),
        q5('The conference room is not available ___ the CEO is using it.', ['because', 'because of', 'due to', 'owing'], 0, 'because + proposition ; because of + nom.'),
        q5('Customers who wish to return a product must keep the original ___.', ['receipt', 'receive', 'receptive', 'received'], 0),
        q5('The package should arrive ___ three to five business days.', ['within', 'among', 'between', 'along'], 0),
        q5('Neither the director ___ her assistant was available.', ['nor', 'or', 'and', 'but'], 0),
      ] },
      { ...P6, items: [
        { t: 'read', lvl: 'B2', title: 'Email — Office move', text: `To: All staff\nSubject: Office move\n\nDear colleagues,\nAs you know, we will be moving to our new offices on Park Avenue next month. The move will take place over the weekend of 14–15 June, so that work is not (1) ___.\nPlease pack your personal belongings into the boxes provided (2) ___ Friday 13 June at 5 p.m. Boxes should be clearly labelled with your name and new desk number.\nIT will set up all computers over the weekend. (3) ___, if you have any special equipment, please inform the IT team in advance.\nWe are confident the new space will be a (4) ___ improvement for everyone.`, qs: [
          { q: 'Blank (1)', o: ['disrupted', 'disruption', 'disrupting', 'disruptive'], a: 0 },
          { q: 'Blank (2)', o: ['by', 'until', 'since', 'on'], a: 0, why: 'by = au plus tard.' },
          { q: 'Blank (3)', o: ['However', 'Therefore', 'Because', 'Unless'], a: 0 },
          { q: 'Blank (4)', o: ['significant', 'significance', 'signify', 'significantly'], a: 0 },
        ] },
      ] },
      { ...P7, items: [
        { t: 'read', lvl: 'B2', title: 'Notice — Greenfield Fitness Centre', text: `Greenfield Fitness Centre\nNew opening hours from 1 September\nMonday–Friday: 6 a.m. – 10 p.m.\nSaturday: 8 a.m. – 8 p.m.\nSunday: 9 a.m. – 5 p.m.\n\nThe swimming pool will be closed for maintenance from 1 to 14 September. During this period, members will receive a 15% discount on their monthly fee.\nNew yoga classes start on 16 September. Places are limited: book at reception or via our app.`, qs: [
          { q: 'What time does the centre close on Saturdays?', o: ['8 p.m.', '10 p.m.', '5 p.m.', '6 p.m.'], a: 0 },
          { q: 'Why will members get a discount?', o: ['The pool will be closed', 'The centre is new', 'Yoga classes are cancelled', 'Prices have increased'], a: 0 },
          { q: 'How can people join yoga classes?', o: ['By booking at reception or online', 'By phoning a coach', 'By email only', 'No booking is needed'], a: 0 },
        ] },
        { t: 'read', lvl: 'C1', title: 'Article — Local bakery expands', text: `Harbour Bakery, the family-run business founded by Elena Rossi in 2012, will open its third shop in the city centre next month. The new location on Queen Street will include a café area with seating for forty customers.\nMs Rossi explained that the expansion was made possible by a sharp increase in online orders during the past two years. "Many customers discovered us through our delivery service, and they kept asking for a place where they could sit down," she said.\nThe bakery plans to hire twelve new employees, most of them part-time. Applications can be submitted through the company website until 30 April.`, qs: [
          { q: 'What is true about Harbour Bakery?', o: ['It is a family business', 'It was founded last year', 'It only sells online', 'It is closing'], a: 0 },
          { q: 'What made the expansion possible?', o: ['Growth in online orders', 'A government grant', 'A new partner', 'Lower rents'], a: 0 },
          { q: 'What will the new shop include?', o: ['A seating area', 'A cooking school', 'A delivery depot', 'A supermarket'], a: 0 },
        ] },
      ] },
    ],
  },
  {
    id: 't2', name: 'TOEIC — Test 2', sub: 'Ressources humaines, commerce, événements',
    parts: [
      { ...P2, items: [
        q2("Where can I find the latest sales report?", ["It's on the shared drive.", 'Sales are up.', 'Last Tuesday.'], 0),
        q2("How long will the renovation take?", ['About three weeks.', 'The new kitchen.', 'Very long hair.'], 0),
        q2("Do you know who won the design contest?", ['The contest was in May.', 'Someone from the marketing team.', 'Yes, I designed it.'], 1),
        q2("Why don't we order lunch for the workshop?", ["That's a good idea.", 'At the workshop.', 'Because I ordered.'], 0, '« Why don\'t we… » est une suggestion.'),
        q2("Is this seat taken?", ['No, go ahead.', 'I took the train.', 'It seats eight.'], 0),
        q2("The client wants the contract revised by Monday.", ["Then we'd better start today.", 'The client is from Spain.', 'He revised it Monday.'], 0),
      ] },
      { ...P3, items: [
        { t: 'listenset', lvl: 'B2', dlg: [
          { who: 'A', name: 'Woman', t: "Hi Tom, have you had a chance to look at the candidates for the marketing position?" },
          { who: 'B', name: 'Man', t: "Yes, I've shortlisted three. Two have strong digital experience, and the third has worked in our sector for years." },
          { who: 'A', name: 'Woman', t: "Great. Can we schedule interviews for next week? I'm away on Thursday, though." },
          { who: 'B', name: 'Man', t: "No problem. I'll set them up for Tuesday and Wednesday and send you the CVs tonight." },
        ], qs: [
          { q: 'What are the speakers discussing?', o: ['Hiring for a position', 'A marketing campaign', 'A business trip', 'Salary increases'], a: 0 },
          { q: 'When is the woman unavailable?', o: ['Thursday', 'Tuesday', 'Wednesday', 'Tonight'], a: 0 },
          { q: 'What will the man send?', o: ['The candidates\' CVs', 'A contract', 'An invoice', 'A schedule for Thursday'], a: 0 },
        ] },
        { t: 'listenset', lvl: 'C1', dlg: [
          { who: 'A', name: 'Man', t: "We've had a lot of complaints about delivery times since we switched to the new courier." },
          { who: 'B', name: 'Woman', t: "I've noticed. Their prices are lower, but if we keep losing customers, it's a false economy." },
          { who: 'A', name: 'Man', t: "Exactly. Shall I ask our previous courier for a new quote?" },
          { who: 'B', name: 'Woman', t: "Yes, and ask whether they'd offer a discount for a two-year agreement." },
        ], qs: [
          { q: 'What problem is mentioned?', o: ['Slow deliveries', 'High prices', 'Damaged products', 'Missing invoices'], a: 0 },
          { q: 'What does "a false economy" mean here?', o: ['Saving money that leads to bigger losses', 'An illegal discount', 'A fake company', 'A cheap product'], a: 0 },
          { q: 'What will the man ask the previous courier for?', o: ['A new price offer', 'A refund', 'Faster trucks', 'A meeting'], a: 0 },
        ] },
      ] },
      { ...P4, items: [
        { t: 'listenset', lvl: 'B2', say: "Hello, this is Laura Chen from Brightway Events, returning your call about the company dinner on the twenty-second. I'm afraid the main hall is already booked that evening, but our garden terrace is available and can seat up to eighty guests. It also has a heated cover in case of rain. Please call me back by Friday if you'd like to reserve it, as we've had another enquiry.", qs: [
          { q: 'Why is the speaker calling?', o: ['To reply to a request about a venue', 'To cancel a dinner', 'To ask for payment', 'To invite someone'], a: 0 },
          { q: 'What does she say about the terrace?', o: ['It is protected if it rains', 'It seats 200 people', 'It is closed in winter', 'It is already booked'], a: 0 },
          { q: 'Why should the listener call back by Friday?', o: ['Someone else is interested', 'The price will rise', 'The office will close', 'The menu must be chosen'], a: 0 },
        ] },
      ] },
      { ...P5, items: [
        q5('The marketing team ___ a new campaign next month.', ['will launch', 'launched', 'has launched', 'launching'], 0),
        q5('Mr Ito is ___ qualified for the position than the other candidates.', ['better', 'best', 'good', 'well'], 0),
        q5('The report was written ___ by the head of research.', ['entirely', 'entire', 'entirety', 'entireness'], 0),
        q5('___ the bad weather, the event was a great success.', ['Despite', 'Although', 'Because', 'Even'], 0),
        q5('Visitors are required to sign in ___ arrival.', ['upon', 'onto', 'into', 'within'], 0, 'upon arrival = à l\'arrivée (formel).'),
        q5('If we had known about the delay, we ___ the meeting.', ['would have postponed', 'will postpone', 'postponed', 'would postpone'], 0, 'Conditionnel type 3.', 'C1'),
        q5('The new policy applies to all employees, ___ of their position.', ['regardless', 'regard', 'regarding', 'regarded'], 0, 'regardless of = quel que soit.', 'C1'),
        q5('Please do not hesitate to contact ___ if you have questions.', ['me', 'I', 'my', 'mine'], 0),
        q5('The figures must be checked ___ before publication.', ['carefully', 'careful', 'care', 'caring'], 0),
        q5('Only staff ___ have completed the safety training may use the machine.', ['who', 'which', 'whose', 'what'], 0),
      ] },
      { ...P6, items: [
        { t: 'read', lvl: 'B2', title: 'Letter to customers', text: `Dear Valued Customer,\nWe are writing to inform you that, (1) ___ 1 March, our customer service hours will change. Our team will be available from 8 a.m. to 8 p.m., Monday to Saturday.\nThis change is a direct (2) ___ to your feedback: many of you told us that you would like to reach us outside normal office hours.\nIn addition, you can now chat with an adviser (3) ___ our mobile app.\nWe thank you for your continued loyalty and look forward to (4) ___ you.`, qs: [
          { q: 'Blank (1)', o: ['starting', 'started', 'starts', 'to start'], a: 0, why: 'starting 1 March = à partir du 1er mars.' },
          { q: 'Blank (2)', o: ['response', 'respond', 'responsive', 'responded'], a: 0 },
          { q: 'Blank (3)', o: ['through', 'across', 'over', 'beyond'], a: 0 },
          { q: 'Blank (4)', o: ['serving', 'serve', 'served', 'be serving'], a: 0, why: 'look forward to + -ing.' },
        ] },
      ] },
      { ...P7, items: [
        { t: 'read', lvl: 'B2', title: 'Job advertisement', text: `Customer Experience Coordinator — Full-time\nNorthstar Travel is looking for an organised and friendly coordinator to join its team in Leeds.\nResponsibilities: handling customer enquiries by phone and email, coordinating bookings with partner hotels, and resolving complaints.\nRequirements: at least two years' experience in a customer-facing role; excellent written English; a second language is an advantage.\nWe offer: competitive salary, 28 days' annual leave, and hybrid working after the probation period.\nTo apply, send your CV and a cover letter to jobs@northstar-travel.example by 15 May.`, qs: [
          { q: 'What is one responsibility of the job?', o: ['Dealing with complaints', 'Selling flights door to door', 'Managing the finance team', 'Designing websites'], a: 0 },
          { q: 'What is NOT required?', o: ['A second language', 'Customer service experience', 'Good written English', 'Organisational skills'], a: 0 },
          { q: 'When can employees work partly from home?', o: ['After the probation period', 'From the first day', 'Never', 'Only in summer'], a: 0 },
        ] },
        { t: 'read', lvl: 'C1', title: 'Email exchange', text: `From: Sarah Lewis\nTo: Mark Owens\nSubject: Re: Supplier visit\n\nHi Mark,\nThanks for organising the visit to the Valencia factory. I've checked my diary, and unfortunately the dates you suggested clash with the board meeting. Would it be possible to postpone the trip by a week?\nAlso, could you ask the supplier whether we could see the new packaging line? Our clients have been asking for more sustainable materials, so it would be useful to understand their capacity.\nBest,\nSarah`, qs: [
          { q: 'Why does Sarah want to change the dates?', o: ['They conflict with another meeting', 'The factory is closed', 'She is on holiday', 'The flights are expensive'], a: 0 },
          { q: 'What does Sarah want to see?', o: ['A new packaging line', 'The board members', 'The supplier\'s office', 'The warehouse'], a: 0 },
          { q: 'Why is she interested?', o: ['Clients want more sustainable packaging', 'Packaging is too expensive', 'The supplier asked her', 'She wants to change supplier'], a: 0 },
        ] },
      ] },
    ],
  },
  {
    id: 't3', name: 'TOEIC — Test 3 (avancé)', sub: 'Finance, technologie, négociation — niveau C1',
    parts: [
      { ...P2, items: [
        q2("Wouldn't it be cheaper to outsource the IT support?", ["In the short term, perhaps, but quality matters too.", 'The support is outside.', 'Yes, it was cheap.'], 0),
        q2("Has the board approved the budget yet?", ["They're meeting about it on Thursday.", 'The board is wooden.', 'A big budget.'], 0),
        q2("I can't seem to log in to the new system.", ['Have you reset your password?', 'The system is new.', 'Log in tomorrow at nine.'], 0),
        q2("Which supplier offered the best terms?", ['The one from Rotterdam.', 'Terms and conditions.', 'They offered yesterday.'], 0),
        q2("Shouldn't we wait for the final figures before announcing the results?", ["You're right, let's hold off until Monday.", 'The figures are final.', 'Results are announced.'], 0),
        q2("How did the negotiations go?", ['Better than we expected.', 'By plane.', 'We negotiate often.'], 0),
      ] },
      { ...P3, items: [
        { t: 'listenset', lvl: 'C1', dlg: [
          { who: 'A', name: 'Woman', t: "The quarterly results look disappointing. Revenue's flat and our margins have shrunk again." },
          { who: 'B', name: 'Man', t: "Mostly because of raw material costs. We haven't passed the increases on to customers." },
          { who: 'A', name: 'Woman', t: "If we raise prices now, we risk losing the Hartley account. They're already talking to competitors." },
          { who: 'B', name: 'Man', t: "Then maybe we keep their price fixed and offer them a longer contract in exchange. It would give us some security." },
        ], qs: [
          { q: 'Why have margins decreased?', o: ['Higher material costs', 'Lower sales volumes', 'New taxes', 'Staff salaries'], a: 0 },
          { q: 'What is the risk of raising prices?', o: ['Losing an important client', 'Breaking the law', 'Reducing quality', 'Paying more tax'], a: 0 },
          { q: 'What does the man propose?', o: ['A fixed price in exchange for a longer contract', 'A price increase for everyone', 'Changing suppliers', 'Ending the contract'], a: 0 },
        ] },
        { t: 'listenset', lvl: 'C1', dlg: [
          { who: 'A', name: 'Man', t: "Have you seen the security audit? Apparently half of our staff are still using weak passwords." },
          { who: 'B', name: 'Woman', t: "I'm not surprised. We need two-factor authentication across the board, not just for managers." },
          { who: 'A', name: 'Man', t: "Agreed. But we'll have to explain why, or people will see it as just another annoying rule." },
          { who: 'B', name: 'Woman', t: "Let's run short training sessions next month, with real examples of phishing attacks." },
        ], qs: [
          { q: 'What did the audit reveal?', o: ['Many employees use weak passwords', 'Managers were hacked', 'The servers are old', 'Phishing has stopped'], a: 0 },
          { q: 'What does the woman want to introduce for everyone?', o: ['Two-factor authentication', 'New computers', 'Longer working hours', 'Password sharing'], a: 0 },
          { q: 'Why does the man insist on explaining the change?', o: ['So that staff accept it', 'Because it is expensive', 'Because managers disagree', 'Because it is optional'], a: 0 },
        ] },
      ] },
      { ...P4, items: [
        { t: 'listenset', lvl: 'C1', say: "Good morning, everyone, and thank you for joining this quarterly update. Despite a challenging market, online sales rose by eighteen percent, largely thanks to the new mobile app. In-store sales, however, declined slightly. Over the next six months, we will therefore close two underperforming stores and invest the savings in click-and-collect services. Our head of operations will now take your questions.", qs: [
          { q: 'What drove the growth in online sales?', o: ['A new mobile app', 'New stores', 'Lower prices', 'A TV advert'], a: 0 },
          { q: 'What will the company do with the savings?', o: ['Invest in click-and-collect', 'Pay dividends', 'Open new stores', 'Hire more managers'], a: 0 },
          { q: 'What will happen next in the meeting?', o: ['Questions will be answered', 'A break will be taken', 'A video will be shown', 'The meeting will end'], a: 0 },
        ] },
      ] },
      { ...P5, items: [
        q5('Had the shipment arrived on time, we ___ the deadline.', ['would have met', 'will meet', 'met', 'had met'], 0, 'Inversion de « If the shipment had arrived ».', 'C1'),
        q5('The proposal was rejected on the ___ that it was too costly.', ['grounds', 'reasons', 'basis of', 'causes'], 0, 'on the grounds that = au motif que.', 'C1'),
        q5('Not only ___ the target, but they also exceeded it by 10%.', ['did they reach', 'they reached', 'they did reach', 'reached they'], 0, 'Inversion après « Not only ».', 'C1'),
        q5('The CEO insisted that every department ___ its spending.', ['reduce', 'reduces', 'reduced', 'reducing'], 0, 'Subjonctif après insist that (registre soutenu).', 'C2'),
        q5('The merger is ___ to be completed by the end of the year.', ['expected', 'expecting', 'expectation', 'expectant'], 0,0, '', 'C1'),
        q5('Applicants must have ___ a degree in engineering or equivalent experience.', ['either', 'neither', 'both', 'whether'], 0, 'either… or…', 'C1'),
        q5('The figures, ___ were published yesterday, show a steady recovery.', ['which', 'that', 'what', 'who'], 0, 'Relative explicative avec virgules → which.', 'C1'),
        q5('Seldom ___ such a rapid increase in demand.', ['have we seen', 'we have seen', 'we saw', 'saw we'], 0, 'C2'),
        q5('All expenses must be ___ by original receipts.', ['accompanied', 'accompanying', 'accompaniment', 'accompany'], 0,0, '', 'C1'),
        q5('The factory will remain operational ___ the renovation work.', ['throughout', 'whereas', 'although', 'meanwhile'], 0,0, '', 'C1'),
      ] },
      { ...P6, items: [
        { t: 'read', lvl: 'C1', title: 'Memo — Travel policy', text: `MEMO\nTo: All department heads\nRe: Revised travel policy\n\nIn an effort to reduce both costs and our carbon footprint, the following measures will (1) ___ effect from 1 July.\nFirst, rail travel will be required for all journeys under four hours, (2) ___ a flight is significantly cheaper.\nSecond, business-class tickets will no longer be reimbursed except for flights (3) ___ eight hours.\nWe appreciate your cooperation and are (4) ___ that these changes will save the company over £200,000 a year.`, qs: [
          { q: 'Blank (1)', o: ['take', 'make', 'have', 'put'], a: 0, why: 'take effect = entrer en vigueur.' },
          { q: 'Blank (2)', o: ['unless', 'despite', 'whereas', 'so that'], a: 0 },
          { q: 'Blank (3)', o: ['exceeding', 'exceeded', 'excess', 'excessive'], a: 0 },
          { q: 'Blank (4)', o: ['confident', 'confidence', 'confidential', 'confidently'], a: 0 },
        ] },
      ] },
      { ...P7, items: [
        { t: 'read', lvl: 'C1', title: 'Article — The four-day week trial', text: `A six-month trial involving more than sixty companies has reported encouraging results for the four-day working week. Under the scheme, employees worked 80 percent of their usual hours for 100 percent of their pay, on the condition that productivity was maintained.\nThe vast majority of participating firms said they would continue with the arrangement after the trial ended. Revenue remained broadly stable, while sick days fell and staff turnover dropped significantly.\nCritics, however, caution that the participating companies volunteered for the trial and may therefore have been unusually well suited to it. Sectors such as healthcare and retail, where staff must be physically present, face considerably greater challenges in reducing hours without hiring more people.`, qs: [
          { q: 'What condition applied to the trial?', o: ['Productivity had to be maintained', 'Salaries were reduced', 'Only managers took part', 'Staff worked weekends'], a: 0 },
          { q: 'What was one result of the trial?', o: ['Fewer sick days', 'Lower revenue', 'More staff leaving', 'Longer working days'], a: 0 },
          { q: 'Why are critics cautious?', o: ['The companies chose to participate and may not be representative', 'The trial was too long', 'The results were secret', 'Workers disliked it'], a: 0 },
        ] },
        { t: 'read', lvl: 'C1', title: 'Review of a business book', text: `In "The Quiet Advantage", former consultant Helen Marsh argues that introverted leaders are systematically undervalued in organisations that reward confidence over competence. Drawing on interviews with over a hundred executives, she shows that quieter managers often excel at listening, preparing thoroughly and empowering their teams.\nThe book is at its strongest when it offers practical advice, such as how to structure meetings so that every voice is heard. It is less convincing when it occasionally portrays extroverts as obstacles rather than colleagues. Nevertheless, it is a thoughtful and timely contribution to the debate on leadership.`, qs: [
          { q: 'What is the main argument of the book?', o: ['Introverted leaders are underestimated', 'Extroverts are better leaders', 'Confidence is essential', 'Meetings should be shorter'], a: 0 },
          { q: 'What does the reviewer criticise?', o: ['The unfair portrayal of extroverts', 'The lack of interviews', 'Its length', 'Its practical advice'], a: 0 },
          { q: 'What is the reviewer\'s overall opinion?', o: ['Positive, with some reservations', 'Very negative', 'Indifferent', 'Entirely enthusiastic'], a: 0 },
        ] },
      ] },
    ],
  },
];

export const TOEIC = [...TOEIC_BASE, ...TOEIC_MORE];
