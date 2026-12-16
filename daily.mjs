export const ACTIVE_DATE = '2026-12-16';
export const DAILY_CONTENT = {
  '2026-12-16': {
    title: 'De natuurconcertcode',
    questions: [
      {
        area: 'math',
        prompt: 'Aan een tak hangen 13 papieren blaadjes. Er vallen er 6 af. Hoeveel blaadjes blijven hangen?',
        options: ['7', '6', '8'],
        correct: '7',
        explanation: 'Ga via 10: splits 6 in 3 en 3. Eerst 13 − 3 = 10, daarna 10 − 3 = 7. Er blijven 7 blaadjes hangen.',
        sock: { operator: '-', start: 13, splitTotal: 6, first: 3, second: 3, result: 7, step: '13 − 3 = 10, daarna 10 − 3 = 7.' },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “Het paard staat rustig in de ___.”',
        options: ['wei', 'wij', 'weij'],
        correct: 'wei',
        explanation: 'Een grasveld voor dieren is een wei. Je schrijft wei met ei.'
      },
      {
        area: 'explore',
        prompt: 'Welke twee delen zijn de lange kanten die samen een hoek vormen?',
        options: ['de benen', 'de hoekpunten', 'de cirkels'],
        correct: 'de benen',
        explanation: 'Een hoek heeft één hoekpunt en twee benen. De benen vertrekken vanuit het hoekpunt.'
      },
      {
        area: 'math',
        prompt: 'Pikachu verdeelt 18 blaadjes eerlijk over 2 muziekstandaards. Hoeveel blaadjes komen op elke standaard?',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Verdeel 18 blaadjes in 2 even grote groepjes. Elk groepje krijgt 9 blaadjes. De passende deelsom is 18 : 2 = 9.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'De kaart voor het natuurconcert',
        passage: 'Mila schrijft een kaart aan Liam. Op de kaart staat: “Kom donderdag om zes uur naar het natuurconcert in de schoolzaal. Neem je groene sjaal mee. We ontmoeten elkaar bij de grote deur.” Mila stopt de kaart in Liams boekentas.',
        prompt: 'Wie is de zender, wanneer begint het concert en wat moet Liam meenemen?',
        options: ['Mila is de zender; donderdag om zes uur; een groene sjaal.', 'Liam is de zender; vrijdag om zes uur; een groene sjaal.', 'Mila is de zender; donderdag om halfzes; een boekentas.'],
        correct: 'Mila is de zender; donderdag om zes uur; een groene sjaal.',
        explanation: 'Zoek drie stukjes terug: Mila schrijft de kaart, het concert is donderdag om zes uur en Liam moet zijn groene sjaal meenemen.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'De repetitie begint om halfvier en duurt een halfuur. Wanneer is de repetitie klaar?',
        options: ['om vier uur', 'om halfvier', 'om halfvijf'],
        correct: 'om vier uur',
        explanation: 'Halfvier is 15.30 uur. Een halfuur later is het 16.00 uur, dus om vier uur.'
      },
      {
        area: 'math',
        prompt: 'Cristiano Ronaldo legt 11 blauwe en 5 groene pionnen klaar. Hoeveel pionnen zijn dat samen?',
        options: ['16', '15', '17'],
        correct: '16',
        explanation: 'Reken 11 + 5 = 16. Samen zijn er 16 pionnen.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is een zelfstandig naamwoord voor een plant?',
        options: ['de spar', 'groen', 'groeit'],
        correct: 'de spar',
        explanation: 'Een spar is een plant en dus een zelfstandig naamwoord. Groen is een eigenschap en groeit is een werkwoord.'
      },
      {
        area: 'explore',
        prompt: 'Noor, Liam en Aya kiezen elk een ander geluid: trom, bel of fluit. Noor kiest niet de trom. Aya kiest de bel. Liam kiest de trom. Welk geluid kiest Noor?',
        options: ['de fluit', 'de bel', 'de trom'],
        correct: 'de fluit',
        explanation: 'Liam heeft de trom en Aya heeft de bel. Die twee geluiden zijn al gekozen. Voor Noor blijft de fluit over.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Een doos bevat 2 tientallen kaartjes. Er worden 3 kaartjes uitgenomen. Hoeveel kaartjes blijven er over?',
        options: ['17', '18', '23'],
        correct: '17',
        explanation: '2 tientallen zijn 20. Reken daarna 20 − 3 = 17. Er blijven 17 kaartjes over.'
      },
      {
        area: 'language',
        prompt: 'De kaka-kikker ziet meer dan één boom. Welke woordgroep is juist?',
        options: ['de bomen', 'het bomen', 'de booms'],
        correct: 'de bomen',
        explanation: 'Meer dan één boom zijn bomen. Bij het meervoud hoort het lidwoord de: de bomen.'
      },
      {
        area: 'explore',
        prompt: 'Welke plek is het best voor een plant die veel licht nodig heeft?',
        options: ['op de vensterbank', 'in een donkere kast', 'onder een gesloten doos'],
        correct: 'op de vensterbank',
        explanation: 'Op de vensterbank krijgt de plant daglicht. In een donkere kast of onder een doos krijgt de plant bijna geen licht.'
      }
    ]
  }
};
