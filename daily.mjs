export const ACTIVE_DATE = '2026-12-13';
export const DAILY_CONTENT = {
  '2026-12-13': {
    title: 'Het warme-winterpad',
    questions: [
      {
        area: 'math',
        prompt: 'Er hangen 14 wanten aan een lijn. De wind blaast er 6 weg. Hoeveel wanten blijven hangen?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Ga via 10: splits 6 in 4 en 2. Eerst 14 − 4 = 10, daarna 10 − 2 = 8. Er blijven 8 wanten hangen.',
        sock: { operator: '-', start: 14, splitTotal: 6, first: 4, second: 2, result: 8, step: '14 − 4 = 10, daarna 10 − 2 = 8.' },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “Het is ___ om de warme chocolademelk te drinken.”',
        options: ['tijd', 'teid', 'tijt'],
        correct: 'tijd',
        explanation: 'Je schrijft tijd met ij. In de zin betekent het dat het juiste moment gekomen is.'
      },
      {
        area: 'explore',
        prompt: 'Hoe heten de twee lijnen die samen een hoek vormen?',
        options: ['de benen', 'de bochten', 'de punten'],
        correct: 'de benen',
        explanation: 'Een hoek heeft één hoekpunt en twee benen. De benen zijn de lijnen die vanuit het hoekpunt vertrekken.'
      },
      {
        area: 'math',
        prompt: 'Squirtle verdeelt 18 bessen eerlijk over 2 mandjes. Hoeveel bessen krijgt elk mandje?',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Verdeel 18 bessen in 2 gelijke groepjes. Elk mandje krijgt 9 bessen: 18 : 2 = 9.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Het zondagse briefje',
        passage: 'Liam schrijft een briefje aan Noor. Ze spreken zondag om twee uur af bij de deur van de bibliotheek. Noor neemt een blauw potlood mee. Liam brengt het zoekboek.',
        prompt: 'Wie stuurt het briefje naar wie, en wat moet Noor meenemen?',
        options: ['Liam stuurt het naar Noor; Noor neemt een blauw potlood mee.', 'Noor stuurt het naar Liam; Liam neemt een blauw potlood mee.', 'Liam stuurt het naar de juf; Noor neemt het zoekboek mee.'],
        correct: 'Liam stuurt het naar Noor; Noor neemt een blauw potlood mee.',
        explanation: 'Zoek drie stukjes terug: Liam schrijft het briefje, Noor ontvangt het en Noor moet een blauw potlood meenemen.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Liam vertrekt om 14.00 uur. Hij wandelt een halfuur. Wanneer komt hij aan?',
        options: ['14.30 uur', '14.15 uur', '15.00 uur'],
        correct: '14.30 uur',
        explanation: 'Een halfuur is 30 minuten. Dertig minuten na 14.00 uur is 14.30 uur.'
      },
      {
        area: 'math',
        prompt: 'Erling Haaland legt 20 oefenkaartjes klaar en geeft er 7 aan de kinderen. Hoeveel kaartjes houdt hij over?',
        options: ['13', '12', '14'],
        correct: '13',
        explanation: 'Reken 20 − 7 = 13. Hij houdt 13 oefenkaartjes over.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is een zelfstandig naamwoord in de zin “De zachte sjaal wappert”?',
        options: ['sjaal', 'zachte', 'wappert'],
        correct: 'sjaal',
        explanation: 'Een sjaal is een ding en dus een zelfstandig naamwoord. Zachte zegt hoe de sjaal is; wappert is een werkwoord.'
      },
      {
        area: 'explore',
        prompt: 'Aya, Liam en Noor dragen elk een andere sjaal: rood, blauw of groen. Liam draagt blauw. Aya draagt niet rood. Welke kleur draagt Aya?',
        options: ['groen', 'rood', 'blauw'],
        correct: 'groen',
        explanation: 'Liam heeft blauw, dus Aya kan geen blauw meer hebben. Aya heeft volgens de vraag ook geen rood. Voor Aya blijft groen over.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Een getal bestaat uit 1 tiental en 8 eenheden. Welk getal is dat?',
        options: ['18', '81', '10'],
        correct: '18',
        explanation: 'Eén tiental is 10 en 8 eenheden is 8. Samen is dat 10 + 8 = 18.'
      },
      {
        area: 'language',
        prompt: 'De pipikabouter droogt één sok. Daarna droogt hij nog meer ... Welk meervoud is juist?',
        options: ['sokken', 'soks', 'sokkenn'],
        correct: 'sokken',
        explanation: 'Het meervoud van sok is sokken. Je schrijft twee keer k en eindigt op en.'
      },
      {
        area: 'explore',
        prompt: 'Vandaag is het zondag. Welke dag is het twee dagen later?',
        options: ['dinsdag', 'maandag', 'woensdag'],
        correct: 'dinsdag',
        explanation: 'Eén dag na zondag is maandag. Nog één dag later is dinsdag.'
      }
    ]
  }
};
