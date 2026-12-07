export const ACTIVE_DATE = '2026-12-07';
export const DAILY_CONTENT = {
  '2026-12-07': {
    title: 'De winterlichtcode',
    questions: [
      {
        area: 'math',
        prompt: 'Aan een tak hangen 14 lichtjes. 6 lichtjes gaan uit. Hoeveel lichtjes blijven branden?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Ga via 10: splits 6 in 4 en 2. Eerst 14 − 4 = 10, daarna 10 − 2 = 8.',
        sock: {operator: '-', start: 14, splitTotal: 6, first: 4, second: 2, result: 8, step: '14 − 4 = 10, daarna 10 − 2 = 8.'},
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Het winterlichtbericht',
        listenGroup: 'winterlicht-7-december',
        listenText: 'Vandaag is het maandag 7 december. Na school komt Liam om halfvijf naar het knutselhoekje van buurthuis De Ster. Hij brengt één lege glazen bokaal mee. Begeleider Noor legt zijdepapier, lijm en elektrische lichtjes klaar. Eerst plakken de kinderen gekleurde stukjes papier op hun bokaal. Daarna zetten ze er een elektrisch lichtje in, zodat het winterlicht veilig kan schijnen.',
        prompt: 'Wat moet Liam meebrengen, en waar moet hij na school zijn?',
        options: ['Een lege glazen bokaal; in het knutselhoekje van buurthuis De Ster.', 'Een zaklamp; op de speelplaats van de school.', 'Een glazen bord; in de keuken van buurthuis De Ster.'],
        correct: 'Een lege glazen bokaal; in het knutselhoekje van buurthuis De Ster.',
        explanation: 'Zoek beide stukjes terug in het bericht: Liam brengt een lege glazen bokaal mee én gaat naar het knutselhoekje van buurthuis De Ster.',
        challenge: true
      },
      {
        area: 'explore',
        storyTitle: 'Het winterlichtbericht',
        listenGroup: 'winterlicht-7-december',
        prompt: 'Welke klok toont wanneer Liam in het buurthuis moet zijn?',
        options: ['16:30', '16:00', '17:30'],
        correct: '16:30',
        explanation: 'Halfvijf betekent een halfuur vóór vijf uur. In de namiddag is dat 16.30 uur.',
        clockOptions: {
          '16:30': {hour: 16, minute: 30, label: 'halfvijf in de namiddag'},
          '16:00': {hour: 16, minute: 0, label: 'vier uur in de namiddag'},
          '17:30': {hour: 17, minute: 30, label: 'halfzes in de namiddag'}
        }
      },
      {
        area: 'math',
        prompt: 'Pikachu en Squirtle verdelen 14 energiekaartjes eerlijk met hun tweeën. Hoeveel kaartjes krijgt elk? Kies de passende deelsom: 14 : 2 = ?',
        options: ['7', '6', '8'],
        correct: '7',
        explanation: 'Verdeel 14 kaartjes eerlijk over 2 groepjes: elk krijgt 7 kaartjes. De passende deelsom is 14 : 2 = 7.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Het winterlichtbericht',
        listenGroup: 'winterlicht-7-december',
        prompt: 'Op welke dag en datum speelt het bericht? Typ de dag en de datum.',
        type: 'text',
        accepted: ['maandag 7 december', 'maandag 7 december 2026', 'maandag 7/12', 'maandag 07/12', 'maandag 7-12', 'maandag 07-12', 'maandag 7 12'],
        correct: 'maandag 7 december',
        explanation: 'De eerste zin zegt: “Vandaag is het maandag 7 december.” Je antwoord heeft beide delen nodig: maandag én 7 december.'
      },
      {
        area: 'explore',
        prompt: 'Een hoek bestaat uit twee benen die samenkomen. Hoe heet het punt waar de benen samenkomen?',
        options: ['het hoekpunt', 'een rechte', 'een gebogen lijn'],
        correct: 'het hoekpunt',
        explanation: 'De twee benen van een hoek komen samen in één punt. Dat punt heet het hoekpunt.'
      },
      {
        area: 'math',
        prompt: 'Cristiano Ronaldo zet 9 rode en 4 blauwe kegels neer. Daarna ruimt hij 5 kegels op. Hoeveel kegels blijven staan?',
        options: ['8', '9', '10'],
        correct: '8',
        explanation: 'Reken in twee stappen: 9 + 4 = 13 kegels. Daarna 13 − 5 = 8 kegels.'
      },
      {
        area: 'language',
        prompt: 'Welke keuze benoemt “winterjas” helemaal juist?',
        options: ['de winterjas – een ding – winterjassen', 'het winterjas – een werkwoord – winterjassen', 'de winterjas – een eigenschap – winterjassen'],
        correct: 'de winterjas – een ding – winterjassen',
        explanation: 'Winterjas is een zelfstandig naamwoord voor een ding. Het lidwoord is de en het meervoud is winterjassen.'
      },
      {
        area: 'explore',
        prompt: 'Liam kijkt naar het westen. Hij draait links, daarna rechts en dan nog eens links. Naar welke richting kijkt hij nu?',
        options: ['het zuiden', 'het noorden', 'het oosten'],
        correct: 'het zuiden',
        explanation: 'Volg elke draai: westen → links is zuiden → rechts is westen → links is opnieuw zuiden.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Een doos bevat 3 tientallen en 4 losse kralen. Welk getal hoort daarbij?',
        options: ['34', '43', '7'],
        correct: '34',
        explanation: 'Drie tientallen zijn 30. Met 4 losse eenheden erbij krijg je 30 + 4 = 34.'
      },
      {
        area: 'language',
        prompt: 'Welke zin is helemaal juist geschreven?',
        options: ['Zij eet rijst op het plein.', 'Zei eet reist op het plein.', 'Zij eet rijst op het plijn.'],
        correct: 'Zij eet rijst op het plein.',
        explanation: 'Zij en rijst schrijf je met ij. Plein schrijf je met ei.'
      },
      {
        area: 'explore',
        prompt: 'Een lamp schijnt op een speelgoedfiguur. Wat gebeurt er met de schaduw als je de figuur dichter bij de lamp zet?',
        options: ['De schaduw wordt groter.', 'De schaduw verdwijnt altijd.', 'De schaduw wordt een lichtvlek.'],
        correct: 'De schaduw wordt groter.',
        explanation: 'Dicht bij de lamp houdt de figuur een groter deel van het licht tegen. Daardoor wordt de schaduw groter.'
      }
    ]
  }
};
