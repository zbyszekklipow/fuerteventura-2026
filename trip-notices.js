'use strict';
const tripNotices=(()=>{
 const events=[
  {days:[1],when:'8.12 · 18:00–19:00',kind:'Święto / wydarzenie',title:'Inmaculada Concepción · La Lajita',body:'8 grudnia jest dniem wolnym na Wyspach Kanaryjskich. W La Lajita: msza 18:00, procesja 19:00. Zoo i La Pared zostają w planie; procesja jest opcją zamienną na wieczór. Możliwy tłok w centrum, bez potwierdzonych zamknięć ulic.',url:'https://www.pajara.es/la-lajita-ultima-los-preparativos-para-celebrar-las-fiestas-en-honor-a-nuestra-senora-de-la-inmaculada-concepcion/',label:'Program gminy Pájara'},
  {days:[3,4],when:'10.12 · 17:00 / 11.12 · 16:00',kind:'Opcjonalnie',title:'Jarmark w La Oliva',body:'Plaza de la Iglesia w miejscowości La Oliva, nie w Corralejo. Najlepiej 10.12 po wydmach, jeśli macie zapas czasu. Nie jest częścią podstawowej trasy.',url:'https://laoliva.es/noticias/5381',label:'Program gminy La Oliva'},
  {days:[4],when:'11.12 · 10:00 lub 11:15 / 14:20',kind:'Sprawdź przed wyjazdem',title:'Prom na Lobos',body:'Powrót o 14:20 w obu wariantach. To godziny w rozkładzie Nortour, nie potwierdzenie rezerwacji. Odprawcie się najpóźniej 10 minut przed rejsem; sprawdźcie bilety, pozwolenie i komunikaty pogodowe. Plan B: Corralejo i Punta Elena.',url:'https://navieranortour.com/en/ferry-isla-de-lobos/',label:'Rozkład i status u przewoźnika'},
  {days:[5],when:'12.12 · od 08:30',kind:'Wydarzenie / możliwy ruch',title:'Maraton Corralejo i Grandes Playas',body:'Możliwy większy ruch na północy. Zostawcie sobotnią trasę przez Betancurię i Ajuy oraz zapas na zwrot auta. Nie zakładamy zamknięcia żadnej konkretnej drogi.',url:'https://laoliva.es/noticias/5380',label:'Komunikat gminy La Oliva'},
  {days:[],when:'7 i 14.12 · dni podróży',kind:'Sprawdź status lotu',title:'Strajk SAERCO obejmuje Fuerteventurę',body:'Hiszpańskie ministerstwo uwzględnia lotnisko FUE w grudniowym rozporządzeniu o usługach minimalnych. To nie jest potwierdzenie opóźnienia Waszego lotu. Sprawdźcie status lotu i transfer w dniu wylotu.',url:'https://cdn.transportes.gob.es/portal-web-transportes/aereo/huelga-servicios-minimos/56_26-12-01--resolucion_huelga_saerco_vi.pdf',label:'Rozporządzenie ministerstwa'}
 ];
 const official=[
  ['AEMET · ostrzeżenia','https://www.aemet.es/es/eltiempo/prediccion/avisos'],
  ['DGT · ruch i utrudnienia','https://etraffic.dgt.es/etrafficWEB/'],
  ['Aena · status lotów','https://www.aena.es/es/infovuelos.html'],
  ['TIADHE · autobus 111','https://tiadhe.com/en/line-111/']
 ];
 const markup=e=>`<article class="local-note"><div class="eyebrow">${esc(e.when)} · ${esc(e.kind)}</div><h4>${esc(e.title)}</h4><p>${esc(e.body)}</p>${ext(e.url,e.label+' ↗','leg-link')}</article>`;
 const day=id=>{const rows=events.filter(e=>e.days.includes(id));return rows.length?`<section class="panel local-panel"><h3>Warto wiedzieć tego dnia</h3>${rows.map(markup).join('')}</section>`:''};
 const page=()=>`<section class="panel local-panel" id="warunki"><div class="eyebrow">ŹRÓDŁA OFICJALNE · 4.12.2026</div><h3>Święta, wydarzenia i utrudnienia</h3><p class="fine">Wydarzenia sprawdzone przed wyjazdem. Prognoza odświeża się w aplikacji, ale status drogi, lotu i rejsu sprawdź w źródłach w dniu podróży.</p><div class="links">${official.map(([n,u])=>ext(u,n+' ↗')).join('')}</div>${events.map(markup).join('')}</section>`;
 return {page,day};
})();
