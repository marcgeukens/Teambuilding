export const ACTIVE_DATE = '2026-12-21';
export const DAILY_CONTENT = {
  '2026-12-21': {
    title: 'Vakantie-startspeurtocht',
    questions: [
      {
        area: 'math',
        prompt: 'In de vakantiepot liggen 7 rode en 6 gouden sterren. Hoeveel sterren zijn dat samen?',
        options: ['13', '12', '14'],
        correct: '13',
        explanation: 'Ga via 10: splits 6 in 3 en 3. Eerst 7 + 3 = 10, daarna 10 + 3 = 13. Samen zijn er 13 sterren.',
        sock: { operator: '+', start: 7, splitTotal: 6, first: 3, second: 3, result: 13, step: '7 + 3 = 10, daarna 10 + 3 = 13.' },
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Een uitstap naar de bib',
        listenGroup: 'vakantiestart-21-december',
        listenText: 'Het is maandag 21 december. Liam en Noor gaan om halfelf naar de bib. Ze nemen elk een leesboek mee. Eerst kiezen ze een winterverhaal. Daarna drinken ze thuis warme chocolademelk. Papa haalt hen om twaalf uur aan de ingang op. Liam wil op tijd klaarstaan.',
        prompt: 'Waar gaan Liam en Noor naartoe en wat nemen ze mee?',
        options: ['Naar de bib; elk een leesboek.', 'Naar school; elk een brooddoos.', 'Naar het park; elk een bal.'],
        correct: 'Naar de bib; elk een leesboek.',
        explanation: 'Luister naar beide stukjes informatie: ze gaan naar de bib en nemen elk een leesboek mee.',
        challenge: true
      },
      {
        area: 'explore',
        storyTitle: 'Een uitstap naar de bib',
        listenGroup: 'vakantiestart-21-december',
        prompt: 'Om hoe laat gaan Liam en Noor naar de bib?',
        options: ['10:30', '11:30', '10:00'],
        clockOptions: {
          '10:30': { hour: 10, minute: 30, label: 'halfelf' },
          '11:30': { hour: 11, minute: 30, label: 'halftwaalf' },
          '10:00': { hour: 10, minute: 0, label: 'tien uur' }
        },
        correct: '10:30',
        explanation: 'Halfelf is een halfuur vóór elf uur. De lange wijzer staat op 6 en de korte wijzer tussen 10 en 11.'
      },
      {
        area: 'math',
        prompt: 'Pikachu maakt 6 sprongen van telkens 2 vakjes. Op welk vakje komt hij vanaf 0?',
        options: ['12', '10', '14'],
        correct: '12',
        explanation: 'Maak 6 sprongen van 2: 2, 4, 6, 8, 10, 12. Dat zijn 6 groepjes van 2. De passende maalsom is 6 × 2 = 12.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Een uitstap naar de bib',
        listenGroup: 'vakantiestart-21-december',
        type: 'text',
        prompt: 'Welke dag en datum hoor je? Typ beide.',
        accepted: ['maandag 21 december', 'maandag 21 december 2026', 'maandag, 21 december', 'maandag 21/12'],
        correct: 'maandag 21 december',
        explanation: 'Het bericht begint met maandag 21 december. Noem zowel de dag als de datum; ontbrak één van beide, dan was je antwoord nog niet volledig.'
      },
      {
        area: 'explore',
        prompt: 'Liam kijkt naar het noorden. Hij draait twee keer een kwartslag naar rechts. Naar welke richting kijkt hij nu?',
        options: ['het zuiden', 'het oosten', 'het westen'],
        correct: 'het zuiden',
        explanation: 'Eén kwartslag naar rechts brengt hem van noord naar oost. Nog een kwartslag naar rechts brengt hem van oost naar zuid.'
      },
      {
        area: 'math',
        prompt: 'Lionel Messi legt al 6 oefenballen klaar. Hoeveel ballen moet hij erbij leggen om er 14 te hebben?',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Zoek het ontbrekende getal: 6 + 8 = 14. Hij moet er 8 ballen bij leggen.'
      },
      {
        area: 'language',
        prompt: 'Welke woordgroep heeft het juiste lidwoord en staat in het meervoud?',
        options: ['de bomen', 'het bomen', 'de boom'],
        correct: 'de bomen',
        explanation: 'Meer dan één boom zijn bomen. Bij een meervoud hoort het lidwoord de: de bomen.'
      },
      {
        area: 'explore',
        prompt: 'Bekijk het patroon: 2, 4, 8, 10, 14, ?. Welk getal komt daarna?',
        options: ['16', '18', '15'],
        correct: '16',
        explanation: 'De sprongen wisselen af: +2, dan +4. Na 14 komt opnieuw +2, dus 14 + 2 = 16.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'In een doos zitten 2 tientallen kaartjes. Liam haalt er 3 kaartjes uit. Hoeveel kaartjes blijven er?',
        options: ['17', '18', '16'],
        correct: '17',
        explanation: '2 tientallen zijn 20 kaartjes. Reken daarna 20 − 3 = 17. Er blijven 17 kaartjes over.'
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “De kaka-kabouter wacht op het ___.”',
        options: ['plein', 'plijn', 'pleyn'],
        correct: 'plein',
        explanation: 'Je schrijft plein met ei. Een plein is een open plaats tussen gebouwen.'
      },
      {
        area: 'explore',
        prompt: 'Welke combinatie heeft een plant nodig om gezond te groeien?',
        options: ['water en licht', 'alleen speelgoed', 'een magneet en een steen'],
        correct: 'water en licht',
        explanation: 'Een plant heeft onder meer water en licht nodig om te groeien. Speelgoed, een magneet of een steen voeden de plant niet.'
      }
    ]
  }
};
