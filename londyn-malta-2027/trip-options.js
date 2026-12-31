const FLIGHTS=[
{id:"uk-cheap",dest:"UK",title:"Najtańszy Londyn",price:809,out:"POZ 11:25 → LTN 12:40",back:"STN 07:35 → POZ",air:"Wizz Air + Ryanair",note:"Niska cena, ale tracisz niedzielę i potrzebujesz wczesnego transferu.",late:false,follow:"LON"},
{id:"uk-ltn",dest:"UK",title:"Oba loty Luton",price:890,out:"POZ 11:25 → LTN 12:40",back:"LTN 07:45 → POZ",air:"Wizz Air",note:"To samo lotnisko w obie strony; powrót bardzo rano.",late:false,follow:"LTN"},
{id:"uk-late",dest:"UK",title:"Londyn z pełną niedzielą",price:1030,out:"POZ 11:25 → LTN 12:40",back:"STN 19:55 → POZ 22:55",air:"Wizz Air + Ryanair",note:"Najlepszy rozkład na zwiedzanie: powrót wieczorem.",late:true,follow:"LON"},
{id:"mt",dest:"MT",title:"Malta bezpośrednio",price:1014,out:"POZ 19:50 → MLA 22:50",back:"MLA 20:05 → POZ 22:55",air:"Ryanair",note:"Późny przylot w środę i pełna niedziela na wyspie.",late:true,follow:"MLA"}
];
const H=(id,dest,name,area,rating,no,yes,slug,desc)=>({id,dest,name,area,rating,no,yes,slug,desc});
const HOTELS=[
H("pointa","UK","Point A Liverpool Street","Liverpool Street · 500 m od stacji",8.1,1565,1982,"gb/point-a-london-liverpool-street","Najniższy koszt wśród głównych propozycji. Najtańszy pokój bez okna; kompaktowy standard."),
H("yotel","UK","YOTEL London City","Farringdon · ok. 300 m od stacji",8.2,1992,2616,"gb/yotel-london-city-select-by-hilton","Świetna logistyka z Luton, nowoczesny hotel i siłownia. Pokoje kompaktowe."),
H("hub-old","UK","hub London Farringdon – Old Bailey","Farringdon · ok. 350 m od stacji",8.0,2133,2516,null,"Smart hotel w zabytkowym budynku, blisko St Paul's i City."),
H("hampton","UK","Hampton by Hilton London City","Aldgate East · ok. 900 m od Liverpool St",8.6,null,2374,"gb/hampton-by-hilton-london-city","Komfort 4★ ze śniadaniem; blisko Tower Bridge i metra."),
H("hub-clerk","UK","hub London Clerkenwell","Farringdon · ok. 600 m",8.3,2123,2505,"gb/hub-london-clerkenwell","Praktyczna baza w okolicy Farringdon, kompaktowe pokoje."),
H("citadines","UK","Citadines Barbican","Farringdon · ok. 500 m",8.5,2202,2882,"gb/citadinesbarbican","Dobra ocena i dogodna komunikacja w City; sprawdź wyposażenie wybranego pokoju."),
H("ruby","UK","Ruby Stella Hotel London","Clerkenwell",8.6,2476,3241,null,"Stylowy hotel z wyższej półki, blisko Farringdon."),
H("motel","UK","Motel One London Tower Hill","Tower Hill · ok. 700 m od Liverpool St",8.6,2105,2759,null,"Dobry standard i krótki spacer do Tower of London."),
H("pointshore","UK","Point A London Shoreditch","Shoreditch · ok. 600 m od Liverpool St",7.8,1505,1922,null,"Najniższa cena w rozszerzonej liście Londynu; najtańszy pokój bez okna."),
H("marina","MT","Sliema Marina Hotel","Sliema · Tigné Seafront",8.2,963,1276,"mt/the-marina","Ekonomicznie, przy promenadzie i promie do Valletty. Najtańszy pokój ekonomiczny."),
H("1926","MT","1926 Le Soleil Hotel & Spa","Sliema · Thornton Street",8.8,1304,1747,"mt/1926-sliema","Elegancki hotel 4★, SPA i sauna; dobry kompromis ceny i komfortu."),
H("waterfront","MT","Waterfront Hotel","Gżira/Sliema · nad zatoką",9.4,1614,1969,"mt/the-waterfront","Hotel 4★, najwyższa ocena zestawienia; kryty basen. Widok z pokoju nie jest gwarantowany."),
H("piazza","MT","HPM Pjazza Merkanti Boutique Living","Valletta · stare miasto",8.8,null,2299,"mt/pjazza-merkanti-suites","Butikowe wnętrza w zabytkowej stolicy, opcja romantyczna."),
H("courtyard","MT","Courtyard by Marriott Sliema","Sliema",9.3,1525,1969,"mt/courtyard-by-marriott-sliema","Hotel 4★ z wysoką oceną i strefą wellness."),
H("howard","MT","Howard Hotel","Sliema",8.1,null,976,null,"Ekonomiczny wariant ze śniadaniem."),
H("todd","MT","Mr Todd Hotel","Sliema",8.5,null,1126,null,"Wyszukana oferta ze śniadaniem dotyczyła dwóch łóżek pojedynczych."),
H("amery","MT","Amery House","Sliema",9.0,null,1521,null,"Butikowa alternatywa ze śniadaniem i wysoką oceną."),
H("centrics","MT","Sliema Centric Hotel","Sliema",null,958,1582,null,"Oferta bez śniadań: deluxe z bocznym widokiem na morze. Pakiety mogą dotyczyć różnych pokoi; oceny nie potwierdzono."),
H("saintpaul","MT","66 Saint Paul's & Spa","Valletta · stare miasto",9.1,null,3077,"mt/66-st-paul-39-s","Butikowy hotel premium z ofertą deluxe ze śniadaniem.")
];
const PLN=n=>n.toLocaleString("pl-PL",{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})+" zł";
const dec=n=>n===null?"—":n.toLocaleString("pl-PL",{minimumFractionDigits:1,maximumFractionDigits:1});
const city=d=>d==="UK"?"Londyn":"Malta";
const bookingDate="checkin=2027-01-06&checkout=2027-01-10&group_adults=2&group_children=0&no_rooms=1&selected_currency=PLN";
const book=h=>h.slug?"https://www.booking.com/hotel/"+h.slug+".pl.html?"+bookingDate:"https://www.booking.com/searchresults.pl.html?ss="+encodeURIComponent(h.name+" "+city(h.dest))+"&"+bookingDate;
const fly=f=>"https://www.kayak.pl/flights/POZ-"+f.follow+"/2027-01-06/2027-01-10/2adults?sort=bestflight_a";
const map=h=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(h.name+" "+(h.dest==="UK"?"London UK":"Malta"));
const V=FLIGHTS.flatMap(f=>HOTELS.filter(h=>h.dest===f.dest).flatMap(h=>["no","yes"].filter(m=>h[m]!==null).map(m=>({id:f.id+"_"+h.id+"_"+m,f,h,m,base:f.price+h[m]}))));

const dayPrices = {6:117.8, 7:117.8, 8:115.8, 9:123.8, 10:119.8};
function parkEstimate(day, mode, mealIncluded) {
  const admission = Math.round(dayPrices[day] * 4.44);
  const road = mode === "car";
  const food = mealIncluded ? 155 : 0;
  const low = road ? 379 : 695, high = road ? 379 : 1195;
  return {admission, food, low, high, min:admission+food+low, max:admission+food+high};
}
function costRange(low, high) {
  return low === high ? PLN(low) : PLN(low).replace(/ zł$/, "") + "–" + PLN(high);
}
function defaultPackage(dest) {
  return V.filter(v => v.h.dest === dest).reduce((a,b) => a.base <= b.base ? a : b);
}
function getChoices() {
  let saved = {};
  try {saved = JSON.parse(localStorage.getItem("winterescape-trips")) || {};} catch {}
  const choices = {day:dayPrices[saved.day] ? Number(saved.day) : 8, mode:saved.mode==="train" ? "train":"car", food:saved.food!==false};
  for (const dest of ["UK","MT"]) {
    choices[dest] = V.find(v=>v.h.dest===dest && v.id===saved[dest])?.id || defaultPackage(dest).id;
    const value = Number(saved["extra"+dest]);
    choices["extra"+dest] = Number.isFinite(value) ? Math.min(100000, Math.max(0,value)) : 0;
  }
  return choices;
}
function rememberChoices(patch) {
  const choices = Object.assign(getChoices(), patch);
  try {localStorage.setItem("winterescape-trips", JSON.stringify(choices));} catch {}
  return choices;
}
