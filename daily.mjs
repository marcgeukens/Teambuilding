export const ACTIVE_DATE = '2026-12-14';
export const DAILY_CONTENT = {
  '2026-12-14': {
    title: 'De winterlichtmissie',
    questions: [
      {
        area: 'math',
        prompt: 'Pikachu ziet 8 lichtjes en daarna nog 5 lichtjes. Hoeveel lichtjes zijn dat samen?',
        options: ['13', '12', '14'],
        correct: '13',
        explanation: 'Ga via 10: splits 5 in 2 en 3. Eerst 8 + 2 = 10, daarna 10 + 3 = 13. Samen zijn er 13 lichtjes.',
        sock: { operator: '+', start: 8, splitTotal: 5, first: 2, second: 3, result: 13, step: '8 + 2 = 10, daarna 10 + 3 = 13.' },
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'De winterochtend',
        listenGroup: 'winterlicht-14-december',
        listenText: 'Op maandag 14 december vertelt juf Barbara over de winterochtend. De Fonkelende Feniksen verzamelen om halfnegen bij de klasdeur. Liam neemt een leesboek en een blauw potlood mee. Na het lezen hangen ze papieren lichtjes op in de gang. Noor draagt de doos met lichtjes. Om negen uur begint de rekenronde.',
        prompt: 'Op welke dag en datum verzamelen de Fonkelende Feniksen? Typ de dag en de datum.',
        type: 'text',
        accepted: ['maandag 14 december', 'maandag, 14 december', 'ma 14 december', 'maandag 14/12', 'maandag 14-12'],
        correct: 'maandag 14 december',
        explanation: 'In de eerste zin hoor je beide stukjes: maandag én 14 december. Voor een volledig antwoord heb je de dag en de datum nodig.',
        challenge: true
      },
      {
        area: 'explore',
        storyTitle: 'De winterochtend',
        listenGroup: 'winterlicht-14-december',
        prompt: 'Welke klok toont wanneer de kinderen bij de klasdeur verzamelen?',
        options: ['08:30', '08:00', '09:00'],
        correct: '08:30',
        explanation: 'De kinderen verzamelen om halfnegen. Halfnegen is 08.30 uur.',
        clockOptions: {
          '08:30': { hour: 8, minute: 30, label: 'halfnegen' },
          '08:00': { hour: 8, minute: 0, label: 'acht uur' },
          '09:00': { hour: 9, minute: 0, label: 'negen uur' }
        }
      },
      {
        area: 'math',
        prompt: 'Er liggen 12 wanten in paren van 2. Hoeveel paren zijn er? Kies het ontbrekende getal: ? × 2 = 12.',
        options: ['6', '5', '7'],
        correct: '6',
        explanation: 'Maak groepjes van 2 wanten: 2 + 2 + 2 + 2 + 2 + 2 = 12. Dat zijn 6 paren. De passende maalsom is 6 × 2 = 12.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'De winterochtend',
        listenGroup: 'winterlicht-14-december',
        prompt: 'Wie draagt de doos, en waar hangen de kinderen de papieren lichtjes op?',
        options: ['Noor draagt de doos; in de gang.', 'Liam draagt de doos; op de speelplaats.', 'Juf Barbara draagt de doos; bij de klasdeur.'],
        correct: 'Noor draagt de doos; in de gang.',
        explanation: 'Luister naar twee zinnen: Noor draagt de doos met lichtjes. De kinderen hangen de papieren lichtjes op in de gang.'
      },
      {
        area: 'explore',
        prompt: 'Welk voorwerp laat het meeste licht door?',
        options: ['een helder glas', 'een stuk karton', 'een houten blok'],
        correct: 'een helder glas',
        explanation: 'Helder glas is doorzichtig en laat veel licht door. Karton en hout houden het licht tegen.'
      },
      {
        area: 'math',
        prompt: 'Kevin De Bruyne legt 18 pionnen klaar. Hij ruimt er 5 op. Hoeveel pionnen blijven staan?',
        options: ['13', '12', '14'],
        correct: '13',
        explanation: 'Reken 18 − 5 = 13. Er blijven 13 pionnen staan.'
      },
      {
        area: 'language',
        prompt: 'De kakakabouter ziet meer dan één kaars. Welke woordgroep is juist?',
        options: ['de kaarsen', 'het kaarsen', 'de kaars'],
        correct: 'de kaarsen',
        explanation: 'Meer dan één kaars zijn kaarsen. Het passende lidwoord bij het meervoud is de: de kaarsen.'
      },
      {
        area: 'explore',
        prompt: 'Liam, Noor en Aya hangen elk een andere vorm op: een ster, een hart of een maan. Noor hangt de maan op. Aya hangt de ster op. Welke vorm hangt Liam op?',
        options: ['het hart', 'de ster', 'de maan'],
        correct: 'het hart',
        explanation: 'Noor heeft de maan en Aya heeft de ster. Die twee vormen zijn al gebruikt. Voor Liam blijft het hart over.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Welk getal is oneven en ligt tussen 16 en 20?',
        options: ['17', '18', '20'],
        correct: '17',
        explanation: 'De getallen tussen 16 en 20 zijn 17, 18 en 19. Van de keuzes is alleen 17 oneven.'
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “Na school spelen de kinderen op het ___.”',
        options: ['plein', 'plijn', 'plien'],
        correct: 'plein',
        explanation: 'Een open plaats om te spelen is een plein. Je schrijft plein met ei.'
      },
      {
        area: 'explore',
        prompt: 'Twee rechte lijnen blijven overal even ver van elkaar en ontmoeten elkaar nooit. Hoe heten ze?',
        options: ['evenwijdige lijnen', 'snijdende lijnen', 'gebogen lijnen'],
        correct: 'evenwijdige lijnen',
        explanation: 'Evenwijdige lijnen blijven op dezelfde afstand van elkaar. Ze snijden elkaar niet.'
      }
    ]
  }
};
