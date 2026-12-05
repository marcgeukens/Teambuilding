export const ACTIVE_DATE = '2026-12-05';
export const DAILY_CONTENT = {
  '2026-12-05': {
    title: 'De schoenencode',
    questions: [
      {
        area: 'math',
        prompt: 'Er liggen 13 mandarijnen in een mand. Liam legt er 6 bij de schoenen. Hoeveel mandarijnen blijven in de mand?',
        options: ['7', '6', '8'],
        correct: '7',
        explanation: 'Ga via 10: splits 6 in 3 en 3. Eerst 13 − 3 = 10, daarna 10 − 3 = 7.',
        sock: {operator: '-', start: 13, splitTotal: 6, first: 3, second: 3, result: 7, step: '13 − 3 = 10, daarna 10 − 3 = 7.'},
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “Liam zet zijn schoen op het ___.”',
        options: ['plein', 'plijn', 'pleyn'],
        correct: 'plein',
        explanation: 'Het woord plein schrijf je met ei.'
      },
      {
        area: 'explore',
        prompt: 'Op drie treden staan een schoen, een wortel en een tekening. De wortel staat hoger dan de schoen. De tekening staat lager dan de schoen. Wat staat op de middelste trede?',
        options: ['de schoen', 'de wortel', 'de tekening'],
        correct: 'de schoen',
        explanation: 'De wortel staat boven de schoen en de tekening eronder. De schoen moet dus in het midden staan.'
      },
      {
        area: 'math',
        prompt: 'Er zijn 20 chocolademunten. Liam stopt telkens 2 munten in één zakje. Hoeveel zakjes vult hij? Kies de passende deelsom: 20 : 2 = ?',
        options: ['10', '8', '12'],
        correct: '10',
        explanation: 'Je verdeelt 20 munten in groepjes van 2. Dat geeft 10 gelijke groepjes: 20 : 2 = 10.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Een briefje van Noor',
        passage: 'Dag Liam, kom zaterdag om 14 uur naar mijn huis om een schoen te versieren. Breng een rode stift mee. Mijn papa zet warme chocomelk klaar. Groetjes, Noor.',
        prompt: 'Wie stuurde het briefje, en wat moet Liam zelf meebrengen?',
        options: ['Noor stuurde het; Liam brengt een rode stift mee.', 'Noors papa stuurde het; Liam brengt chocomelk mee.', 'Liam stuurde het; Noor brengt een schoen mee.'],
        correct: 'Noor stuurde het; Liam brengt een rode stift mee.',
        explanation: 'Kijk naar de groet voor de zender: Noor. In de boodschap staat dat Liam een rode stift moet meebrengen.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Het versieren begint om 14.00 uur en duurt een halfuur. Wanneer zijn Liam en Noor klaar?',
        options: ['14.30 uur', '14.15 uur', '15.00 uur'],
        correct: '14.30 uur',
        explanation: 'Een halfuur is 30 minuten. Dertig minuten na 14.00 uur is het 14.30 uur.'
      },
      {
        area: 'math',
        prompt: 'Kevin De Bruyne zet 15 oefenkegels klaar. Hij haalt er 4 weg. Hoeveel kegels blijven staan?',
        options: ['11', '10', '12'],
        correct: '11',
        explanation: 'Reken 15 − 4. Vier stappen terug vanaf 15 geven 14, 13, 12, 11. Er blijven 11 kegels staan.'
      },
      {
        area: 'language',
        prompt: 'Welke keuze bevat een zelfstandig naamwoord met het juiste lidwoord en meervoud?',
        options: ['de schoen – de schoenen', 'het lopen – de lopensen', 'de rood – de roden'],
        correct: 'de schoen – de schoenen',
        explanation: 'Een schoen is een ding en dus een zelfstandig naamwoord. Het lidwoord is de en het meervoud is schoenen.'
      },
      {
        area: 'explore',
        prompt: 'Miraidon kijkt naar het noorden. Het draait eerst naar rechts en daarna nog eens naar rechts. Naar welke richting kijkt het nu?',
        options: ['het zuiden', 'het oosten', 'het westen'],
        correct: 'het zuiden',
        explanation: 'Eerst draai je van noord naar oost. Nog een draai naar rechts brengt je van oost naar zuid.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'In een doos zitten 1 tiental pepernoten en nog 9 losse pepernoten. Hoeveel pepernoten zijn dat samen?',
        options: ['19', '91', '10'],
        correct: '19',
        explanation: 'Eén tiental is 10. Met 9 losse eenheden erbij krijg je 10 + 9 = 19.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “Het is ___ om de schoen klaar te zetten.”',
        options: ['tijd', 'teid', 'tijt'],
        correct: 'tijd',
        explanation: 'Het woord tijd schrijf je met ij.'
      },
      {
        area: 'explore',
        prompt: 'Een klein lampje moet door een materiaal heen schijnen. Welk materiaal laat het licht het best door?',
        options: ['helder glas', 'dik karton', 'een wollen muts'],
        correct: 'helder glas',
        explanation: 'Helder glas laat veel licht door. Dik karton en wol houden het licht grotendeels tegen.'
      }
    ]
  }
};
