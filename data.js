const BASE="001 Higos Beach Boutique, Costa Calma, Fuerteventura, Spain";
const places={
  "h": [
    "001 Higos Beach Boutique, Costa Calma, Fuerteventura, Spain",
    28.159,
    -14.229
  ],
  "faro": [
    "Faro del Tostón",
    28.714,
    -14.015
  ],
  "concha": [
    "Playa de la Concha, El Cotillo",
    28.698,
    -14.013
  ],
  "cot": [
    "El Cotillo",
    28.685,
    -14.01
  ],
  "cal": [
    "Calderón Hondo, Lajares",
    28.698,
    -13.919
  ],
  "dun": [
    "Parque Natural de Corralejo",
    28.695,
    -13.833
  ],
  "esm": [
    "Playa Esmeralda, Costa Calma",
    28.149,
    -14.232
  ],
  "ris": [
    "Playa Risco del Paso",
    28.112,
    -14.282
  ],
  "sot": [
    "Playa de la Barca, Sotavento",
    28.135,
    -14.248
  ],
  "par": [
    "Playa del Viejo Rey, La Pared",
    28.216,
    -14.229
  ],
  "port": [
    "Parking portowy · Corralejo (obszar)",
    28.7375,
    -13.8585
  ],
  "lob": [
    "El Puertito, Isla de Lobos",
    28.736,
    -13.818
  ],
  "lc": [
    "Playa de la Concha, Isla de Lobos",
    28.742,
    -13.824
  ],
  "lv": [
    "Montaña La Caldera, Isla de Lobos",
    28.753,
    -13.828
  ],
  "pop": [
    "Punta Elena / Rocky Point (obszar)",
    28.732,
    -13.858
  ],
  "gui": [
    "Mirador de Guise y Ayose",
    28.438,
    -14.046
  ],
  "bet": [
    "Betancuria",
    28.425,
    -14.057
  ],
  "pen": [
    "Mirador del Risco de las Peñas",
    28.394,
    -14.079
  ],
  "paj": [
    "Pájara",
    28.35,
    -14.108
  ],
  "aju": [
    "Ajuy · parking przy wjeździe",
    28.3989,
    -14.1547
  ],
  "mor": [
    "Morro Jable",
    28.049,
    -14.354
  ],
  "cof": [
    "Playa de Cofete",
    28.111,
    -14.389
  ],
  "mir": [
    "Mirador de Cofete",
    28.079,
    -14.397
  ],
  "vil": [
    "Villa Winter, Cofete",
    28.105,
    -14.377
  ],
  "light": [
    "Faro de Morro Jable",
    28.049,
    -14.326
  ],
  "zoo": [
    "Oasis Wildlife Fuerteventura, La Lajita",
    28.185,
    -14.162
  ],
  "cicar": [
    "CICAR · Costa Calma",
    28.158996,
    -14.228523
  ],
  "laj": [
    "La Lajita",
    28.184,
    -14.159
  ],
  "sotpark": [
    "Dojazd od FV‑2 · Playa de la Barca",
    28.131,
    -14.246
  ],
  "calpark": [
    "Początek szlaku · Calle Majanicho",
    28.689217,
    -13.931518
  ],
  "pier": [
    "Terminal Nortour · Corralejo (obszar)",
    28.739,
    -13.861
  ],
  "lobpier": [
    "Przystań promowa · Lobos",
    28.735,
    -13.823
  ],
  "ajucave": [
    "Cuevas de Ajuy · szlak (obszar)",
    28.405,
    -14.155
  ]
};
const photos={
  "cof": [
    "Aerial_view_of_Playa_de_Cofete_at_the_foot_of_Monta%C3%B1a_Aguda_on_Fuerteventura%2C_Canary_Islands.jpg",
    "dronepicr / CC BY 2.0"
  ],
  "dun": [
    "ES7010032_Fuerteventura%2C_dunas_de_Corralejo.jpg",
    "Papm1949 / CC BY-SA 4.0"
  ],
  "sot": [
    "Luftbild_Playa_de_Sotavento%2C_Lagune.jpg",
    "dirkvorderstrasse / CC BY 2.0"
  ],
  "lob": [
    "El_Puertito_de_Islote_de_Lobos.jpg",
    "Natalia Vidales / CC BY-SA 4.0"
  ],
  "aju": [
    "2012-01-12_13-16-48_Spain_Canarias_Ajuy.jpg",
    "Hansueli Krapf / CC BY-SA 3.0"
  ]
};
const days=[
  {
    "id": 1,
    "date": "2026-12-08",
    "weekday": "Wtorek",
    "title": "Poznajemy okolicę",
    "en": "A walk on the wild side",
    "area": "Okolice hotelu · 40–55 km",
    "drive": "ok. 1–1,5 h",
    "walk": "4–7 km",
    "color": "#58794d",
    "photo": null,
    "summary": "Odbiór auta, zoo i ogród botaniczny, La Lajita oraz zachód słońca w La Pared.",
    "route": [
      "h",
      "cicar",
      "zoo",
      "laj",
      "par",
      "h"
    ],
    "stops": [
      [
        "cicar",
        "09:30",
        "Odbiór samochodu CICAR",
        "Odbiór w Costa Calma. Ustal sposób i godzinę sobotniego zwrotu."
      ],
      [
        "zoo",
        "10:00–12:00",
        "Oasis Wildlife – zoo",
        "Operator potwierdza bezpłatny parking. Czasy pokazów i wejść sprawdź po przyjeździe."
      ],
      [
        "zoo",
        "W ramach wizyty",
        "Pokazy i Lemur Experience",
        "Sprawdź godziny w kasie oraz zarezerwuj spotkanie z lemurami, jeśli chcecie."
      ],
      [
        "zoo",
        "W ramach wizyty",
        "Ogród botaniczny",
        "Kaktusy i egzotyczna roślinność."
      ],
      [
        "laj",
        "15:30–16:15",
        "La Lajita",
        "Krótki spacer w nadmorskiej miejscowości."
      ],
      [
        "par",
        "16:30–18:00",
        "La Pared – Playa del Viejo Rey",
        "Klify, fale i zachód słońca; parkuj przy asfalcie."
      ]
    ],
    "timeline": [
      [
        "07:30–09:00",
        "Spokojne śniadanie"
      ],
      [
        "09:30",
        "Odbiór samochodu w Costa Calma"
      ],
      [
        "10:00–15:30",
        "Oasis Wildlife, pokazy, lemury, ogród botaniczny i lunch"
      ],
      [
        "15:30–16:15",
        "La Lajita"
      ],
      [
        "16:30–18:00",
        "La Pared i zachód słońca"
      ],
      [
        "18:30",
        "Kolacja w hotelu"
      ]
    ],
    "note": "Odbiór auta 8.12 o 09:30 w biurze CICAR. Przy odbiorze uzgodnijcie sposób zwrotu i tankowanie: rezerwacja podaje sobotę 12.12 o 16:00, ale biuro podaje zamknięcie o 14:00. Cel planu: sobota około 13:15."
  },
  {
    "id": 2,
    "date": "2026-12-09",
    "weekday": "Środa",
    "title": "Plaże południa",
    "en": "Chasing the ocean",
    "area": "Południe · 65–85 km",
    "drive": "ok. 1,5–2 h",
    "walk": "4–6 km",
    "color": "#147d86",
    "photo": "sot",
    "summary": "Promenada i latarnia w Morro Jable, laguna Sotavento od Playa de la Barca oraz Esmeralda pieszo.",
    "route": [
      "h",
      "mor",
      "sotpark",
      "h"
    ],
    "stops": [
      [
        "mor",
        "09:00–10:45",
        "Morro Jable",
        "Promenada i stara część miejscowości."
      ],
      [
        "light",
        "09:00–10:45",
        "Faro de Morro Jable",
        "Latarnia i spacer po plaży."
      ],
      [
        "sotpark",
        "11:30–12:05",
        "Dojazd do Playa de la Barca",
        "Z FV‑2 w stronę Paradisus. Zostaw auto tylko w miejscu, w którym wolno parkować, i dojście kontynuuj pieszo."
      ],
      [
        "sot",
        "12:15–13:45",
        "Laguna Sotavento",
        "Orientacyjne maksimum: 13:31 i 55 cm w najgłębszym punkcie według René Egli. To nie pomiar na żywo."
      ],
      [
        "esm",
        "15:30–17:30",
        "Playa Esmeralda",
        "Spacer z hotelu wzdłuż wybrzeża."
      ]
    ],
    "timeline": [
      [
        "07:30–08:15",
        "Śniadanie"
      ],
      [
        "08:30",
        "Wyjazd"
      ],
      [
        "09:00–10:45",
        "Morro Jable i latarnia"
      ],
      [
        "11:30–12:05",
        "Przejazd asfaltową trasą do Playa de la Barca i dojście do laguny"
      ],
      [
        "12:15–13:45",
        "Sotavento"
      ],
      [
        "13:31",
        "Prognozowane maksimum laguny"
      ],
      [
        "14:00–15:00",
        "Obiad w hotelu"
      ],
      [
        "15:30–17:30",
        "Playa Esmeralda pieszo"
      ],
      [
        "18:00",
        "Kolacja"
      ]
    ],
    "note": "Jedź od FV‑2 w stronę Playa de la Barca. Nie wybieraj Risco del Paso jako celu autem: ostatni odcinek jest nieutwardzony. Nie przechodź przez zalany teren i nie myl prognozy wypełnienia laguny z warunkami na plaży."
  },
  {
    "id": 3,
    "date": "2026-12-10",
    "weekday": "Czwartek",
    "title": "Północna pętla",
    "en": "Desert & volcanoes",
    "area": "Północ · 200–230 km",
    "drive": "3,5–4 h",
    "walk": "5–8 km",
    "color": "#bc7045",
    "photo": "dun",
    "summary": "Latarnia, turkusowe zatoki, krater wulkanu i pustynia nad Atlantykiem.",
    "route": [
      "h",
      "faro",
      "concha",
      "cot",
      "calpark",
      "dun",
      "h"
    ],
    "stops": [
      [
        "faro",
        "09:40–10:30",
        "Latarnia Faro del Tostón",
        "Czerwono-biała latarnia i pola czarnej lawy."
      ],
      [
        "concha",
        "10:40–11:30",
        "Laguny Los Lagos i Playa de la Concha",
        "Jasny piasek i spokojne zatoki."
      ],
      [
        "cot",
        "11:40–12:45",
        "El Cotillo",
        "Stary port, spacer i lunch."
      ],
      [
        "cal",
        "13:10–15:10",
        "Calderón Hondo",
        "Początek szlaku przy Calle Majanicho. Tylko dozwolony postój. Od auta idź oznakowaną ścieżką."
      ],
      [
        "dun",
        "15:40–17:00",
        "Wydmy Corralejo",
        "Pustynny krajobraz; zostaw czas na zdjęcia."
      ]
    ],
    "timeline": [
      [
        "07:30",
        "Śniadanie"
      ],
      [
        "08:00",
        "Wyjazd"
      ],
      [
        "09:40–10:30",
        "Latarnia Faro del Tostón"
      ],
      [
        "10:40–11:30",
        "Laguny Los Lagos i Playa de la Concha"
      ],
      [
        "11:40–12:45",
        "El Cotillo"
      ],
      [
        "13:10–15:10",
        "Calderón Hondo"
      ],
      [
        "15:40–17:00",
        "Wydmy Corralejo"
      ],
      [
        "17:00–18:45",
        "Powrót"
      ],
      [
        "19:00",
        "Kolacja"
      ]
    ],
    "note": "Najdłuższa trasa. Trekking na Calderón Hondo ok. 5 km. Parkuj przy asfalcie. Lunch w El Cotillo; powrót na kolację przed 20:00."
  },
  {
    "id": 4,
    "date": "2026-12-11",
    "weekday": "Piątek",
    "title": "Isla de Lobos",
    "en": "A little island escape",
    "area": "Północ · 170–190 km + rejs",
    "drive": "3–3,5 h",
    "walk": "5–8 km + opcja",
    "color": "#397f88",
    "photo": "lob",
    "summary": "Parkuj przy porcie, prom na Lobos, spacer po wysepce. Po powrocie Punta Elena bez szutru.",
    "route": [
      "h",
      "port",
      "h"
    ],
    "stops": [
      [
        "lob",
        "10:20–11:15",
        "El Puertito",
        "Turkusowe baseny i domki rybackie."
      ],
      [
        "lc",
        "11:15–13:45",
        "Playa de la Concha",
        "Zatoka u podnóża wulkanu."
      ],
      [
        "lv",
        "11:15–13:45",
        "Montaña La Caldera",
        "Wejście, jeśli czas i warunki pozwolą."
      ],
      [
        "port",
        "14:45–15:15",
        "Corralejo",
        "Zostaw auto na parkingu portowym; idź do terminala Nortour przy Muelle de Corralejo, naprzeciw baru Lonja."
      ],
      [
        "pop",
        "15:15–17:30",
        "Punta Elena / Rocky Point",
        "Alternatywa dla Bajo de la Burra: spacer z Corralejo bez wjazdu na szuter. Nie zabieraj kamyków."
      ]
    ],
    "timeline": [
      [
        "07:30",
        "Śniadanie"
      ],
      [
        "07:50",
        "Wyjazd"
      ],
      [
        "09:20–09:40",
        "Port Corralejo"
      ],
      [
        "10:00",
        "Planowany rejs"
      ],
      [
        "10:20–11:15",
        "El Puertito"
      ],
      [
        "11:15–13:45",
        "Plaża i La Caldera"
      ],
      [
        "14:20",
        "Planowany prom powrotny"
      ],
      [
        "14:45",
        "Lunch"
      ],
      [
        "15:15–17:30",
        "Punta Elena / Rocky Point i Corralejo pieszo, jeśli macie siłę"
      ],
      [
        "17:30",
        "Powrót"
      ],
      [
        "19:00–19:30",
        "Kolacja"
      ]
    ],
    "note": "09:20–09:40 parking; 10:00 i 14:20 to planowane rejsy. Sprawdź dostępność i wymóg pozwolenia LobosPass u operatora, w tym dla powrotu. W czasie wiatru sprawdź status rejsu. Wulkan opcjonalny; zaplanuj zapas na powrót do przystani."
  },
  {
    "id": 5,
    "date": "2026-12-12",
    "weekday": "Sobota",
    "title": "Góry i dzikie wybrzeże",
    "en": "Into the mountains",
    "area": "Centrum i zachód · 120–140 km",
    "drive": "2,5–3 h",
    "walk": "ok. 2–4 km",
    "color": "#956945",
    "photo": "aju",
    "summary": "Betancuria i czarna plaża w Ajuy, potem zwrot auta w Costa Calma około 13:15.",
    "route": [
      "h",
      "gui",
      "bet",
      "paj",
      "aju",
      "cicar"
    ],
    "stops": [
      [
        "gui",
        "09:00–09:15",
        "Mirador de Guise y Ayose",
        "Krótki postój na zdjęcia."
      ],
      [
        "bet",
        "09:25–10:15",
        "Betancuria",
        "Spacer po historycznym centrum."
      ],
      [
        "pen",
        "10:35–10:45 · opcjonalnie",
        "Mirador del Risco de las Peñas",
        "Pomiń, jeśli tracisz zapas czasu."
      ],
      [
        "paj",
        "Przejazdem",
        "Pájara",
        "Bez postoju w planie podstawowym."
      ],
      [
        "aju",
        "11:10–12:05",
        "Ajuy – czarna plaża i jaskinie",
        "Dojazd FV‑621. Parkuj tylko legalnie, zgodnie z umową; wjazd na gruntowy parking pomiń, jeśli umowa go nie dopuszcza. Jaskinie pieszo tylko przy otwartym szlaku. Wyjazd najpóźniej o 12:05."
      ],
      [
        "cicar",
        "ok. 13:15",
        "Zwrot samochodu CICAR",
        "Potwierdź wcześniejszy zwrot przy odbiorze. Biuro w sobotę zamyka się o 14:00."
      ]
    ],
    "timeline": [
      [
        "07:30",
        "Śniadanie"
      ],
      [
        "08:00",
        "Wyjazd z Costa Calma"
      ],
      [
        "09:00–09:15",
        "Mirador de Guise y Ayose"
      ],
      [
        "09:25–10:15",
        "Betancuria"
      ],
      [
        "10:35–10:45",
        "Opcjonalnie: Mirador del Risco de las Peñas"
      ],
      [
        "Przejazdem",
        "Pájara"
      ],
      [
        "11:10–12:05",
        "Ajuy; wyjazd najpóźniej o 12:05"
      ],
      [
        "12:50–13:15",
        "Tankowanie, jeśli wymaga tego umowa, i dojazd do CICAR"
      ],
      [
        "ok. 13:15",
        "Planowany zwrot; celuj najpóźniej w 13:30"
      ],
      [
        "Po zwrocie",
        "Obiad w Costa Calma"
      ]
    ],
    "note": "Cel zwrotu: około 13:15 w Costa Calma (najpóźniej planuj 13:30). W rezerwacji 16:00, ale biuro deklaruje w sobotę zamknięcie o 14:00. Wcześniejszy zwrot uzgodnijcie przy odbiorze. Jeśli brak zapasu, pomiń Risco, a w Ajuy zostań przy czarnej plaży."
  },
  {
    "id": 6,
    "date": "2026-12-13",
    "weekday": "Niedziela",
    "title": "Cofete lub Costa Calma",
    "en": "Into the wild",
    "area": "Niedziela bez auta · 0 km autem",
    "drive": "osobny transport do Cofete",
    "walk": "według wybranej opcji",
    "color": "#746849",
    "photo": "cof",
    "summary": "Cofete z osobnym, potwierdzonym transportem. Alternatywa: spacer w stronę Playa Esmeralda.",
    "route": [
      "h",
      "esm"
    ],
    "stops": [
      [
        "esm",
        "Plan B, bez transportu",
        "Spacer w stronę Playa Esmeralda",
        "Spokojny spacer z Costa Calma, jeśli nie wybieracie wycieczki 4×4."
      ],
      [
        "mir",
        "Opcja: z wycieczką 4×4",
        "Mirador de Cofete",
        "Wielka panorama gór i oceanu."
      ],
      [
        "vil",
        "Opcja: z wycieczką 4×4",
        "Villa Winter",
        "Wybierz organizatora, który gwarantuje postój / wizytę."
      ],
      [
        "cof",
        "Opcja: z wycieczką 4×4",
        "Playa de Cofete",
        "Dzika plaża; bez kąpieli."
      ]
    ],
    "timeline": [
      [
        "Rano",
        "Śniadanie w Costa Calma"
      ],
      [
        "Jeśli zarezerwujecie",
        "Cofete: odbiór i powrót według informacji organizatora"
      ],
      [
        "Plan B",
        "Costa Calma i spacer w stronę Playa Esmeralda"
      ],
      [
        "Wieczorem",
        "Pakowanie przed poniedziałkowym powrotem"
      ]
    ],
    "note": "W niedzielę nie ma już wynajętego auta. Cofete wymaga potwierdzonego transportu, najlepiej z odbiorem w Costa Calma. Autobus 111 rusza z Morro Jable. Powrót 14.12 według rezerwacji; aktualne godziny lotu i transferu sprawdź w Strefie Klienta ITAKI."
  }
];
const checklist=[
  "Odebrać auto 8.12 o 09:30 w Costa Calma",
  "Przy odbiorze uzgodnić sobotni zwrot CICAR (rezerwacja 16:00, biuro do 14:00)",
  "Uzyskać pisemne warunki jazdy po szutrze od CICAR",
  "Pobrać mapy offline w Google Maps",
  "Zarezerwować rejs na Lobos",
  "Sprawdzić zezwolenie LobosPass lub potwierdzić je u przewoźnika",
  "Jeśli wybieracie Cofete, potwierdzić osobny transport 4×4",
  "Zarezerwować Oasis Wildlife / lemury",
  "Sprawdzić godziny lotu i transferu 14.12 w Strefie Klienta ITAKI",
  "Zapytać o lunch box w hotelu",
  "Sprawdzić porywy, komunikaty AEMET i status rejsu",
  "Spakować kurtkę, buty, krem UV, powerbank",
  "Uruchomić aplikację na obu telefonach i sprawdzić offline"
];
const links={
  "cicar": "https://www.cicar.com/",
  "cicarOffice": "https://www.cicar.com/ES/action/officeView/Costa-Calma",
  "hotel": "https://www.hotels001.com/en/001-higos-beach.html",
  "lobos": "https://navieranortour.com/en/ferry-isla-de-lobos/",
  "permit": "https://lobospass.com/information/visit",
  "cofete": "https://tiadhe.com/en/line-111/",
  "zoo": "https://tickets.oasiswildlifefuerteventura.com/",
  "zoobus": "https://oasiswildlifefuerteventura.com/en/how-to-go-there/",
  "tides": "https://www.rene-egli.com/fileadmin/user_upload/lagunenzeiten/Lagunenzeiten-2026_en.pdf",
  "video": "https://www.youtube.com/watch?v=jd-y89dHH6Q",
  "cofeteTour": "https://discoverysafari.com/tours/all/jeep-safari-cofete-beach-4x4"
};
