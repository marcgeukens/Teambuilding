export const ACTIVE_DATE = '2026-12-10';
export const DAILY_CONTENT = {
  '2026-12-10': {
    title: 'De Pluimenexpeditie',
    questions: [
      {
        area: 'math',
        prompt: 'In de leeshoek liggen 7 blauwe veren. Liam legt er 8 gouden veren bij. Hoeveel veren liggen er samen?',
        options: ['15', '14', '16'],
        correct: '15',
        explanation: 'Ga via 10: splits 8 in 3 en 5. Eerst 7 + 3 = 10, daarna 10 + 5 = 15. Er liggen 15 veren samen.',
        sock: {
          operator: '+',
          start: 7,
          splitTotal: 8,
          first: 3,
          second: 5,
          result: 15,
          step: '7 + 3 = 10, daarna 10 + 5 = 15.'
        },
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Bericht voor leesouders',
        listenGroup: 'wondere-pluim-10-december',
        listenText: 'Op 27 januari schrijven de leerlingen van de lagere school een verhaal voor De Wondere Pluim. Fantasie en plezier staan voorop. De ouderjury leest later de verhalen en kiest per groep drie favorieten. Op maandag 8 maart komen de leesouders samen van vier uur tot halfzes. Wie graag meeleest, spreekt juf Jytte of juf Liesbeth aan. Ook ouders van kleuters mogen deelnemen.',
        prompt: 'Wie kunnen ouders aanspreken voor informatie, en welke ouders mogen ook deelnemen?',
        options: ['Juf Jytte of juf Liesbeth; ook ouders van kleuters.', 'De sportjuf; alleen ouders van het zesde leerjaar.', 'De directeur; alleen grootouders.'],
        correct: 'Juf Jytte of juf Liesbeth; ook ouders van kleuters.',
        explanation: 'Je hebt twee stukjes nodig: ouders kunnen juf Jytte of juf Liesbeth aanspreken, en ook ouders van kleuters mogen deelnemen.',
        challenge: true
      },
      {
        area: 'explore',
        storyTitle: 'Bericht voor leesouders',
        listenGroup: 'wondere-pluim-10-december',
        prompt: 'Welke klok toont wanneer de bijeenkomst van de leesouders begint?',
        options: ['16:00', '16:30', '17:30'],
        correct: '16:00',
        explanation: 'De leesouders komen samen van vier uur tot halfzes. De bijeenkomst begint dus om 16.00 uur.',
        clockOptions: {
          '16:00': { hour: 16, minute: 0, label: 'vier uur in de namiddag' },
          '16:30': { hour: 16, minute: 30, label: 'halfvijf in de namiddag' },
          '17:30': { hour: 17, minute: 30, label: 'halfzes in de namiddag' }
        }
      },
      {
        area: 'math',
        prompt: 'Pikachu maakt 7 sprongen van telkens 2 vakjes. Het begint bij 0. Op welk getal komt het? Kies de passende maalsom: 7 × 2 = ?',
        options: ['14', '12', '16'],
        correct: '14',
        explanation: 'Zeven sprongen of groepjes van 2 geven 2 + 2 + 2 + 2 + 2 + 2 + 2 = 14. De passende maalsom is 7 × 2 = 14.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Bericht voor leesouders',
        listenGroup: 'wondere-pluim-10-december',
        prompt: 'Op welke datum schrijven de leerlingen hun verhaal? Typ de datum.',
        type: 'text',
        accepted: ['27 januari', '27 januari 2027', '27/1', '27/01', '27-1', '27-01'],
        correct: '27 januari',
        explanation: 'De eerste zin noemt de datum: 27 januari. In je antwoord moet zowel 27 als januari staan.'
      },
      {
        area: 'explore',
        prompt: 'Twee rechte paden kruisen elkaar zoals een plusteken en vormen vier rechte hoeken. Hoe heten die lijnen?',
        options: ['loodrecht snijdende lijnen', 'evenwijdige lijnen', 'gebogen lijnen'],
        correct: 'loodrecht snijdende lijnen',
        explanation: 'Lijnen die elkaar kruisen en daarbij rechte hoeken vormen, zijn loodrecht snijdende lijnen.'
      },
      {
        area: 'math',
        prompt: 'Erling Haaland heeft 20 oefenkaartjes. Hij geeft er 4 aan Noor en 3 aan Aya. Hoeveel kaartjes houdt hij over?',
        options: ['13', '14', '12'],
        correct: '13',
        explanation: 'Reken in twee stappen: 20 − 4 = 16 en daarna 16 − 3 = 13. Hij houdt 13 kaartjes over.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is het zelfstandig naamwoord in de zin “De grappige kakakabouter tekent een veer”?',
        options: ['veer', 'tekent', 'grappige'],
        correct: 'veer',
        explanation: 'Veer is een ding en dus een zelfstandig naamwoord. Tekent is een werkwoord en grappige is een eigenschap.'
      },
      {
        area: 'explore',
        prompt: 'Welk getal komt op de lege plaats? 3, 4, 6, 7, 9, ?',
        options: ['10', '11', '12'],
        correct: '10',
        explanation: 'Het patroon wisselt af: eerst +1, dan +2. Dus 3 → 4 → 6 → 7 → 9 → 10.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Welke rij staat van klein naar groot?',
        options: ['14, 17, 20', '20, 17, 14', '17, 14, 20'],
        correct: '14, 17, 20',
        explanation: '14 is kleiner dan 17 en 17 is kleiner dan 20. Daarom is 14, 17, 20 de juiste volgorde.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “De verhalen liggen in een lange ___ op tafel.”',
        options: ['rij', 'rei', 'rije'],
        correct: 'rij',
        explanation: 'Een reeks dingen achter elkaar is een rij. Je schrijft rij met ij.'
      },
      {
        area: 'explore',
        prompt: 'Welk voorwerp zal in een bak water waarschijnlijk zinken?',
        options: ['een metalen lepel', 'een kurk', 'een lege plastic dop'],
        correct: 'een metalen lepel',
        explanation: 'Een metalen lepel is zwaarder en dichter dan water en zinkt meestal. Een kurk en een lege plastic dop blijven meestal drijven.'
      }
    ]
  }
};
