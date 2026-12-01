export const ACTIVE_DATE = '2026-12-01';
export const DAILY_CONTENT = {
  '2026-12-01': {
    title: 'De veilige schoolcode',
    questions: [
      {
        area: 'math',
        prompt: 'Er staan 15 kinderen klaar. 7 kinderen stappen naar de verzamelplaats. Hoeveel kinderen blijven nog even staan?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Ga via 10: splits 7 in 5 en 2. Eerst 15 − 5 = 10, daarna 10 − 2 = 8.',
        sock: {operator: '-', start: 15, splitTotal: 7, first: 5, second: 2, result: 8, step: '15 − 5 = 10, daarna 10 − 2 = 8.'},
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Rustig naar buiten',
        passage: 'Op school klinkt het oefenalarm. Juf Barbara vraagt iedereen om rustig te blijven. De kinderen vormen twee nette rijen. Daarna wandelen ze samen naar de verzamelplaats op de speelplaats.',
        prompt: 'Wat doen de kinderen nadat ze rustig zijn gebleven, en waar gaan ze daarna naartoe?',
        options: ['Ze vormen rijen en gaan naar de verzamelplaats.', 'Ze gaan rennen en verstoppen zich in de klas.', 'Ze vormen een kring en gaan naar de eetzaal.'],
        correct: 'Ze vormen rijen en gaan naar de verzamelplaats.',
        explanation: 'Je combineert twee zinnen uit de tekst: eerst vormen de kinderen rijen en daarna gaan ze naar de verzamelplaats.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Tussen punt A en punt B staat één rechte streep die bij beide punten stopt. Wat is dat?',
        options: ['een lijnstuk', 'een gebogen lijn', 'een rechte die eindeloos doorgaat'],
        correct: 'een lijnstuk',
        explanation: 'Een lijnstuk is een recht stukje lijn met een beginpunt en een eindpunt.'
      },
      {
        area: 'math',
        prompt: 'Pikachu verdeelt 18 energiekaartjes in groepjes van 2. Hoeveel groepjes maakt hij?',
        options: ['9', '8', '10'],
        correct: '9',
        explanation: 'Je maakt 9 eerlijke groepjes van telkens 2 kaartjes. De passende deelsom is 18 : 2 = 9. Het quotiënt is 9.',
        tableOfTwo: true
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist in de zin? “Iedereen staat op ___ klaar voor de oefening.”',
        options: ['tijd', 'teid', 'tijt'],
        correct: 'tijd',
        explanation: 'Je schrijft tijd met ij en met een d op het einde.'
      },
      {
        area: 'explore',
        prompt: 'De oefening begint om 14.00 uur en duurt een kwartier. Wanneer is ze klaar?',
        options: ['14.15 uur', '14.30 uur', '15.00 uur'],
        correct: '14.15 uur',
        explanation: 'Een kwartier is 15 minuten. 14.00 uur plus 15 minuten is 14.15 uur.'
      },
      {
        area: 'math',
        prompt: 'Lionel Messi legt 11 oefenkegels neer. Hoeveel kegels moet hij erbij zetten om er 18 te hebben?',
        options: ['7', '6', '8'],
        correct: '7',
        explanation: 'Zoek het ontbrekende getal: 11 + ? = 18. Van 11 naar 18 zijn 7 stappen.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is een zelfstandig naamwoord?',
        options: ['alarm', 'rustig', 'wandelen'],
        correct: 'alarm',
        explanation: 'Een alarm is een ding en dus een zelfstandig naamwoord. Rustig zegt hoe iets gebeurt en wandelen is een werkwoord.'
      },
      {
        area: 'explore',
        prompt: 'Aya, Noor en Liam staan in een rij. Aya staat niet vooraan. Liam staat achter Noor. Wie moet vooraan staan?',
        options: ['Noor', 'Aya', 'Liam'],
        correct: 'Noor',
        explanation: 'Aya staat niet vooraan. Liam kan ook niet vooraan staan, want hij staat achter Noor. Daarom moet Noor vooraan staan.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Er liggen 16 fluohesjes in een doos. Wat is de helft van 16?',
        options: ['8', '6', '10'],
        correct: '8',
        explanation: 'Verdeel 16 eerlijk in twee gelijke delen: 8 en 8. De helft van 16 is 8.'
      },
      {
        area: 'language',
        prompt: 'Welk vraagwoord past? “___ liet een piepklein scheetje in de rij?”',
        options: ['Wie', 'Waar', 'Wanneer'],
        correct: 'Wie',
        explanation: 'Je vraagt naar een persoon. Daarom begint de vraag met wie.'
      },
      {
        area: 'explore',
        prompt: 'Het alarmsignaal maakt geluid. Met welk zintuig merk je dat geluid op?',
        options: ['met je gehoor', 'met je smaak', 'met je reuk'],
        correct: 'met je gehoor',
        explanation: 'Geluid neem je waar met je oren. Dat zintuig heet je gehoor.'
      }
    ]
  }
};
