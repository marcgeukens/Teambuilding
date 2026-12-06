export const ACTIVE_DATE = '2026-12-06';
export const DAILY_CONTENT = {
  '2026-12-06': {
    title: 'De rode mijterroute',
    questions: [
      {
        area: 'math',
        prompt: 'In een mand liggen 6 kleine boekjes. De Sint legt er 8 boekjes bij. Hoeveel boekjes liggen er nu?',
        options: ['14', '13', '15'],
        correct: '14',
        explanation: 'Ga via 10: splits 8 in 4 en 4. Eerst 6 + 4 = 10, daarna 10 + 4 = 14.',
        sock: {operator: '+', start: 6, splitTotal: 8, first: 4, second: 4, result: 14, step: '6 + 4 = 10, daarna 10 + 4 = 14.'},
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “Het koude ___ smelt in de warme kamer.”',
        options: ['ijs', 'eis', 'eys'],
        correct: 'ijs',
        explanation: 'Bevroren water heet ijs. Dat woord schrijf je met ij.'
      },
      {
        area: 'explore',
        prompt: 'Welke vorm heeft geen rechte zijden en geen hoekpunten?',
        options: ['een cirkel', 'een vierkant', 'een driehoek'],
        correct: 'een cirkel',
        explanation: 'De rand van een cirkel is helemaal gebogen. Een cirkel heeft geen rechte zijden en geen hoekpunten.'
      },
      {
        area: 'math',
        prompt: 'Pikachu maakt 5 sprongen van telkens 2 vakjes. Het begint bij 0. Op welk getal komt het? Kies de passende maalsom: 5 × 2 = ?',
        options: ['10', '7', '12'],
        correct: '10',
        explanation: 'Vijf sprongen van 2 geven 2, 4, 6, 8, 10. Dat zijn 5 groepjes van 2: 5 × 2 = 10.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Het briefje bij de mijter',
        passage: 'Beste Liam, deze verrassing is voor jou. Zet eerst het prentenboek in de kast. Leg daarna de rode stift in de tekenlade. Dan kun je de kleine doos onder de stoel openen. Groetjes van de Sint.',
        prompt: 'Voor wie is de boodschap, en wat moet die persoon als eerste doen?',
        options: ['Voor Liam; hij zet eerst het prentenboek in de kast.', 'Voor de Sint; hij opent eerst de doos.', 'Voor juf Barbara; zij legt eerst de stift onder de stoel.'],
        correct: 'Voor Liam; hij zet eerst het prentenboek in de kast.',
        explanation: 'De ontvanger staat bovenaan: Liam. Het woord eerst toont dat het prentenboek vóór de andere stappen in de kast moet.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Twee rechte lijnen blijven overal even ver van elkaar en kruisen nooit. Hoe heten die lijnen?',
        options: ['evenwijdige lijnen', 'snijdende lijnen', 'gebogen lijnen'],
        correct: 'evenwijdige lijnen',
        explanation: 'Evenwijdige lijnen lopen in dezelfde richting, blijven even ver van elkaar en kruisen niet.'
      },
      {
        area: 'math',
        prompt: 'Erling Haaland zet 18 oefenkegels klaar. Hij haalt er 6 weg. Hoeveel kegels blijven staan?',
        options: ['12', '11', '13'],
        correct: '12',
        explanation: 'Reken 18 − 6. Zes stappen terug vanaf 18 brengen je bij 12.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is het werkwoord in de zin “Het piepkleine pipimonster danst naast de mijter”?',
        options: ['danst', 'pipimonster', 'piepkleine'],
        correct: 'danst',
        explanation: 'Danst zegt wat het pipimonster doet en is dus het werkwoord. Pipimonster is een zelfstandig naamwoord en piepkleine is een eigenschap.'
      },
      {
        area: 'explore',
        prompt: 'In de rode, blauwe en gele doos zit telkens één ding: een wortel, een bel en een tekening. De bel zit in de blauwe doos. De tekening zit niet in de rode doos. Wat zit in de rode doos?',
        options: ['de wortel', 'de bel', 'de tekening'],
        correct: 'de wortel',
        explanation: 'De bel zit al in blauw. De tekening kan niet in rood en moet dus in geel. Dan blijft voor de rode doos alleen de wortel over.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Welk getal ontbreekt? ? − 4 = 12',
        options: ['16', '8', '15'],
        correct: '16',
        explanation: 'Denk omgekeerd: 12 + 4 = 16. Controleer daarna: 16 − 4 = 12.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “Noor en Aya zijn klaar. ___ leggen de kaarten in de doos.”',
        options: ['Zij', 'Zei', 'Sei'],
        correct: 'Zij',
        explanation: 'Zij verwijst hier naar Noor en Aya. Dat woord schrijf je met ij.'
      },
      {
        area: 'explore',
        prompt: 'Welk voorwerp wordt het best aangetrokken door een magneet?',
        options: ['een ijzeren paperclip', 'een houten blokje', 'een wollen sok'],
        correct: 'een ijzeren paperclip',
        explanation: 'Een magneet trekt ijzer aan. Een ijzeren paperclip wordt daarom wel aangetrokken, hout en wol niet.'
      }
    ]
  }
};
