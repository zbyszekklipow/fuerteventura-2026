const BASE="001 Higos Beach Boutique, Costa Calma, Fuerteventura, Spain";
const places={
  "h": [
    "001 Higos Beach Boutique, Costa Calma, Fuerteventura, Spain",
    28.159,
    -14.229
  ],
  "tindayaVillage": ["Tindaya · okolica kaplicy w wiosce", 28.58644, -13.97873],
  "lajaresField": ["Lajares · okolica boiska", 28.68014, -13.93288],
  "coloradaBase": ["Montaña Colorada · podnóże (obszar)", 28.693, -13.926],
  "corralejoCity": ["Corralejo · dojazd do miasta", 28.7335, -13.8700],
  "popCity": ["Popcorn Beach · Calle del Viejo 2, Corralejo", 28.730587, -13.861384],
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
  "lagunitas": ["Las Lagunitas, Islote de Lobos", 28.74794, -13.81595],
  "martino": ["Faro de Punta Martiño, Islote de Lobos", 28.76483, -13.81490],
  "hotelBeach": ["Plaża w okolicy hotelu · Costa Calma (obszar)", 28.159, -14.226],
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
  "sica": ["Mirador de Sicasumbre", 28.288, -14.160],
  "tisc": ["Wiatrak · Tiscamanita", 28.3531, -14.0353],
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
    "summary": "CICAR, Oasis Wildlife z ogrodem i wybór na wieczór: zachód w La Pared albo procesja w La Lajita.",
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
        "15:30",
        "Spacer w La Lajita, jeśli macie czas po zoo"
      ],
      [
        "16:30–18:00",
        "Opcja A: La Pared i zachód słońca"
      ],
      [
        "19:00",
        "Opcja B zamiast zachodu: procesja w La Lajita"
      ]
    ],
    "note": "Odbiór auta 8.12 o 09:30 w biurze CICAR. Przy odbiorze uzgodnijcie sposób zwrotu i tankowanie: rezerwacja podaje sobotę 12.12 o 16:00, ale biuro podaje zamknięcie o 14:00. Cel planu: sobota około 13:15.",
    "guide": [
      "CICAR o 09:30 → Oasis Wildlife i ogród botaniczny → jeden finał: La Pared albo La Lajita.",
      "Godziny zoo i pokazów w święto; przy odbiorze auta uzgodnijcie paliwo i sobotni zwrot przed zamknięciem o 14:00. Sprawdźcie wiatr na wybrzeżu.",
      "Jeśli zachód w La Pared nie rokuje, wybierzcie procesję w La Lajita o 19:00. Przy niepogodzie zróbcie krótszy spacer i zostańcie bliżej hotelu."
    ]
  },
  {
    "id": 2,
    "date": "2026-12-09",
    "weekday": "Środa",
    "title": "Od Morro Jable do Tiscamanity",
    "en": "Coast & windmills",
    "area": "Południe i interior",
    "drive": "Trasa samochodowa",
    "walk": "Promenada i krótkie dojścia",
    "color": "#147d86",
    "photo": "sot",
    "completed": true,
    "summary": "Promenada i latarnia w Morro Jable, laguna Sotavento, Sicasumbre, Pájara i wiatrak w Tiscamanicie.",
    "route": [
      "h",
      "mor",
      "sotpark",
      "sica",
      "paj",
      "tisc",
      "h"
    ],
    "stops": [
      [
        "mor",
        "Rano",
        "Morro Jable – promenada",
        "Spacer nad oceanem."
      ],
      [
        "light",
        "Rano",
        "Faro de Morro Jable",
        "Latarnia na Playa del Matorral."
      ],
      [
        "sot",
        "W południe",
        "Sotavento – Playa de la Barca",
        "Laguna od strony Playa de la Barca, zgodnie z planem."
      ],
      [
        "sica",
        "Po Sotavento",
        "Mirador de Sicasumbre",
        "Punkt widokowy na południe wyspy."
      ],
      [
        "paj",
        "Po Sicasumbre",
        "Pájara",
        "Przystanek w centrum miejscowości."
      ],
      [
        "tisc",
        "Na koniec",
        "Tiscamanita – wiatrak",
        "Tradycyjny wiatrak w Tiscamanicie."
      ]
    ],
    "timeline": [
      [
        "Rano",
        "Promenada i latarnia w Morro Jable"
      ],
      [
        "W południe",
        "Playa de la Barca i laguna Sotavento"
      ],
      [
        "Po południu",
        "Mirador de Sicasumbre → Pájara → wiatrak w Tiscamanicie"
      ]
    ],
    "note": "To faktyczny przebieg 9 grudnia. Po Sotavento pojechaliśmy w głąb wyspy zamiast na Playa Esmeralda."
  },
  {
    "id": 3,
    "date": "2026-12-10",
    "weekday": "Czwartek",
    "title": "Tindaya, wulkany i Corralejo",
    "en": "Desert & volcanoes",
    "area": "Północ wyspy",
    "drive": "Trasa samochodowa",
    "walk": "Szlak wulkaniczny i krótkie dojścia",
    "color": "#bc7045",
    "photo": "dun",
    "completed": true,
    "summary": "Widok na Tindayę z wioski, szlak u stóp Montaña Colorada do krateru Calderón Hondo, miejska Popcorn Beach i wydmy Corralejo.",
    "route": [
      "h",
      "tindayaVillage",
      "lajaresField",
      "corralejoCity",
      "dun",
      "h"
    ],
    "stops": [
      [
        "tindayaVillage",
        "Rano",
        "Tindaya – widok z wioski",
        "Górę oglądaliśmy z wioski, bez wchodzenia na szczyt."
      ],
      [
        "coloradaBase",
        "Szlak z Lajares",
        "Montaña Colorada – podnóże",
        "Zostawiliśmy auto przy boisku w Lajares i przeszliśmy szlakiem u stóp Montaña Colorada, bez wejścia na szczyt."
      ],
      [
        "cal",
        "Szlak z Lajares",
        "Calderón Hondo – krater",
        "Doszliśmy do krateru, a potem wróciliśmy pieszo do auta w Lajares."
      ],
      [
        "popCity",
        "Po trekkingu",
        "Popcorn Beach – miejska plaża w Corralejo",
        "Calle del Viejo 2. To ten miejski punkt z Map Google, nie filmowa plaża Bajo de la Burra."
      ],
      [
        "dun",
        "Na koniec",
        "Wydmy Corralejo",
        "Po plaży pojechaliśmy na wydmy, a potem wróciliśmy do hotelu w Costa Calma."
      ]
    ],
    "timeline": [
      [
        "Rano",
        "Tindaya: widok na górę z wioski"
      ],
      [
        "Następnie",
        "Postój przy boisku w Lajares → podnóże Montaña Colorada → krater Calderón Hondo → pieszo z powrotem do auta"
      ],
      [
        "Po trekkingu",
        "Miejska Popcorn Beach w Corralejo przy Calle del Viejo 2"
      ],
      [
        "Na koniec",
        "Wydmy Corralejo → powrót do hotelu w Costa Calma"
      ]
    ],
    "note": "Zapis faktycznej trasy z 10 grudnia. Nie odwiedziliśmy El Cotillo ani latarni Faro del Tostón. Miejska Popcorn Beach nie jest plażą Bajo de la Burra."
  },
  {
    "id": 4,
    "date": "2026-12-11",
    "weekday": "Piątek",
    "title": "Dookoła Lobos i kąpiel w Costa Calma",
    "en": "A little island escape",
    "area": "Lobos i Costa Calma",
    "drive": "Corralejo i powrót do hotelu",
    "walk": "Pętla szlakami Lobos",
    "color": "#397f88",
    "photo": "lob",
    "completed": true,
    "summary": "Prom 11:15 na Lobos, pełna pętla piesza przez El Puertito i Las Lagunitas do latarni, powrót przez Playa de la Concha i prom o 14:20 i kąpiel w oceanie przy hotelu.",
    "route": [
      "h",
      "port",
      "lobpier",
      "lob",
      "lagunitas",
      "martino",
      "lc",
      "lobpier",
      "port",
      "h",
      "hotelBeach"
    ],
    "stops": [
      [
        "lob",
        "Po przypłynięciu",
        "El Puertito",
        "Od przystani ruszyliśmy pieszo przez rybacką osadę El Puertito."
      ],
      [
        "lagunitas",
        "Dalej na szlaku",
        "Las Lagunitas",
        "Szliśmy dalej wzdłuż wschodniej części wyspy przez Las Lagunitas w stronę latarni."
      ],
      [
        "martino",
        "Północ wyspy",
        "Faro de Punta Martiño",
        "Dotarliśmy do latarni, a do przystani wróciliśmy drugim szlakiem przez Playa de la Concha."
      ],
      [
        "lc",
        "W drodze powrotnej",
        "Playa de la Concha (La Calera)",
        "Odwiedziliśmy plażę w drodze z latarni do przystani."
      ],
      [
        "hotelBeach",
        "Po powrocie do hotelu",
        "Costa Calma – kąpiel w oceanie",
        "Z Corralejo pojechaliśmy prosto do hotelu. Dzień zakończyliśmy kąpielą na pobliskiej plaży."
      ]
    ],
    "timeline": [
      [
        "08:15",
        "Wyjazd z hotelu w Costa Calma"
      ],
      [
        "09:40",
        "Parkowanie w Corralejo"
      ],
      [
        "11:15",
        "Prom z Corralejo na Islote de Lobos"
      ],
      [
        "Na wyspie",
        "Przystań → El Puertito → Las Lagunitas → Faro de Punta Martiño → Playa de la Concha → przystań"
      ],
      [
        "14:20",
        "Prom z Lobos do Corralejo"
      ],
      [
        "15:00",
        "Wyjazd z Corralejo prosto do hotelu"
      ],
      [
        "16:30",
        "Parkowanie przy hotelu w Costa Calma"
      ],
      [
        "Po powrocie do hotelu",
        "Kąpiel w oceanie na pobliskiej plaży"
      ]
    ],
    "note": "Zapis faktycznej trasy z 11 grudnia. Po rejsie wróciliśmy od razu do Costa Calma, bez dodatkowych przystanków."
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
    "note": "Cel zwrotu: około 13:15 w Costa Calma (najpóźniej planuj 13:30). W rezerwacji 16:00, ale biuro deklaruje w sobotę zamknięcie o 14:00. Wcześniejszy zwrot uzgodnijcie przy odbiorze. Jeśli brak zapasu, pomiń Risco, a w Ajuy zostań przy czarnej plaży.",
    "guide": [
      "Guise y Ayose → Betancuria → czarna plaża w Ajuy. Wyjazd z Ajuy do 12:05, zwrot auta ok. 13:15.",
      "Stan FV‑30/FV‑621, dostęp do szlaku i fale w Ajuy. Pilnujcie zapasu na tankowanie oraz sobotniego zamknięcia CICAR o 14:00.",
      "Jeśli tracicie czas, pomińcie Risco de las Peñas. Jeśli szlak zamknięty lub warunki złe, zostańcie przy czarnej plaży. Lunch po zwrocie auta."
    ]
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
    "summary": "Plan A: Cofete z potwierdzonym transportem. Plan B: pieszo z Costa Calma w stronę Playa Esmeralda.",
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
    "note": "W niedzielę nie ma już wynajętego auta. Cofete wymaga potwierdzonego transportu, najlepiej z odbiorem w Costa Calma. Autobus 111 rusza z Morro Jable. Powrót 14.12 według rezerwacji; aktualne godziny lotu i transferu sprawdź w Strefie Klienta ITAKI.",
    "guide": [
      "Cofete tylko z potwierdzonym transportem w obie strony. Na miejscu: mirador i plaża; Villa Winter, jeśli obejmuje ją wycieczka. Bez kąpieli.",
      "Potwierdźcie odbiór i powrót z organizatorem. Autobus 111 rusza z Morro Jable, więc z Costa Calma trzeba osobno zaplanować dojazd w obie strony.",
      "Bez transportu: spacer Costa Calma → Playa Esmeralda i z powrotem, tylko jeśli przejście jest bezpieczne. W razie złych warunków krótki spacer przy hotelu."
    ]
  }
];
const checklist=[
  "Odebrać auto 8.12 o 09:30 w Costa Calma",
  "Przy odbiorze uzgodnić sobotni zwrot CICAR (rezerwacja 16:00, biuro do 14:00)",
  "Uzyskać pisemne warunki jazdy po szutrze od CICAR",
  "Pobrać mapy offline w Google Maps",
  "Zarezerwować rejs na Lobos",
  "Sprawdzić zezwolenie dla obojga w LobosPass lub potwierdzić je u przewoźnika",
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
