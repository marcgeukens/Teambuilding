export const ACTIVE_DATE = '2026-12-08';
export const DAILY_CONTENT = {
  '2026-12-08': {
    title: 'De KUUB-korfbalcode',
    questions: [
      {
        area: 'math',
        prompt: 'In de sporthal liggen 8 oranje ballen. De trainer legt er 7 blauwe ballen bij. Hoeveel ballen liggen er samen?',
        options: ['15', '14', '16'],
        correct: '15',
        explanation: 'Splits 7 in 2 en 5. Eerst 8 + 2 = 10, daarna 10 + 5 = 15. Er liggen 15 ballen samen.',
        sock: {
          operator: '+',
          start: 8,
          splitTotal: 7,
          first: 2,
          second: 5,
          result: 15,
          step: '8 + 2 = 10, daarna 10 + 5 = 15.'
        }
      },
      {
        area: 'language',
        prompt: 'Welk woord is het werkwoord in de zin “Liam vangt de gele korfbal”?',
        options: ['vangt', 'Liam', 'gele'],
        correct: 'vangt',
        explanation: 'Vangt zegt wat Liam doet en is dus het werkwoord. Liam is een naam en gele vertelt een eigenschap.'
      },
      {
        area: 'explore',
        prompt: 'Welke bal zal op een harde vloer meestal het best terug omhoog springen?',
        options: ['een rubberen bal', 'een bal van boetseerklei', 'een opgerolde handdoek'],
        correct: 'een rubberen bal',
        explanation: 'Rubber veert terug nadat het wordt ingedrukt. Boetseerklei vervormt en een handdoek veert bijna niet.'
      },
      {
        area: 'math',
        prompt: 'De trainer legt voor elke speler 2 polsbandjes klaar. In totaal liggen er 12 polsbandjes. Voor hoeveel spelers zijn ze? Kies het ontbrekende getal in ? × 2 = 12.',
        options: ['6', '5', '7'],
        correct: '6',
        explanation: 'Zes groepjes van 2 polsbandjes geven 12: 2 + 2 + 2 + 2 + 2 + 2 = 12. De passende maalsom is 6 × 2 = 12.',
        tableOfTwo: true,
        challenge: true
      },
      {
        area: 'language',
        storyTitle: 'Korfbal op KUUB',
        passage: 'Op woensdag is er korfbal in sporthal KUUB. De training begint om 13.15 uur en eindigt om 15.00 uur. Ouders brengen de kinderen zelf naar de sporthal en halen hen daar na de training weer op. Wie wil, mag eerst drie keer proberen. Er kunnen maximaal twintig kinderen deelnemen.',
        prompt: 'Wie brengt de kinderen naar de training, en waar worden ze na afloop opgehaald?',
        options: ['De ouders; bij sporthal KUUB.', 'De schoolbus; op de speelplaats.', 'De trainer; aan de klasdeur.'],
        correct: 'De ouders; bij sporthal KUUB.',
        explanation: 'Zoek beide stukjes informatie terug: de ouders brengen de kinderen zelf en halen hen na de training weer op bij sporthal KUUB.',
        challenge: true
      },
      {
        area: 'explore',
        prompt: 'Welke klok toont kwart over één in de namiddag?',
        options: ['13:15', '13:00', '13:45'],
        correct: '13:15',
        explanation: 'Kwart over één is 1 uur en 15 minuten. In de namiddag schrijven we dat als 13.15 uur.',
        clockOptions: {
          '13:15': { hour: 13, minute: 15, label: 'kwart over één in de namiddag' },
          '13:00': { hour: 13, minute: 0, label: 'één uur in de namiddag' },
          '13:45': { hour: 13, minute: 45, label: 'kwart voor twee in de namiddag' }
        }
      },
      {
        area: 'math',
        prompt: 'Kevin De Bruyne zet 17 oefenkegels klaar. Hij ruimt er 5 op. Hoeveel kegels blijven staan?',
        options: ['12', '11', '13'],
        correct: '12',
        explanation: 'Je trekt de 5 opgeruimde kegels af: 17 − 5 = 12. Er blijven 12 kegels staan.'
      },
      {
        area: 'language',
        prompt: 'Welk woord past juist? “Aan het ___ van de training geeft de trainer een high five.”',
        options: ['eind', 'ijnd', 'eindt'],
        correct: 'eind',
        explanation: 'Je schrijft eind met ei. De zin wordt: “Aan het eind van de training geeft de trainer een high five.”'
      },
      {
        area: 'explore',
        prompt: 'Liam, Noor en Aya hebben elk een andere bal: rood, blauw of geel. Noor heeft de blauwe bal. Liam heeft niet de rode bal. Welke bal heeft Aya?',
        options: ['de rode bal', 'de blauwe bal', 'de gele bal'],
        correct: 'de rode bal',
        explanation: 'Noor heeft blauw. Dan blijven rood en geel over. Liam heeft niet rood, dus Liam heeft geel en Aya heeft de rode bal.',
        challenge: true
      },
      {
        area: 'math',
        prompt: 'Pikachu heeft 13 energiekaartjes en wil er 19. Hoeveel kaartjes ontbreken nog?',
        options: ['6', '5', '7'],
        correct: '6',
        explanation: 'Tel verder vanaf 13 tot 19: 13 + 6 = 19. Er ontbreken nog 6 kaartjes.'
      },
      {
        area: 'language',
        prompt: 'Welke keuze benoemt de woorden helemaal juist?',
        options: ['speler = persoon; bal = ding; gooit = werkwoord', 'speler = werkwoord; bal = eigenschap; gooit = persoon', 'speler = ding; bal = werkwoord; gooit = eigenschap'],
        correct: 'speler = persoon; bal = ding; gooit = werkwoord',
        explanation: 'Een speler is een persoon, een bal is een ding en gooit vertelt wat iemand doet: dat is een werkwoord.'
      },
      {
        area: 'explore',
        prompt: 'Na de training en na een klein pipi-ongelukje zijn je handen vuil. Wat doe je vóór je een boterham eet?',
        options: ['Je wast je handen met water en zeep.', 'Je veegt je handen aan je trui.', 'Je blaast even op je vingers.'],
        correct: 'Je wast je handen met water en zeep.',
        explanation: 'Water en zeep spoelen vuil en veel ziektekiemen weg. Zo eet je met schone handen.'
      }
    ]
  }
};
