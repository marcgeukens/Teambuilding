export const ACTIVE_DATE = '2026-12-19';
export const DAILY_CONTENT = {
  '2026-12-19': {
    title: 'Vakantie-vonkentocht',
    questions: [
      {
        area: 'math',
        prompt: 'Liam hangt 9 zilveren en 6 blauwe wintersterren op. Hoeveel sterren zijn dat samen?',
        options: ['15', '14', '16'],
        correct: '15',
        explanation: 'Ga via 10: splits 6 in 1 en 5. Eerst 9 + 1 = 10, daarna 10 + 5 = 15. Samen zijn er 15 sterren.',
        sock: { operator: '+', start: 9, splitTotal: 6, first: 1, second: 5, result: 15, step: '9 + 1 = 10, daarna 10 + 5 = 15.' },
        challenge: true
      },
      {
        area: 'language',
        prompt: 'Welke woordgroep is juist voor meer dan één sjaal?',
        options: ['de sjaals', 'het sjaals', 'de sjaal'],
        correct: 'de sjaals',
        explanation: 'Meer dan één sjaal zijn sjaals. Bij een meervoud hoort het lidwoord de: de sjaals.'
      },
      {
        area: 'explore',
        prompt: 'Een schaakspel begint om twee uur en stopt om halfdrie. Hoe lang duurt het spel?',
        options: ['een halfuur', 'één uur', 'anderhalf uur'],
        correct: 'een halfuur',
        explanation: 'Van 14.00 uur tot 14.30 uur zijn 30 minuten. Dat is een halfuur.'
      },
      {
        area: 'math',
        prompt: 'Pikachu legt 16 energiefiches in paren van 2. Hoeveel paren zijn er? Kies het ontbrekende getal: ? × 2 = 16.',
        options: ['8', '7', '9'],
        correct: '8',
        explanation: 'Maak groepjes van 2 fiches: 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 = 16. Dat zijn 8 paren. De passende maalsom is 8 × 2 = 16.',
        tableOfTwo: true
      },
      {
        area: 'language',
        storyTitle: 'Een rustige winterzaterdag',
        passage: 'Het is zaterdag 19 december. Liam leest na het ontbijt eerst een strip. Na zijn fruit vouwt hij om tien uur een papieren winterster. Om halfelf speelt hij een schaakspel. In de namiddag bezoekt hij opa en neemt hij zijn blauwe sjaal mee.',
        prompt: 'Wat doet Liam na zijn fruit, wanneer speelt hij schaak en wat neemt hij mee naar opa?',
        options: ['Hij vouwt een winterster; om halfelf; zijn blauwe sjaal.', 'Hij leest een strip; om tien uur; zijn schaakbord.', 'Hij vouwt een winterster; om elf uur; een rode muts.'],
        correct: 'Hij vouwt een winterster; om halfelf; zijn blauwe sjaal.',
        explanation: 'Zoek drie stukjes terug: na zijn fruit vouwt Liam een winterster, om halfelf speelt hij schaak en naar opa neemt hij zijn blauwe sjaal mee.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Welke volledige beschrijving van een hoek is juist?',
        options: ['Een hoek heeft één hoekpunt en twee benen.', 'Een hoek heeft twee hoekpunten en één been.', 'Een hoek heeft alleen een gebogen lijn.'],
        correct: 'Een hoek heeft één hoekpunt en twee benen.',
        explanation: 'De twee benen vertrekken vanuit hetzelfde punt. Dat punt heet het hoekpunt.'
      },
      {
        area: 'math',
        prompt: 'Lionel Messi heeft 17 oefenkaartjes en geeft er 6 weg. Hoeveel kaartjes houdt hij over?',
        options: ['11', '10', '12'],
        correct: '11',
        explanation: 'Reken 17 − 6 = 11. Hij houdt 11 oefenkaartjes over.'
      },
      {
        area: 'language',
        prompt: 'Welk woord is een werkwoord in de zin “De kleine hond springt vrolijk”?',
        options: ['springt', 'hond', 'kleine'],
        correct: 'springt',
        explanation: 'Springt zegt wat de hond doet en is dus een werkwoord. Hond is een zelfstandig naamwoord en kleine is een eigenschap.'
      },
      {
        area: 'explore',
        prompt: 'Bekijk het patroon: 1, 4, 5, 8, 9, ?. Welk getal komt daarna?',
        options: ['12', '10', '13'],
        correct: '12',
        explanation: 'De sprongen wisselen af: +3, dan +1. Na 9 komt opnieuw +3: 9 + 3 = 12.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Welke beschrijving hoort bij het getal 20?',
        options: ['2 tientallen en 0 eenheden', '1 tiental en 2 eenheden', '0 tientallen en 2 eenheden'],
        correct: '2 tientallen en 0 eenheden',
        explanation: '20 bestaat uit 2 groepjes van tien en geen losse eenheden: 2 tientallen en 0 eenheden.'
      },
      {
        area: 'language',
        prompt: 'Welk woord maakt de zin juist? “De kaka-kabouter glijdt over het ___.”',
        options: ['ijs', 'eis', 'ijz'],
        correct: 'ijs',
        explanation: 'Bevroren water heet ijs. Je schrijft ijs met ij. Een eis is iets wat iemand streng vraagt.'
      },
      {
        area: 'explore',
        prompt: 'Je tekent twee punten en verbindt ze met één recht stuk. De twee eindpunten zijn zichtbaar. Wat heb je getekend?',
        options: ['een lijnstuk', 'een rechte zonder einde', 'een gebogen lijn'],
        correct: 'een lijnstuk',
        explanation: 'Een lijnstuk is een recht stuk tussen twee eindpunten. Een rechte loopt aan beide kanten verder.'
      }
    ]
  }
};
