export const ACTIVE_DATE = '2026-12-04';
export const DAILY_CONTENT = {
  '2026-12-04': {
    title: 'De pakjesroute',
    questions: [
      {
        area: 'math',
        prompt: 'In de mand liggen 9 pakjes. Er komen 7 pakjes bij. Hoeveel pakjes liggen er nu in de mand?',
        options: ['16', '15', '17'],
        correct: '16',
        explanation: 'Ga via 10: splits 7 in 1 en 6. Eerst 9 + 1 = 10, daarna 10 + 6 = 16.',
        sock: {operator: '+', start: 9, splitTotal: 7, first: 1, second: 6, result: 16, step: '9 + 1 = 10, daarna 10 + 6 = 16.'},
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'De blauwe mand',
        passage: 'Op vrijdag 4 december maken Liam en Noor een verrassing. Eerst stoppen ze een tekening in een rode envelop. Daarna kleven ze drie sterren op de envelop. Ten slotte leggen ze de envelop in de blauwe mand naast de klasdeur.',
        prompt: 'Wat doen Liam en Noor nadat de tekening in de envelop zit, en waar leggen ze de envelop daarna?',
        options: ['Ze kleven sterren en leggen de envelop in de blauwe mand.', 'Ze kleuren een boek en leggen het op de vensterbank.', 'Ze halen de tekening eruit en leggen de envelop in hun boekentas.'],
        correct: 'Ze kleven sterren en leggen de envelop in de blauwe mand.',
        explanation: 'Je combineert de volgorde en de plaats uit de tekst: na de tekening komen de sterren, daarna gaat de envelop in de blauwe mand.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Twee lijnstukken komen samen en vormen een hoek. Hoe heten het punt waar ze samenkomen en de twee lijnstukken?',
        options: ['het hoekpunt en de benen', 'het middelpunt en de bogen', 'het beginpunt en de cirkels'],
        correct: 'het hoekpunt en de benen',
        explanation: 'Het punt van een hoek heet het hoekpunt. De twee lijnstukken die daar samenkomen, heten de benen.'
      },
      {
        area: 'math',
        prompt: 'Er liggen 18 belletjes in paren van 2. Hoeveel paren zijn er? Vul de passende maalsom aan: ? × 2 = 18.',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Je maakt 9 gelijke paren met telkens 2 belletjes. Dat zijn 9 groepjes van 2: 9 × 2 = 18. De ontbrekende factor is 9.',
        tableOfTwo: true
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “De kinderen staan in een nette ___ voor de blauwe mand.”',
        options: ['rij', 'rei', 'rj'],
        correct: 'rij',
        explanation: 'Een rij van mensen schrijf je met ij.'
      },
      {
        area: 'explore',
        prompt: 'Het knutselen begint om 15.20 uur en duurt 20 minuten. Wanneer is het klaar?',
        options: ['15.40 uur', '15.30 uur', '16.20 uur'],
        correct: '15.40 uur',
        explanation: 'Tel 20 minuten bij 15.20 uur. Dan kom je uit op 15.40 uur.'
      },
      {
        area: 'math',
        prompt: 'Lionel Messi heeft 14 voetbalstickers. Hij geeft er 5 weg. Hoeveel stickers houdt hij over?',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Ga via 10: splits 5 in 4 en 1. Eerst 14 − 4 = 10, daarna 10 − 1 = 9.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is een zelfstandig naamwoord?',
        options: ['pakje', 'dragen', 'rood'],
        correct: 'pakje',
        explanation: 'Een pakje is een ding en dus een zelfstandig naamwoord. Dragen is een werkwoord en rood is een eigenschap.'
      },
      {
        area: 'explore',
        prompt: 'Vandaag is het vrijdag 4 december. Welke dag en datum is het twee dagen later?',
        options: ['zondag 6 december', 'zaterdag 5 december', 'maandag 7 december'],
        correct: 'zondag 6 december',
        explanation: 'Eén dag later is het zaterdag 5 december. Nog één dag later is het zondag 6 december.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Pikachu heeft 1 vol tiental energiekaartjes en nog 8 losse kaartjes. Welk getal hoort daarbij?',
        options: ['18', '81', '10'],
        correct: '18',
        explanation: 'Eén tiental is 10. Met 8 losse eenheden erbij krijg je 10 + 8 = 18.'
      },
      {
        area: 'language',
        prompt: 'Welk vraagwoord past? “___ lacht Noor om de tekening van het piepkleine pipimonster?”',
        options: ['Waarom', 'Waar', 'Wie'],
        correct: 'Waarom',
        explanation: 'Je vraagt naar de reden waarom Noor lacht. Daarom gebruik je het vraagwoord waarom.'
      },
      {
        area: 'explore',
        prompt: 'Een papieren tekening moet droog blijven in de regen. Welke buitenste laag beschermt het best?',
        options: ['een gesloten plastic hoes', 'een vel keukenpapier', 'een open stoffen zak'],
        correct: 'een gesloten plastic hoes',
        explanation: 'Een gesloten plastic hoes laat regenwater niet bij de papieren tekening komen.'
      }
    ]
  }
};
