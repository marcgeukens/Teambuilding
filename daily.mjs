export const ACTIVE_DATE = '2026-12-12';
export const DAILY_CONTENT = {
  '2026-12-12': {
    title: 'De sneeuwspeurderscode',
    questions: [
      {
        area: 'math',
        prompt: 'Liam vindt 9 witte sporen in de sneeuw en daarna nog 6 blauwe sporen. Hoeveel sporen vindt hij samen?',
        options: ['15', '14', '16'],
        correct: '15',
        explanation: 'Ga via 10: splits 6 in 1 en 5. Eerst 9 + 1 = 10, daarna 10 + 5 = 15. Liam vindt 15 sporen.',
        sock: {
          operator: '+',
          start: 9,
          splitTotal: 6,
          first: 1,
          second: 5,
          result: 15,
          step: '9 + 1 = 10, daarna 10 + 5 = 15.'
        },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord is het werkwoord in de zin “De sneeuwman draagt een rode muts”?',
        options: ['draagt', 'sneeuwman', 'rode'],
        correct: 'draagt',
        explanation: 'Draagt vertelt wat de sneeuwman doet en is dus het werkwoord. Sneeuwman is een zelfstandig naamwoord en rode is een eigenschap.'
      },
      {
        area: 'explore',
        prompt: 'Een bekertje water staat lang genoeg in de diepvries. Wat gebeurt er met het water?',
        options: ['het bevriest en wordt ijs', 'het wordt warme damp', 'het verandert in zand'],
        correct: 'het bevriest en wordt ijs',
        explanation: 'In de diepvries is het erg koud. Water bevriest daar en wordt vast ijs.'
      },
      {
        area: 'math',
        prompt: 'Pikachu legt 3 paren energiestenen klaar. In elk paar liggen 2 stenen. Hoeveel stenen zijn dat? Kies de passende maalsom: 3 × 2 = ?',
        options: ['6', '5', '8'],
        correct: '6',
        explanation: 'Drie groepjes of paren van 2 stenen geven 2 + 2 + 2 = 6. De passende maalsom is 3 × 2 = 6.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'De zaterdagse speurtocht',
        passage: 'Zaterdag om tien uur ontmoeten Liam en Noor elkaar bij de poort van het park. Ze zoeken drie witte wegwijzers. Noor neemt een kompas mee en Liam draagt de thermosfles. Om halfelf keren ze samen terug naar de houten bank.',
        prompt: 'Waar begint de speurtocht, en wat neemt Noor mee om de weg te zoeken?',
        options: ['Bij de poort van het park; een kompas.', 'Bij de houten bank; een thermosfles.', 'In de klas; drie wegwijzers.'],
        correct: 'Bij de poort van het park; een kompas.',
        explanation: 'Je hebt twee stukjes nodig: Liam en Noor spreken af bij de poort van het park. Noor neemt een kompas mee om de weg te zoeken.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Welke klok toont halfelf, het moment waarop Liam en Noor terugkeren?',
        options: ['10:30', '10:00', '11:30'],
        correct: '10:30',
        explanation: 'Halfelf is een halfuur vóór elf uur. Dat is 10.30 uur.',
        clockOptions: {
          '10:30': { hour: 10, minute: 30, label: 'halfelf' },
          '10:00': { hour: 10, minute: 0, label: 'tien uur' },
          '11:30': { hour: 11, minute: 30, label: 'half twaalf' }
        }
      },
      {
        area: 'math',
        prompt: 'Kylian Mbappé zet 15 oefenballen klaar. Hij ruimt er 4 op. Hoeveel ballen blijven liggen?',
        options: ['11', '10', '12'],
        correct: '11',
        explanation: 'Reken 15 − 4 = 11. Er blijven 11 oefenballen liggen.'
      },
      {
        area: 'language',
        prompt: 'Welk vraagwoord past? “___ draagt de thermosfles tijdens de speurtocht?”',
        options: ['Wie', 'Waar', 'Wanneer'],
        correct: 'Wie',
        explanation: 'Je vraagt naar een persoon. Daarom gebruik je het vraagwoord wie.'
      },
      {
        area: 'explore',
        prompt: 'Liam, Noor en Aya maken elk een sneeuwbal: klein, middelgroot of groot. Noor maakt de kleine. Aya maakt niet de middelgrote. Welke sneeuwbal maakt Liam?',
        options: ['de middelgrote sneeuwbal', 'de grote sneeuwbal', 'de kleine sneeuwbal'],
        correct: 'de middelgrote sneeuwbal',
        explanation: 'Noor heeft klein. Aya kan dan niet klein en volgens de vraag ook niet middelgroot, dus Aya heeft groot. Voor Liam blijft middelgroot over.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Er staan 20 voetafdrukken op het pad. De zon laat er 3 verdwijnen. Hoeveel voetafdrukken blijven zichtbaar?',
        options: ['17', '16', '18'],
        correct: '17',
        explanation: 'Reken 20 − 3 = 17. Er blijven 17 voetafdrukken zichtbaar.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “De kakakabouter ziet een pony in de ___.”',
        options: ['wei', 'wij', 'wey'],
        correct: 'wei',
        explanation: 'Een grasveld waar dieren lopen heet een wei. Je schrijft wei met ei.'
      },
      {
        area: 'explore',
        prompt: 'Welke kleren beschermen het best tijdens een koude regenbui?',
        options: ['een waterdichte jas en laarzen', 'een zwembroek en sandalen', 'een dun T-shirt en pantoffels'],
        correct: 'een waterdichte jas en laarzen',
        explanation: 'Een waterdichte jas en laarzen houden regen tegen en helpen je warm en droog te blijven.'
      }
    ]
  }
};
