export const ACTIVE_DATE = '2026-12-03';
export const DAILY_CONTENT = {
  '2026-12-03': {
    title: 'De groene speelplaats',
    questions: [
      {
        area: 'math',
        prompt: 'In de moestuin staan 16 kleine plantjes. 8 plantjes gaan naar een andere bak. Hoeveel plantjes blijven staan?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Ga via 10: splits 8 in 6 en 2. Eerst 16 − 6 = 10, daarna 10 − 2 = 8.',
        sock: {operator: '-', start: 16, splitTotal: 8, first: 6, second: 2, result: 8, step: '16 − 6 = 10, daarna 10 − 2 = 8.'},
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Dromen voor de speelplaats',
        listenGroup: 'leerlingenraad-3-december',
        listenText: 'Op maandag 30 november kwam de leerlingenraad samen. De kinderen dachten na over een fijnere school. Ze dromen van een groene speelplaats met bloemen, planten en een moestuin. Misschien kunnen ze later soep maken met groenten uit de eigen oogst. Ook een muziekspeelplaats en extra materiaal voor de Plaza staan op hun wenslijst. Om halfvier vertelt Liam thuis welk plan hij het leukste vindt.',
        prompt: 'Waarom willen de leerlingen een moestuin aanleggen?',
        options: ['Om groenten te kweken en er misschien later soep van te maken.', 'Om er voetballen onder de grond te verstoppen.', 'Om alle bloemen en planten weg te halen.'],
        correct: 'Om groenten te kweken en er misschien later soep van te maken.',
        explanation: 'Je combineert twee stukjes uit het bericht: in de moestuin groeien groenten en met die eigen oogst kan later soep worden gemaakt.',
        challenge: true
      },
      {
        area: 'explore',
        storyTitle: 'Dromen voor de speelplaats',
        listenGroup: 'leerlingenraad-3-december',
        prompt: 'Welke klok toont wanneer Liam thuis over zijn favoriete plan vertelt?',
        options: ['15:30', '15:00', '16:30'],
        correct: '15:30',
        explanation: 'Halfvier is een halfuur vóór vier uur. Dat is 15.30 uur.',
        clockOptions: {
          '15:30': {hour: 15, minute: 30, label: 'halfvier'},
          '15:00': {hour: 15, minute: 0, label: 'drie uur'},
          '16:30': {hour: 16, minute: 30, label: 'halfvijf'}
        }
      },
      {
        area: 'math',
        prompt: 'Er zijn 16 zaadzakjes. De kinderen leggen ze eerlijk in groepjes van 2. Hoeveel groepjes maken ze?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Je verdeelt 16 zakjes in 8 eerlijke groepjes van telkens 2. De passende deelsom is 16 : 2 = 8. Het quotiënt is 8.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Dromen voor de speelplaats',
        listenGroup: 'leerlingenraad-3-december',
        type: 'text',
        prompt: 'Op welke dag en datum kwam de leerlingenraad samen? Typ de dag en de datum.',
        accepted: ['maandag 30 november', 'maandag 30 november 2026', 'maandag 30/11', 'maandag 30-11', 'maandag 30 11'],
        correct: 'maandag 30 november',
        explanation: 'De eerste zin van het luisterbericht zegt: op maandag 30 november kwam de leerlingenraad samen.'
      },
      {
        area: 'explore',
        prompt: 'Twee rechte tuinpaden kruisen elkaar zoals een plusteken en maken vier rechte hoeken. Hoe heten die lijnen?',
        options: ['loodrecht snijdende lijnen', 'evenwijdige lijnen', 'gebogen lijnen'],
        correct: 'loodrecht snijdende lijnen',
        explanation: 'Loodrecht snijdende lijnen kruisen elkaar en vormen rechte hoeken, zoals bij een plusteken.'
      },
      {
        area: 'math',
        prompt: 'Kylian Mbappé zet 11 oefenkegels klaar. Hoeveel kegels moet hij erbij zetten om er 18 te hebben?',
        options: ['7', '6', '8'],
        correct: '7',
        explanation: 'Zoek het ontbrekende getal: 11 + ? = 18. Van 11 naar 18 zijn 7 stappen.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “Op het groene ___ klinkt straks muziek.”',
        options: ['plein', 'plijn', 'pein'],
        correct: 'plein',
        explanation: 'Je schrijft plein met ei. Een plein is een open plaats.'
      },
      {
        area: 'explore',
        prompt: 'Op het plan ligt de muziekhoek ten noorden van de moestuin. De Plaza ligt ten oosten van de moestuin. Liam gaat van de moestuin naar de muziekhoek, terug naar de moestuin en dan naar het oosten. Waar eindigt hij?',
        options: ['bij de Plaza', 'bij de muziekhoek', 'ten westen van de moestuin'],
        correct: 'bij de Plaza',
        explanation: 'Eerst gaat Liam naar het noorden en daarna terug naar zijn startpunt. Vanuit de moestuin gaat hij vervolgens naar het oosten. Daar ligt de Plaza.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Pikachu heeft 1 volle doos met 10 energiekaartjes en nog 6 losse kaartjes. Hoeveel kaartjes heeft hij samen?',
        options: ['16', '61', '10'],
        correct: '16',
        explanation: 'Eén tiental en 6 eenheden vormen samen het getal 16.'
      },
      {
        area: 'language',
        prompt: 'Welke twee woorden zijn allebei zelfstandige naamwoorden?',
        options: ['bloem en tuin', 'groen en mooi', 'groeien en zingen'],
        correct: 'bloem en tuin',
        explanation: 'Een bloem is een plant en een tuin is een plaats. Het zijn zelfstandige naamwoorden. Groen en mooi zijn eigenschappen; groeien en zingen zijn werkwoorden.'
      },
      {
        area: 'explore',
        prompt: 'Welke keuze helpt een jong plantje het best groeien?',
        options: ['water en voldoende licht geven', 'het elke dag in een donkere kast zetten', 'de wortels telkens uit de grond trekken'],
        correct: 'water en voldoende licht geven',
        explanation: 'Een plantje heeft onder andere water en licht nodig om gezond te kunnen groeien.'
      }
    ]
  }
};
