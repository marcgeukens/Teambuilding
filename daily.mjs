export const ACTIVE_DATE = '2026-11-30';
export const DAILY_CONTENT = {
  '2026-11-30': {
    title: 'De winterrapportcode',
    questions: [
      {
        area: 'math',
        prompt: 'Squirtle heeft 7 waterdruppels en krijgt er 5 bij. Hoeveel waterdruppels heeft hij nu?',
        options: ['12', '11', '13'],
        correct: '12',
        explanation: 'Ga via 10: splits 5 in 3 en 2. Eerst 7 + 3 = 10, daarna 10 + 2 = 12.',
        sock: {operator: '+', start: 7, splitTotal: 5, first: 3, second: 2, result: 12, step: '7 + 3 = 10, daarna 10 + 2 = 12.'},
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Het winterrapport',
        listenGroup: 'winterrapport-30-november',
        listenText: 'Juf Barbara heeft een bericht voor de Fonkelende Feniksen. Binnenkort krijgen de kinderen hun winterrapport. Op dinsdag 8 december of donderdag 10 december kunnen ouders naar school komen. Elk gesprek duurt een kwartier. Het eerste gesprek begint om vier uur. Tijdens het gesprek bekijken ouders samen met de juf wat al goed gaat en wat hun kind nog kan oefenen.',
        prompt: 'Waarom komen de ouders naar school?',
        options: ['Om het winterrapport te bespreken en samen naar Liams leren te kijken.', 'Om speelgoed in de klas te verkopen.', 'Om een voetbalwedstrijd tegen de juf te spelen.'],
        correct: 'Om het winterrapport te bespreken en samen naar Liams leren te kijken.',
        explanation: 'Je combineert het begin en het einde van het bericht: de ouders krijgen het winterrapport en bespreken met de juf wat goed gaat en wat Liam nog kan oefenen.',
        challenge: true
      },
      {
        area: 'explore',
        storyTitle: 'Het winterrapport',
        listenGroup: 'winterrapport-30-november',
        prompt: 'Welke klok toont wanneer het eerste gesprek begint?',
        options: ['16:00', '16:30', '17:00'],
        correct: '16:00',
        explanation: 'Vier uur in de namiddag is 16.00 uur.',
        clockOptions: {
          '16:00': {hour: 16, minute: 0, label: 'vier uur'},
          '16:30': {hour: 16, minute: 30, label: 'halfvijf'},
          '17:00': {hour: 17, minute: 0, label: 'vijf uur'}
        }
      },
      {
        area: 'math',
        prompt: 'Liam legt 6 groepjes van 2 rapportstickers klaar. Hoeveel stickers zijn dat samen?',
        options: ['12', '10', '14'],
        correct: '12',
        explanation: 'Je ziet 6 groepjes van telkens 2 stickers. Met herhaald optellen is dat 2 + 2 + 2 + 2 + 2 + 2 = 12. De passende maalsom is 6 × 2 = 12; het product is 12.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Het winterrapport',
        listenGroup: 'winterrapport-30-november',
        type: 'text',
        prompt: 'Op welke dag en datum is de eerste dag van het oudercontact? Typ de dag en de datum.',
        accepted: ['dinsdag 8 december', 'dinsdag 8 december 2026', 'dinsdag 08 december', 'dinsdag 8/12', 'dinsdag 08/12'],
        correct: 'dinsdag 8 december',
        explanation: 'In het bericht hoor je eerst dinsdag 8 december en daarna donderdag 10 december.'
      },
      {
        area: 'explore',
        prompt: 'Twee rechte lijnen kruisen elkaar zoals een plusteken en maken vier rechte hoeken. Hoe heten die lijnen?',
        options: ['loodrecht snijdende lijnen', 'evenwijdige lijnen', 'gebogen lijnen'],
        correct: 'loodrecht snijdende lijnen',
        explanation: 'Loodrecht snijdende lijnen kruisen elkaar en vormen rechte hoeken, zoals bij een plusteken.'
      },
      {
        area: 'math',
        prompt: 'Cristiano Ronaldo heeft 9 trainingshesjes. Hoeveel hesjes moet hij erbij leggen om er 16 te hebben?',
        options: ['7', '6', '8'],
        correct: '7',
        explanation: 'Zoek het ontbrekende getal: 9 + ? = 16. Eerst 1 erbij tot 10 en daarna nog 6; samen is dat 7.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past in de zin? “Na school eet Liam een kom ___.”',
        options: ['rijst', 'reist', 'rijsd'],
        correct: 'rijst',
        explanation: 'Rijst is eten en schrijf je met ij en met st op het einde.'
      },
      {
        area: 'explore',
        prompt: 'In de rode, blauwe en groene map zit telkens één blad: rekenen, taal en slim ontdekken. Taal zit in de blauwe map. Rekenen zit niet in de rode map. Welk blad zit in de rode map?',
        options: ['slim ontdekken', 'taal', 'rekenen'],
        correct: 'slim ontdekken',
        explanation: 'Taal zit al in de blauwe map. Rekenen kan niet rood zijn, dus rekenen zit groen. Dan blijft slim ontdekken over voor de rode map.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Welke rij staat van klein naar groot?',
        options: ['13, 15, 18', '18, 15, 13', '15, 13, 18'],
        correct: '13, 15, 18',
        explanation: 'Van klein naar groot begin je met 13, daarna komt 15 en als laatste 18.'
      },
      {
        area: 'language',
        prompt: 'Welke combinatie bevat een zelfstandig naamwoord met het juiste lidwoord en meervoud?',
        options: ['het rapport – de rapporten', 'de rapport – de rapporten', 'het leren – de leers'],
        correct: 'het rapport – de rapporten',
        explanation: 'Rapport is een zelfstandig naamwoord. Je zegt het rapport en in het meervoud de rapporten.'
      },
      {
        area: 'explore',
        prompt: 'Een dun laagje ijs smelt wanneer het binnen warm wordt. Wat krijg je dan?',
        options: ['vloeibaar water', 'droog zand', 'koude rook'],
        correct: 'vloeibaar water',
        explanation: 'Door warmte smelt vast ijs en wordt het weer vloeibaar water.'
      }
    ]
  }
};
