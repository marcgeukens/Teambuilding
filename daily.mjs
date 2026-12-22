export const ACTIVE_DATE = '2026-12-22';
export const DAILY_CONTENT = {
  '2026-12-22': {
    title: 'Kerstvakantie-denktocht',
    questions: [
      {
        area: 'math',
        prompt: 'In een kerstdoos liggen 15 belletjes. Liam hangt er 8 op. Hoeveel belletjes blijven in de doos?',
        options: ['7', '6', '8'],
        correct: '7',
        explanation: 'Ga via 10: splits 8 in 5 en 3. Eerst 15 − 5 = 10, daarna 10 − 3 = 7. Er blijven 7 belletjes over.',
        sock: { operator: '-', start: 15, splitTotal: 8, first: 5, second: 3, result: 7, step: '15 − 5 = 10, daarna 10 − 3 = 7.' },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “De Pokémonkaartjes liggen netjes in een ___.”',
        options: ['rij', 'rei', 'reij'],
        correct: 'rij',
        explanation: 'Je schrijft rij met ij. Een rij is een reeks dingen die achter elkaar liggen of staan.'
      },
      {
        area: 'explore',
        prompt: 'Op een schoteltje liggen enkele druppels water. Welk voorwerp neemt het water het best op?',
        options: ['een droge spons', 'een plastic lepel', 'een metalen sleutel'],
        correct: 'een droge spons',
        explanation: 'Een droge spons heeft kleine gaatjes waarin water wordt opgenomen. Plastic en metaal nemen het water niet op.'
      },
      {
        area: 'math',
        prompt: 'Zeven paren wanten bevatten telkens 2 wanten. Welk getal hoort op de lege plaats: ? : 2 = 7?',
        options: ['14', '12', '16'],
        correct: '14',
        explanation: 'Er zijn 7 groepjes van 2 wanten, dus 7 × 2 = 14. Omgekeerd zoek je met delen het aantal paren: 14 : 2 = 7.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'De winterkaart',
        passage: 'Noor schrijft een kaart aan opa. Ze nodigt hem woensdag om drie uur uit voor warme chocolademelk. Ze vraagt hem zijn rode sjaal mee te brengen, omdat ze daarna buiten wandelen. Liam legt de kaart in een groene envelop.',
        prompt: 'Wie is de ontvanger, wanneer wordt hij verwacht en wat moet hij meebrengen?',
        options: ['Opa; woensdag om drie uur; zijn rode sjaal.', 'Noor; dinsdag om twee uur; een groene muts.', 'Liam; woensdag om vier uur; een leesboek.'],
        correct: 'Opa; woensdag om drie uur; zijn rode sjaal.',
        explanation: 'Zoek de drie gevraagde stukjes terug: opa ontvangt de kaart, hij wordt woensdag om drie uur verwacht en hij moet zijn rode sjaal meebrengen. Ontbrak één stukje, dan was het antwoord nog niet volledig.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Twee rechte wegen kruisen elkaar als een plusteken en maken vier rechte hoeken. Hoe liggen de lijnen?',
        options: ['loodrecht op elkaar', 'evenwijdig naast elkaar', 'als twee gebogen lijnen'],
        correct: 'loodrecht op elkaar',
        explanation: 'Loodrechte lijnen snijden elkaar in een rechte hoek. Bij een plusteken ontstaan vier rechte hoeken.'
      },
      {
        area: 'math',
        prompt: 'Cristiano Ronaldo zet 9 pionnen klaar en voegt er 4 toe. Hoeveel pionnen staan er nu?',
        options: ['13', '12', '14'],
        correct: '13',
        explanation: 'Reken via 10: 9 + 1 = 10 en er blijven nog 3 over. Daarna 10 + 3 = 13. Er staan 13 pionnen.'
      },
      {
        area: 'language',
        prompt: 'Welke rij bevat alleen zelfstandige naamwoorden?',
        options: ['muts, sneeuw, kind', 'loopt, speelt, lacht', 'warm, zacht, rood'],
        correct: 'muts, sneeuw, kind',
        explanation: 'Muts, sneeuw en kind zijn namen van dingen of personen. Loopt, speelt en lacht zijn werkwoorden; warm, zacht en rood zijn eigenschappen.'
      },
      {
        area: 'explore',
        prompt: 'Op een plank staan een boek, een bal en een puzzel. De puzzel staat rechts. De bal staat niet links. Wat staat in het midden?',
        options: ['de bal', 'het boek', 'de puzzel'],
        correct: 'de bal',
        explanation: 'De puzzel staat al rechts. De bal staat niet links, dus hij moet in het midden staan. Dan blijft links over voor het boek.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Miraidon heeft 20 energiefiches en gebruikt er 10. Hoeveel energiefiches blijven over?',
        options: ['10', '9', '11'],
        correct: '10',
        explanation: '20 is 2 tientallen. Als je 1 tiental wegneemt, blijft 1 tiental over: 20 − 10 = 10.'
      },
      {
        area: 'language',
        prompt: 'Welk vraagwoord past? “___ verstopt de kaka-kabouter zijn laarzen?” Antwoord: “In de gang.”',
        options: ['Waar', 'Wanneer', 'Wie'],
        correct: 'Waar',
        explanation: 'Het antwoord noemt een plaats: in de gang. Bij een plaats hoort het vraagwoord waar.'
      },
      {
        area: 'explore',
        prompt: 'Je schijnt met een zaklamp op drie materialen. Welk materiaal maakt de donkerste schaduw?',
        options: ['dik karton', 'doorzichtig plastic', 'helder glas'],
        correct: 'dik karton',
        explanation: 'Dik karton laat bijna geen licht door en maakt daarom een donkere schaduw. Doorzichtig plastic en helder glas laten veel meer licht door.'
      }
    ]
  }
};
