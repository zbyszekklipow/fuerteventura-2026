const BASE='001 Higos Beach Boutique, Costa Calma, Fuerteventura, Spain';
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
    "Puerto de Corralejo",
    28.741,
    -13.866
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
    "Playa del Bajo de la Burra, Popcorn Beach",
    28.752,
    -13.917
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
    "Cuevas de Ajuy",
    28.4,
    -14.155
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
    "CICAR Costa Calma, Centro Comercial Bahía Calma",
    28.159,
    -14.229
  ],
  "laj": [
    "La Lajita",
    28.184,
    -14.159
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
        "09:00–09:30",
        "Odbiór samochodu CICAR",
        "8 grudnia jest świętem; potwierdź godzinę odbioru."
      ],
      [
        "zoo",
        "10:00–12:00",
        "Oasis Wildlife – zoo",
        "Żyrafy, zwierzęta sawanny i pozostałe strefy."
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
        "09:00–09:30",
        "Odbiór samochodu"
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
    "note": "Potwierdź odbiór auta w święto 8.12. Godziny pokazów i Lemur Experience zależą od rezerwacji. Jeśli odbiór się opóźni, dostosuj czas zoo i spaceru; nie jedź po szutrze. Obiad poza hotelem."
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
    "summary": "Morro Jable, turkusowa laguna Sotavento i spacer do Playa Esmeralda.",
    "route": [
      "h",
      "mor",
      "light",
      "ris",
      "sot",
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
        "ris",
        "11:15–12:00",
        "Risco del Paso",
        "Panorama plaży i mierzei."
      ],
      [
        "sot",
        "12:15–13:45",
        "Laguna Sotavento",
        "Prognozowany szczyt napełnienia 13:31, 55 cm."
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
        "11:15–12:00",
        "Risco del Paso"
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
    "note": "Napełnienie laguny jest prognozą René Egli, zależną od warunków. Do plaż dojeżdżaj wyłącznie asfaltem; ostatni odcinek przejdź pieszo. Nie schodź na niebezpieczne klify. Wszystkie posiłki w hotelu, jeśli czas pozwoli."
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
      "cal",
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
        "Trekking ok. 5 km; parkuj przy asfalcie."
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
    "summary": "Wulkaniczna wyspa, naturalne baseny, krater i portowe Corralejo.",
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
        "Lunch, port i spacer."
      ],
      [
        "pop",
        "15:15–17:30",
        "Popcorn Beach (opcjonalnie)",
        "Dojście pieszo, nawet ok. 9 km w obie strony; nie zabieraj formacji."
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
        "Corralejo i Popcorn Beach (czas zależy od dojścia)"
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
    "note": "Rejs i pozwolenie nie są zarezerwowane. Zarezerwuj Nortour i LobosPass, jeśli przewoźnik nie załatwia zezwolenia. Wniosek około 6 grudnia (5 dni wcześniej; potwierdź zasady). Zachowaj zapas przed promem. Popcorn Beach: dojście piesze lub legalny transport, nie wjeżdżaj CICAR na szuter."
  },
  {
    "id": 5,
    "date": "2026-12-12",
    "weekday": "Sobota",
    "title": "Góry i dzikie wybrzeże",
    "en": "Into the mountains",
    "area": "Centrum i zachód · 120–140 km",
    "drive": "2,5–3 h",
    "walk": "4–6 km",
    "color": "#956945",
    "photo": "aju",
    "summary": "Historyczna stolica, serpentyny, imponujące klify i czarna plaża.",
    "route": [
      "h",
      "gui",
      "bet",
      "pen",
      "paj",
      "aju",
      "h"
    ],
    "stops": [
      [
        "gui",
        "09:40–10:00",
        "Mirador de Guise y Ayose",
        "Panorama gór i charakterystyczne posągi."
      ],
      [
        "bet",
        "10:15–11:30",
        "Betancuria",
        "Białe domy, palmy i dawna stolica."
      ],
      [
        "pen",
        "11:45–12:15",
        "Mirador del Risco de las Peñas",
        "Serpentyny i panoramiczne kadry."
      ],
      [
        "paj",
        "12:40–13:15",
        "Pájara",
        "Krótki spacer po miasteczku."
      ],
      [
        "aju",
        "14:15–16:00",
        "Ajuy – jaskinie i czarna plaża",
        "Klify, skały, spacer tylko przy otwartym szlaku."
      ]
    ],
    "timeline": [
      [
        "07:30",
        "Śniadanie"
      ],
      [
        "08:30",
        "Wyjazd"
      ],
      [
        "09:40",
        "Mirador de Guise y Ayose"
      ],
      [
        "10:15",
        "Betancuria"
      ],
      [
        "11:45",
        "Risco de las Peñas"
      ],
      [
        "12:40",
        "Pájara"
      ],
      [
        "13:35",
        "Lunch w Ajuy"
      ],
      [
        "14:15",
        "Jaskinie i plaża"
      ],
      [
        "16:00",
        "Powrót"
      ],
      [
        "18:00",
        "Kolacja"
      ]
    ],
    "note": "FV-30 to asfaltowa droga górska, miejscami wąska i kręta. Jedź za dnia, zatrzymuj się w wyznaczonych zatokach. Przy wysokich falach nie wchodź do jaskiń."
  },
  {
    "id": 6,
    "date": "2026-12-13",
    "weekday": "Niedziela",
    "title": "Cofete – wielki finał",
    "en": "Into the wild",
    "area": "Jandía · 0–10 km + 4×4",
    "drive": "osobny transport z hotelu",
    "walk": "3–5 km",
    "color": "#746849",
    "photo": "cof",
    "summary": "Najbardziej monumentalny krajobraz wyspy, bez samodzielnej jazdy po szutrze.",
    "route": [
      "h",
      "cicar"
    ],
    "stops": [
      [
        "cicar",
        "08:00",
        "Zwrot samochodu CICAR",
        "Potwierdź tankowanie i godzinę zwrotu przed odbiorem na wycieczkę."
      ],
      [
        "mir",
        "W ramach wycieczki",
        "Mirador de Cofete",
        "Wielka panorama gór i oceanu."
      ],
      [
        "vil",
        "W ramach wycieczki",
        "Villa Winter",
        "Wybierz organizatora, który gwarantuje postój / wizytę."
      ],
      [
        "cof",
        "W ramach wycieczki",
        "Playa de Cofete",
        "Dzika plaża; bez kąpieli."
      ]
    ],
    "timeline": [
      [
        "07:30",
        "Śniadanie"
      ],
      [
        "08:00",
        "Zwrot samochodu"
      ],
      [
        "09:00–14:30",
        "Planowana wycieczka terenowa z Costa Calma: Mirador, Villa Winter, plaża Cofete"
      ],
      [
        "15:00–17:00",
        "Odpoczynek w hotelu; obiad tylko jeśli zdążycie przed 15:00"
      ],
      [
        "17:00",
        "Skybar (sprawdź otwarcie)"
      ],
      [
        "18:00",
        "Kolacja"
      ]
    ],
    "note": "Zarezerwuj niedzielną wycieczkę 4×4 z odbiorem z Costa Calma po zwrocie auta. Potwierdź postój na Mirador de Cofete i możliwość wejścia do Villa Winter. Godziny orientacyjne, niepotwierdzone. Nie wjeżdżaj CICAR na szuter. Nie kąp się na Cofete."
  }
];
const checklist=[
  "Potwierdzić odbiór auta 8.12 (święto)",
  "Potwierdzić zwrot auta 13.12",
  "Uzyskać pisemne warunki jazdy po szutrze od CICAR",
  "Pobrać mapy offline w Google Maps",
  "Zarezerwować rejs na Lobos",
  "Sprawdzić zezwolenie LobosPass około 6.12",
  "Zarezerwować transport 4×4 do Cofete",
  "Zarezerwować Oasis Wildlife / lemury",
  "Potwierdzić niedzielny odbiór na wycieczkę Cofete po zwrocie auta",
  "Zapytać o lunch box w hotelu",
  "Sprawdzić wiatr, fale i prognozę",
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
  "cofeteTour": "https://www.booking.com/attractions/es/prtkokwakz3y-cofete-beach-and-villa-winter-tour.html"
};
