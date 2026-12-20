export const ACTIVE_DATE = '2026-12-20';
export const DAILY_CONTENT = {
  '2026-12-20': {
    title: 'Zondagse wintercode',
    questions: [
      {
        area: 'math',
        prompt: 'In een mand liggen 16 mandarijntjes. Er worden er 7 opgegeten. Hoeveel blijven er over?',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Ga via 10: splits 7 in 6 en 1. Eerst 16 − 6 = 10, daarna 10 − 1 = 9. Er blijven 9 mandarijntjes over.',
        sock: { operator: '-', start: 16, splitTotal: 7, first: 6, second: 1, result: 9, step: '16 − 6 = 10, daarna 10 − 1 = 9.' },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “Het is ___ om de winterkaart te schrijven.”',
        options: ['tijd', 'teid', 'tijt'],
        correct: 'tijd',
        explanation: 'Je schrijft tijd met ij. Tijd vertelt wanneer of hoelang iets gebeurt.'
      },
      {
        area: 'explore',
        prompt: 'Een ijsblokje ligt een tijdje in een warme kamer. Wat gebeurt er?',
        options: ['Het smelt en wordt water.', 'Het wordt groter en harder.', 'Het verandert in hout.'],
        correct: 'Het smelt en wordt water.',
        explanation: 'Door de warmte smelt het ijs. Vast ijs verandert dan in vloeibaar water.'
      },
      {
        area: 'math',
        prompt: 'Er worden 18 koekjes eerlijk over 2 borden verdeeld. Hoeveel koekjes liggen op elk bord?',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Verdeel 18 koekjes in 2 even grote groepjes. Elk bord krijgt 9 koekjes. De passende deelsom is 18 : 2 = 9.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Noors winterkaartje',
        passage: 'Noor schrijft een kaartje aan Liam. Op het kaartje staat: “Kom zondag om elf uur naar de bib. We luisteren eerst naar een verhaal en maken daarna een winterkaart. Neem je blauwe potlood mee. Papa haalt ons om twaalf uur op.” Noor stopt het kaartje in Liams brievenbus.',
        prompt: 'Wie is de zender, waar moet Liam zijn en wat moet hij meenemen?',
        options: ['Noor; in de bib; zijn blauwe potlood.', 'Liam; in de klas; een rode stift.', 'Papa; bij de brievenbus; een leesboek.'],
        correct: 'Noor; in de bib; zijn blauwe potlood.',
        explanation: 'Zoek drie stukjes terug: Noor schrijft het kaartje, Liam moet naar de bib en hij moet zijn blauwe potlood meenemen.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Welk voorwerp wordt door een gewone magneet aangetrokken?',
        options: ['een ijzeren paperclip', 'een houten lepel', 'een plastic dop'],
        correct: 'een ijzeren paperclip',
        explanation: 'Een magneet trekt ijzer aan. De paperclip is van ijzer; hout en plastic worden niet aangetrokken.'
      },
      {
        area: 'math',
        prompt: 'Kevin De Bruyne legt 8 pionnen klaar. Hoeveel pionnen moet hij erbij leggen om er 13 te hebben?',
        options: ['5', '4', '6'],
        correct: '5',
        explanation: 'Zoek het ontbrekende getal: 8 + 5 = 13. Hij moet er 5 pionnen bij leggen.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is een eigenschap in de zin “De warme soep ruikt lekker”?',
        options: ['warme', 'soep', 'ruikt'],
        correct: 'warme',
        explanation: 'Warme vertelt hoe de soep is en is dus een eigenschap. Soep is een zelfstandig naamwoord en ruikt is een werkwoord.'
      },
      {
        area: 'explore',
        prompt: 'Pikachu, Squirtle en Miraidon kiezen elk een andere doos: rood, blauw of groen. Squirtle kiest blauw. Miraidon kiest rood. Pikachu kiest niet rood. Welke kleur kiest Pikachu?',
        options: ['groen', 'rood', 'blauw'],
        correct: 'groen',
        explanation: 'Blauw is al van Squirtle en rood is al van Miraidon. Voor Pikachu blijft alleen groen over.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Een getal heeft 1 tiental en 7 eenheden. Je telt er 2 bij. Welk getal krijg je?',
        options: ['19', '18', '20'],
        correct: '19',
        explanation: '1 tiental en 7 eenheden is 17. Daarna reken je 17 + 2 = 19.'
      },
      {
        area: 'language',
        prompt: 'Welke twee woorden zijn zelfstandige naamwoorden in de zin “De pipi-pinguïn draagt een warme sok”?',
        options: ['pinguïn en sok', 'draagt en warme', 'pipi en draagt'],
        correct: 'pinguïn en sok',
        explanation: 'Een pinguïn is een dier en een sok is een ding. Daarom zijn pinguïn en sok zelfstandige naamwoorden.'
      },
      {
        area: 'explore',
        prompt: 'Twee rechte lijnen kruisen elkaar één keer, maar niet in een rechte hoek. Hoe heten ze?',
        options: ['snijdende lijnen', 'evenwijdige lijnen', 'gebogen lijnen'],
        correct: 'snijdende lijnen',
        explanation: 'Snijdende lijnen ontmoeten elkaar in één punt. Omdat de hoek niet recht is, zijn ze niet loodrecht snijdend.'
      }
    ]
  }
};
