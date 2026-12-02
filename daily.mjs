export const ACTIVE_DATE = '2026-12-02';
export const DAILY_CONTENT = {
  '2026-12-02': {
    title: 'De Sinterklaaswerkplaats',
    questions: [
      {
        area: 'math',
        prompt: 'In de werkplaats staan 8 witte kopjes. Juf Barbara zet er 7 bij. Hoeveel kopjes staan er nu?',
        options: ['15', '14', '16'],
        correct: '15',
        explanation: 'Ga via 10: splits 7 in 2 en 5. Eerst 8 + 2 = 10, daarna 10 + 5 = 15.',
        sock: {operator: '+', start: 8, splitTotal: 7, first: 2, second: 5, result: 15, step: '8 + 2 = 10, daarna 10 + 5 = 15.'},
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Een bericht voor de werkplaats',
        passage: 'Op donderdag 3 december verandert Studio Cosmo in een Sinterklaaswerkplaats. De kinderen gaan er spelen en knutselen. Juf Ann en juf Barbara zoeken witte borden, bordjes of kopjes om met porseleinstiften te versieren. Wie thuis iets op overschot heeft, mag het donderdagochtend mee naar school brengen.',
        prompt: 'Wat mag Liam meenemen en wanneer moet hij het naar school brengen?',
        options: ['Een wit bord of kopje, op donderdagochtend.', 'Een gekleurde kom, op vrijdagavond.', 'Een boek of potlood, op woensdagmiddag.'],
        correct: 'Een wit bord of kopje, op donderdagochtend.',
        explanation: 'Je combineert twee stukjes uit de tekst: het gevraagde voorwerp is wit en het mag donderdagochtend mee naar school.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'De rand van een rond bord loopt overal gebogen en heeft geen hoekpunten. Welke lijn zie je aan de rand?',
        options: ['een gebogen lijn', 'een gebroken lijn', 'een rechte lijn'],
        correct: 'een gebogen lijn',
        explanation: 'De ronde rand verandert voortdurend van richting. Daarom is het een gebogen lijn.'
      },
      {
        area: 'math',
        prompt: 'Pikachu legt 7 groepjes van telkens 2 sterrenstickers klaar. Hoeveel stickers zijn dat samen?',
        options: ['14', '12', '16'],
        correct: '14',
        explanation: 'Er zijn 7 gelijke groepjes met telkens 2 stickers: 2 + 2 + 2 + 2 + 2 + 2 + 2 = 14. De passende maalsom is 7 × 2 = 14. Het product is 14.',
        tableOfTwo: true
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “Het witte bord staat aan het ___ van de rij.”',
        options: ['eind', 'ijnd', 'eint'],
        correct: 'eind',
        explanation: 'Je schrijft eind met ei en met een d op het einde.'
      },
      {
        area: 'explore',
        prompt: 'Liam vertrekt om 8.10 uur met een kopje naar school. De wandeling duurt 10 minuten. Wanneer komt hij aan?',
        options: ['8.20 uur', '8.15 uur', '8.30 uur'],
        correct: '8.20 uur',
        explanation: 'Tel 10 minuten bij 8.10 uur: dan is het 8.20 uur.'
      },
      {
        area: 'math',
        prompt: 'Kevin De Bruyne heeft 12 oefenkegels. Hij zet er nog 5 bij. Hoeveel kegels staan er dan?',
        options: ['17', '16', '18'],
        correct: '17',
        explanation: 'Tel de 5 nieuwe kegels bij de 12: 12 + 5 = 17.'
      },
      {
        area: 'language',
        prompt: 'Welk rijtje heeft het juiste lidwoord én meervoud?',
        options: ['het bord – de borden', 'de bord – de bordjes', 'het bord – de bords'],
        correct: 'het bord – de borden',
        explanation: 'Je zegt het bord. Als het er meer dan één zijn, zeg je de borden.'
      },
      {
        area: 'explore',
        prompt: 'Een kopje is lichter dan een bord. Het bord is lichter dan een kom. Welk voorwerp is het zwaarst?',
        options: ['de kom', 'het bord', 'het kopje'],
        correct: 'de kom',
        explanation: 'Het bord is zwaarder dan het kopje, maar de kom is nog zwaarder dan het bord. Dus de kom is het zwaarst.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Er staan 3 volle stapels van 10 bordjes. Hoeveel bordjes zijn dat samen?',
        options: ['30', '13', '20'],
        correct: '30',
        explanation: 'Drie tientallen zijn 10 + 10 + 10 = 30. Het getal 30 heeft 3 tientallen en 0 eenheden.'
      },
      {
        area: 'language',
        prompt: 'Welk vraagwoord past? “___ staat het kopje met de grappige pipi-tekening?”',
        options: ['Waar', 'Wie', 'Waarom'],
        correct: 'Waar',
        explanation: 'Je vraagt naar een plaats. Daarom begint de vraag met waar.'
      },
      {
        area: 'explore',
        prompt: 'Welk voorwerp kun je het veiligst aan de juf geven voor de knutselwerkplaats?',
        options: ['een heel kopje zonder barsten', 'een gebarsten bord met een scherpe rand', 'een losse scherpe scherf'],
        correct: 'een heel kopje zonder barsten',
        explanation: 'Een heel kopje zonder barsten of scherpe randen is de veilige keuze.'
      }
    ]
  }
};
