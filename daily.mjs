export const ACTIVE_DATE = '2026-12-17';
export const DAILY_CONTENT = {
  '2026-12-17': {
    title: 'Winterconcert-speurtocht',
    questions: [
      {
        area: 'math',
        prompt: 'Voor het concert liggen 7 groene en 8 gouden sterren klaar. Hoeveel sterren zijn dat samen?',
        options: ['15', '14', '16'],
        correct: '15',
        explanation: 'Ga via 10: splits 8 in 3 en 5. Eerst 7 + 3 = 10, daarna 10 + 5 = 15. Samen zijn er 15 sterren.',
        sock: { operator: '+', start: 7, splitTotal: 8, first: 3, second: 5, result: 15, step: '7 + 3 = 10, daarna 10 + 5 = 15.' },
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Bericht over het winterconcert',
        listenGroup: 'winterconcert-17-december',
        listenText: 'Vandaag is het donderdag 17 december. Om twintig voor vijf verzamelen de kinderen op de plaza van de speelplaats. Om vijf uur begint het winterconcert. De kinderen treden één keer op de trappen van de speelplaats op. De ouders van de lagere school kijken op de plaza op de eerste verdieping. Na het concert worden Liam en de kinderen van het eerste en tweede leerjaar in hun eigen studio opgehaald. Morgen is er een winterfeestje in de klas en mag Liam een kersttrui dragen en een redelijk gezond hapje meebrengen.',
        prompt: 'Welke dag en datum is het vandaag? Typ de dag en de datum.',
        type: 'text',
        accepted: ['donderdag 17 december', 'donderdag, 17 december', 'do 17 december', 'donderdag 17/12', 'donderdag 17-12'],
        correct: 'donderdag 17 december',
        explanation: 'In de eerste zin hoor je beide gevraagde stukjes: donderdag én 17 december. Voor een volledig antwoord heb je de dag en de datum nodig.'
      },
      {
        area: 'explore',
        storyTitle: 'Bericht over het winterconcert',
        listenGroup: 'winterconcert-17-december',
        prompt: 'Welke klok toont wanneer het winterconcert begint?',
        options: ['17:00', '16:40', '17:30'],
        correct: '17:00',
        explanation: 'In het bericht hoor je dat het winterconcert om vijf uur begint. Dat is 17.00 uur.',
        clockOptions: {
          '17:00': { hour: 17, minute: 0, label: 'vijf uur' },
          '16:40': { hour: 16, minute: 40, label: 'twintig voor vijf' },
          '17:30': { hour: 17, minute: 30, label: 'halfzes' }
        }
      },
      {
        area: 'math',
        prompt: 'Pikachu maakt 7 paren van telkens 2 papieren blaadjes. Hoeveel blaadjes gebruikt Pikachu?',
        options: ['14', '12', '16'],
        correct: '14',
        explanation: 'Er zijn 7 groepjes van 2 blaadjes: 2 + 2 + 2 + 2 + 2 + 2 + 2 = 14. De passende maalsom is 7 × 2 = 14.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Bericht over het winterconcert',
        listenGroup: 'winterconcert-17-december',
        prompt: 'Waar verzamelen de kinderen vandaag, en wat mag Liam morgen meebrengen?',
        options: ['Op de plaza van de speelplaats; een redelijk gezond hapje.', 'In hun eigen studio; twee gouden sterren.', 'Op de eerste verdieping; een muziekstandaard.'],
        correct: 'Op de plaza van de speelplaats; een redelijk gezond hapje.',
        explanation: 'Zoek twee verschillende zinnen terug: vandaag verzamelen de kinderen op de plaza van de speelplaats. Morgen mag Liam voor het winterfeestje een redelijk gezond hapje meebrengen.',
        challenge: true
      },
      {
        area: 'explore',
        storyTitle: 'Bericht over het winterconcert',
        listenGroup: 'winterconcert-17-december',
        prompt: 'Waar kijken de ouders van de lagere school naar het concert?',
        options: ['op de plaza op de eerste verdieping', 'in de studio van het tweede leerjaar', 'aan de ijzeren poort'],
        correct: 'op de plaza op de eerste verdieping',
        explanation: 'In het bericht hoor je dat de ouders van de lagere school op de plaza op de eerste verdieping kijken.'
      },
      {
        area: 'math',
        prompt: 'Erling Haaland heeft 18 oefenkaartjes. Hij geeft er 6 weg. Hoeveel kaartjes houdt hij over?',
        options: ['12', '11', '13'],
        correct: '12',
        explanation: 'Reken 18 − 6 = 12. Hij houdt 12 oefenkaartjes over.'
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “Aan het ___ van het lied buigen de kinderen.”',
        options: ['eind', 'ijnd', 'eint'],
        correct: 'eind',
        explanation: 'Je schrijft eind met ei. Het eind is het laatste stukje van iets.'
      },
      {
        area: 'explore',
        prompt: 'Noor, Liam en Aya dragen elk een andere kleur sjaal: rood, blauw of geel. Liam draagt niet rood. Aya draagt geel. Noor draagt blauw. Welke kleur draagt Liam?',
        options: ['rood', 'blauw', 'geel'],
        correct: 'rood',
        explanation: 'Aya heeft geel en Noor heeft blauw. Die kleuren zijn al gebruikt. Voor Liam blijft rood over.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Welk getal bestaat uit 1 tiental en 9 eenheden?',
        options: ['19', '91', '10'],
        correct: '19',
        explanation: '1 tiental is 10 en 9 eenheden zijn 9. Samen is dat 10 + 9 = 19.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is het werkwoord in de zin “De pipi-pinguïn danst vrolijk”?',
        options: ['danst', 'pinguïn', 'vrolijk'],
        correct: 'danst',
        explanation: 'Danst zegt wat de pinguïn doet en is dus het werkwoord. Pinguïn is een zelfstandig naamwoord en vrolijk is een eigenschap.'
      },
      {
        area: 'explore',
        prompt: 'Een lijn gaat recht, maakt een hoek en gaat daarna opnieuw recht. Hoe heet zo een lijn?',
        options: ['een gebroken lijn', 'een gebogen lijn', 'een rechte lijn'],
        correct: 'een gebroken lijn',
        explanation: 'Een gebroken lijn bestaat uit rechte stukken die bij een hoek van richting veranderen.'
      }
    ]
  }
};
