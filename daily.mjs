export const ACTIVE_DATE = '2026-12-18';
export const DAILY_CONTENT = {
  '2026-12-18': {
    title: 'De winterfeestwens',
    questions: [
      {
        area: 'math',
        prompt: 'Op een schaal liggen 14 stukjes appel. De kinderen eten er 8 op. Hoeveel stukjes blijven liggen?',
        options: ['6', '5', '7'],
        correct: '6',
        explanation: 'Ga via 10: splits 8 in 4 en 4. Eerst 14 − 4 = 10, daarna 10 − 4 = 6. Er blijven 6 stukjes appel liggen.',
        sock: { operator: '-', start: 14, splitTotal: 8, first: 4, second: 4, result: 6, step: '14 − 4 = 10, daarna 10 − 4 = 6.' },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “In de kom ligt warme ___.”',
        options: ['rijst', 'reist', 'rjist'],
        correct: 'rijst',
        explanation: 'Rijst is eten en schrijf je met ij. Reist is een werkwoord, zoals in: zij reist met de trein.'
      },
      {
        area: 'explore',
        prompt: 'Een spel begint om één uur en stopt om half twee. Hoe lang duurt het spel?',
        options: ['een halfuur', 'één uur', 'anderhalf uur'],
        correct: 'een halfuur',
        explanation: 'Van 13.00 uur tot 13.30 uur is 30 minuten. Dat is een halfuur.'
      },
      {
        area: 'math',
        prompt: 'Squirtle verdeelt 20 druiven eerlijk over 2 schalen. Hoeveel druiven komen op elke schaal?',
        options: ['10', '8', '12'],
        correct: '10',
        explanation: 'Verdeel 20 druiven in 2 even grote groepjes. Elk groepje krijgt 10 druiven. De passende deelsom is 20 : 2 = 10.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Winterfeest bij de Fonkelende Feniksen',
        passage: 'Vandaag is het vrijdag 18 december. De Fonkelende Feniksen houden een winterfeestje in de klas. Juf Fauve vangt de kinderen op, want juf Barbara en Kobe zijn er niet bij. De kinderen mogen feestkledij of een kersttrui dragen. Ze mogen een redelijk gezond hapje meebrengen en bedenken een leuke wens voor het nieuwe jaar.',
        prompt: 'Wie begeleidt de klas, en welke twee dingen mogen de kinderen doen of meebrengen?',
        options: ['Juf Fauve; feestkledij of een kersttrui dragen en een redelijk gezond hapje meebrengen.', 'Juf Barbara; sportkledij dragen en twee snoepzakken meebrengen.', 'Kobe; een pyjama dragen en speelgoed meebrengen.'],
        correct: 'Juf Fauve; feestkledij of een kersttrui dragen en een redelijk gezond hapje meebrengen.',
        explanation: 'Zoek drie stukjes terug: juf Fauve vangt de kinderen op. Ze mogen feestkledij of een kersttrui dragen en een redelijk gezond hapje meebrengen.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Welk hapje komt van een plant?',
        options: ['een stukje appel', 'een blokje kaas', 'een gekookt ei'],
        correct: 'een stukje appel',
        explanation: 'Een appel groeit aan een appelboom en komt dus van een plant. Kaas komt van melk en een ei komt van een dier.'
      },
      {
        area: 'math',
        prompt: 'Kylian Mbappé heeft 12 oefenkaartjes en krijgt er 4 bij. Hoeveel kaartjes heeft hij nu?',
        options: ['16', '15', '17'],
        correct: '16',
        explanation: 'Reken 12 + 4 = 16. Hij heeft nu 16 oefenkaartjes.'
      },
      {
        area: 'language',
        prompt: 'Welke woordgroep is juist voor één geschenk?',
        options: ['het cadeau', 'de cadeau', 'het cadeaus'],
        correct: 'het cadeau',
        explanation: 'Bij één cadeau hoort het lidwoord het: het cadeau. Cadeaus is het meervoud.'
      },
      {
        area: 'explore',
        prompt: 'Bekijk het patroon: 2, 4, 7, 9, 12, ?. Welk getal komt daarna?',
        options: ['14', '15', '13'],
        correct: '14',
        explanation: 'De sprongen wisselen af: eerst +2, dan +3. Na 12 komt opnieuw een sprong van 2: 12 + 2 = 14.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Welk getal heeft 1 tiental, is groter dan 15 en is even?',
        options: ['16', '17', '14'],
        correct: '16',
        explanation: '16 heeft 1 tiental en 6 eenheden. Het is groter dan 15 en even. 17 is oneven en 14 is niet groter dan 15.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is een eigenschap in de zin “De kaka-kabouter draagt een gekke muts”?',
        options: ['gekke', 'kabouter', 'draagt'],
        correct: 'gekke',
        explanation: 'Gekke vertelt hoe de muts is en is dus een eigenschap. Kabouter is een zelfstandig naamwoord en draagt is een werkwoord.'
      },
      {
        area: 'explore',
        prompt: 'Twee rechte lijnen snijden elkaar en maken vier gelijke, vierkante hoeken. Hoe heten ze?',
        options: ['loodrecht snijdende lijnen', 'evenwijdige lijnen', 'gebogen lijnen'],
        correct: 'loodrecht snijdende lijnen',
        explanation: 'Loodrecht snijdende lijnen kruisen elkaar in rechte hoeken. Die hoeken lijken op de hoeken van een vierkant.'
      }
    ]
  }
};
