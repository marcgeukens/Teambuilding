export const ACTIVE_DATE = '2026-12-09';
export const DAILY_CONTENT = {
  '2026-12-09': {
    title: 'De Wondere Pluim-code',
    questions: [
      {
        area: 'math',
        prompt: 'De ouderjury heeft 16 verhaalkaartjes. Ze leest er 7. Hoeveel kaartjes moet ze nog lezen?',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Ga via 10: splits 7 in 6 en 1. Eerst 16 − 6 = 10, daarna 10 − 1 = 9. De jury moet nog 9 kaartjes lezen.',
        sock: {
          operator: '-',
          start: 16,
          splitTotal: 7,
          first: 6,
          second: 1,
          result: 9,
          step: '16 − 6 = 10, daarna 10 − 1 = 9.'
        },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “De jury neemt de ___ om elk verhaal aandachtig te lezen.”',
        options: ['tijd', 'tijt', 'teid'],
        correct: 'tijd',
        explanation: 'Je schrijft tijd met ij. De jury neemt de tijd om elk verhaal aandachtig te lezen.'
      },
      {
        area: 'explore',
        prompt: 'Welke volgorde helpt het best om een duidelijk verhaaltje te maken?',
        options: ['Eerst een idee bedenken, dan zinnen schrijven, daarna nalezen.', 'Eerst nalezen, dan een idee bedenken, daarna zinnen schrijven.', 'Eerst de laatste zin schrijven, dan stoppen zonder na te lezen.'],
        correct: 'Eerst een idee bedenken, dan zinnen schrijven, daarna nalezen.',
        explanation: 'Een idee geeft richting. Daarna schrijf je de zinnen en bij het nalezen controleer je of alles duidelijk is.'
      },
      {
        area: 'math',
        prompt: 'De ouderjury verdeelt fantasieveertjes eerlijk over 2 leesmappen. Elke map krijgt 8 veertjes. Hoeveel veertjes waren er eerst? Kies het ontbrekende deeltal in ? : 2 = 8.',
        options: ['16', '10', '8'],
        correct: '16',
        explanation: 'Twee eerlijke groepjes van 8 veertjes geven samen 16. De passende deelsom is 16 : 2 = 8.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'De Wondere Pluim',
        passage: 'Op 27 januari schrijven de leerlingen van de lagere school van K’DO een eigen verhaal voor De Wondere Pluim. Fantasie en schrijfplezier staan voorop; fouten mogen. Een ouderjury leest de verhalen per categorie en kiest er drie uit. Geselecteerde verhalen gaan daarna naar een professionele jury en een kinderjury. Op het einde worden prijzen uitgereikt tijdens een Slotfeest in het Paleis.',
        prompt: 'Wanneer schrijven de leerlingen hun verhaal, en welke twee jury’s lezen geselecteerde verhalen daarna?',
        options: ['Op 27 januari; een professionele jury en een kinderjury.', 'Op 8 maart; alleen de ouderjury.', 'Op 27 december; de sportjury en de muziekjury.'],
        correct: 'Op 27 januari; een professionele jury en een kinderjury.',
        explanation: 'Zoek beide delen terug: de leerlingen schrijven op 27 januari. Na de ouderjury gaan geselecteerde verhalen naar een professionele jury én een kinderjury.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Welke beschrijving past bij een hoek?',
        options: ['Twee lijnstukken met hetzelfde eindpunt.', 'Eén lange gebogen lijn zonder punt.', 'Twee evenwijdige lijnen die elkaar nooit raken.'],
        correct: 'Twee lijnstukken met hetzelfde eindpunt.',
        explanation: 'De twee lijnstukken zijn de benen van de hoek. Hun gemeenschappelijke eindpunt heet het hoekpunt.'
      },
      {
        area: 'math',
        prompt: 'Lionel Messi zet 12 rode oefenpionnen klaar. Hij wil er in totaal 20. Hoeveel gele pionnen moet hij nog bijzetten?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Zoek het ontbrekende getal: 12 + 8 = 20. Hij moet nog 8 gele pionnen bijzetten.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is de eigenschap in de zin “De kleine kakakabouter schrijft een verhaal”?',
        options: ['kleine', 'schrijft', 'verhaal'],
        correct: 'kleine',
        explanation: 'Kleine vertelt hoe de kakakabouter is en is dus een eigenschap. Schrijft is een werkwoord en verhaal is een zelfstandig naamwoord.'
      },
      {
        area: 'explore',
        prompt: 'Pikachu, Squirtle en Miraidon kiezen elk een andere envelop: rood, groen of geel. Squirtle kiest geel. Miraidon kiest niet groen. Welke kleur kiest Pikachu?',
        options: ['groen', 'rood', 'geel'],
        correct: 'groen',
        explanation: 'Squirtle heeft geel. Dan blijven rood en groen over. Miraidon heeft niet groen, dus Miraidon heeft rood en Pikachu heeft groen.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Een verhalenbundel heeft 2 tientallen bladzijden en nog 6 losse bladzijden. Hoeveel bladzijden zijn dat samen?',
        options: ['26', '62', '8'],
        correct: '26',
        explanation: 'Twee tientallen zijn 20. Met 6 eenheden erbij krijg je 20 + 6 = 26 bladzijden.'
      },
      {
        area: 'language',
        prompt: 'Welke keuze heeft het juiste lidwoord en meervoud?',
        options: ['het verhaal – de verhalen', 'de verhaal – de verhaals', 'het verhaal – de verhaalen'],
        correct: 'het verhaal – de verhalen',
        explanation: 'Je zegt het verhaal. Het meervoud is de verhalen.'
      },
      {
        area: 'explore',
        prompt: 'Door welk materiaal kun je de letters van een verhaal het duidelijkst zien?',
        options: ['helder glas', 'dik karton', 'een houten plank'],
        correct: 'helder glas',
        explanation: 'Helder glas is doorzichtig en laat licht door. Dik karton en hout zijn ondoorzichtig.'
      }
    ]
  }
};
