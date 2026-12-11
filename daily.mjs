export const ACTIVE_DATE = '2026-12-11';
export const DAILY_CONTENT = {
  '2026-12-11': {
    title: 'De wintersporencode',
    questions: [
      {
        area: 'math',
        prompt: 'Aan het raam hangen 14 papieren sneeuwvlokken. De wind blaast er 6 weg. Hoeveel sneeuwvlokken blijven hangen?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Ga via 10: splits 6 in 4 en 2. Eerst 14 − 4 = 10, daarna 10 − 2 = 8. Er blijven 8 sneeuwvlokken hangen.',
        sock: {
          operator: '-',
          start: 14,
          splitTotal: 6,
          first: 4,
          second: 2,
          result: 8,
          step: '14 − 4 = 10, daarna 10 − 2 = 8.'
        },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord is de eigenschap in de zin “De glinsterende kaart ligt op tafel”?',
        options: ['glinsterende', 'kaart', 'ligt'],
        correct: 'glinsterende',
        explanation: 'Glinsterende vertelt hoe de kaart is en is dus een eigenschap. Kaart is een zelfstandig naamwoord en ligt is een werkwoord.'
      },
      {
        area: 'explore',
        prompt: 'Drie even grote ijsblokjes liggen in de diepvries, op tafel en naast de verwarming. Welk ijsblokje smelt waarschijnlijk het snelst?',
        options: ['het ijsblokje naast de verwarming', 'het ijsblokje in de diepvries', 'het ijsblokje op tafel'],
        correct: 'het ijsblokje naast de verwarming',
        explanation: 'Naast de verwarming is het het warmst. Warmte laat het ijsblokje daar het snelst smelten.'
      },
      {
        area: 'math',
        prompt: 'Pikachu verdeelt 16 energiekaartjes eerlijk over 2 mappen. Hoeveel kaartjes komen in elke map? Kies de passende deelsom: 16 : 2 = ?',
        options: ['8', '6', '10'],
        correct: '8',
        explanation: 'Je maakt 2 eerlijke groepjes van 8 kaartjes. Samen zijn dat 16 kaartjes. De passende deelsom is 16 : 2 = 8.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Het winteratelier',
        passage: 'Vrijdag na de speeltijd maakt de klas winterkaarten in het knutselhoekje. Noor brengt zilverpapier mee. Liam legt de afgewerkte kaarten in de blauwe doos. Na de middag brengt juf Barbara de doos naar de bibliotheek.',
        prompt: 'Wanneer maakt de klas de winterkaarten, en wie brengt de doos daarna naar de bibliotheek?',
        options: ['Vrijdag na de speeltijd; juf Barbara.', 'Vrijdag voor de speeltijd; Noor.', 'Maandag na de middag; Liam.'],
        correct: 'Vrijdag na de speeltijd; juf Barbara.',
        explanation: 'Zoek beide stukjes terug: de klas knutselt vrijdag na de speeltijd. Daarna brengt juf Barbara de doos naar de bibliotheek.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Het winteratelier begint om 15.00 uur en duurt een halfuur. Wanneer is het klaar?',
        options: ['15.30 uur', '15.15 uur', '16.00 uur'],
        correct: '15.30 uur',
        explanation: 'Een halfuur na 15.00 uur is 15.30 uur.'
      },
      {
        area: 'math',
        prompt: 'Cristiano Ronaldo zet 19 oefenkegels klaar. Hij ruimt er 6 op. Hoeveel kegels blijven staan?',
        options: ['13', '12', '14'],
        correct: '13',
        explanation: 'Reken 19 − 6 = 13. Er blijven 13 oefenkegels staan.'
      },
      {
        area: 'language',
        prompt: 'Welke keuze heeft het passende lidwoord en het juiste meervoud?',
        options: ['het kind – de kinderen', 'de kind – de kinders', 'het kind – het kinderen'],
        correct: 'het kind – de kinderen',
        explanation: 'Je zegt het kind in het enkelvoud en de kinderen in het meervoud.'
      },
      {
        area: 'explore',
        prompt: 'Squirtle kijkt naar het westen. Het draait links, daarna rechts en dan nog eens rechts. Naar welke richting kijkt het nu?',
        options: ['het noorden', 'het zuiden', 'het oosten'],
        correct: 'het noorden',
        explanation: 'Van west ga je met links naar zuid. Met rechts ga je terug naar west. Nog eens rechts brengt je naar noord.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Een doos bevat 1 tiental witte kralen en 9 losse blauwe kralen. Hoeveel kralen zijn dat samen?',
        options: ['19', '10', '91'],
        correct: '19',
        explanation: 'Eén tiental is 10. Tel daar 9 eenheden bij: 10 + 9 = 19.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “De kakakabouter maakt sneeuwpret op het ___.”',
        options: ['plein', 'plijn', 'pleyn'],
        correct: 'plein',
        explanation: 'Je schrijft plein met ei: p-l-e-i-n.'
      },
      {
        area: 'explore',
        prompt: 'Liam drukt de zool van zijn laars in natte klei. Wat ziet hij wanneer hij de laars optilt?',
        options: ['een afdruk met het patroon van de zool', 'alleen een rechte lijn', 'de schaduw van de laars'],
        correct: 'een afdruk met het patroon van de zool',
        explanation: 'De laars duwt in de zachte klei. Daardoor blijft de vorm en het patroon van de zool als afdruk achter.'
      }
    ]
  }
};
