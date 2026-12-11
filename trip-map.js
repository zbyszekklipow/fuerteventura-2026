'use strict';
// Google Maps resolves exact named POIs when we do not have a verified entrance pin.
// Coordinates on the map for named searches are labelled as area markers.
const tripMap = (() => {
  const officialHondoTrail='https://mapas.fuerteventuraturismo.es/es/fuerteventura-turismo/resource/sl-fv-2-lajares-calderon-hondo';
  const arcoFootGuide='https://www3.gobiernodecanarias.org/medusa/ecoescuela/recursosdigitales/files/formidable/6/cd-04-0000016-recorrido-fuerteventura.pdf#page=10';
  const officialPenitas='https://mapas.fuerteventuraturismo.es/es/fuerteventura-turismo/resource/sl-fv-27-vega-de-rio-palmas-presa-de-las-penitas';
  const sources={
    cicar: 'https://www.cicar.com/ES/action/officeView/Costa-Calma',
    sot: 'https://www.rene-egli.com/es/windsurfing/ubicacion-y-clima/ubicacion/',
    cal: 'https://www.visitfuerteventura.com/senderismo/fuerteventura/calderon-hondo/',
    port: 'https://puertoscanarios.es/project/corralejo/',
    pier: 'https://navieranortour.com/en/preguntas-frecuentes/',
    lobster: 'https://www.visitfuerteventura.com/sites/default/files/resources/resource_files/sendero_lobos.pdf',
    pop: 'https://www.visitfuerteventura.com/experiencias/una-playa-cubierta-de-palomitas-realidad-o-ficcion/',
    aju: 'https://www.visitfuerteventura.com/rutas-gastronomicas/ruta-marina-y-de-refresco/'
  };
  const endpoints = {
    h: ['001 Higos Beach Boutique, Baja de los Erizos 2, Costa Calma','drive','Baza w Costa Calma.'],
    cicar:['28.158996,-14.228523','drive','Pinezka biura CICAR w C.C. Bahía Calma.',sources.cicar,true],
    zoo:['Oasis Wildlife Fuerteventura Parking, La Lajita','drive','Bezpłatny parking przy wejściu według operatora.'],
    laj:['La Lajita, Fuerteventura','drive','Zaparkuj w dozwolonym miejscu, dalej spacer.'],
    par:['Aparcamiento Playa del Viejo Rey, La Pared, Fuerteventura','drive','Użyj asfaltu do La Pared. Jeśli na mapie ostatni odcinek jest nieutwardzony, zaparkuj przy asfalcie i idź pieszo.'],
    mor:['Aparcamiento Playa del Matorral, Morro Jable','drive','Parking przy promenadzie; wypatruj oznaczeń.'],
    light:['Faro de Morro Jable, Fuerteventura','walk','Dojście promenadą, nie pod samą latarnię autem.'],
    sotpark:['Paradisus by Meliá Fuerteventura, Playa de la Barca','drive','Punkt orientacyjny z FV-2. Korzystaj tylko z oznaczonego parkingu lub publicznej zatoki; nie wjeżdżaj na teren hotelu bez zgody.',sources.sot],
    sot:['Centro René Egli, Playa de la Barca, Fuerteventura','walk','Ostatni odcinek do laguny pieszo, od okolicy Paradisus.',sources.sot],
    esm:['Playa Esmeralda, Costa Calma','walk','Spacer z bazy; gdy zejście jest niedostępne, zawróć, zamiast schodzić po skale.'],
    tindayaVillage:['Ermita de Nuestra Señora de la Caridad, Tindaya','drive','Widok na górę z wioski, bez podejścia na szczyt.'],
    lajaresField:['Campo Municipal de Fútbol de Lajares','drive','Okolica postoju przy boisku; dalej pieszo Calle Majanicho i oznakowanym szlakiem.'],
    coloradaBase:['Montaña Colorada, Lajares','walk','Pinezka poglądowa. Przejście u podnóża, nie wejście na szczyt.',officialHondoTrail,false,officialHondoTrail],
    corralejoCity:['Avenida Juan Carlos I, Corralejo','drive','Punkt orientacyjny dojazdu do miasta, nie oznaczenie użytego miejsca parkingowego.'],
    popCity:['Popcorn Beach, C. del Viejo 2, Corralejo, Las Palmas','walk','Miejska plaża przy Calle del Viejo 2, nie Bajo de la Burra.'],
    faro:['Faro del Tostón, El Cotillo','drive','Trzymaj się asfaltowej drogi od El Cotillo. Nie jedź skrótem przez szuter.'],
    concha:['Aparcamiento Playa de La Concha, El Cotillo','drive','Parking przy plaży, nie wjazd na piasek.'],
    cot:['Puerto de El Cotillo, Fuerteventura','drive','Zostaw auto legalnie na ulicy, spacer do starego portu.'],
    calpark:['28.689217,-13.931518','drive','Początek dojścia przy Calle Majanicho. Tylko dozwolony postój; jeśli brak miejsca, wróć do Lajares.',sources.cal,true],
    cal:['Calderón Hondo, Lajares','walk','Idź oznakowaną ścieżką, nie jedź autem pod krater.',sources.cal],
    dun:['Playa del Moro, FV-1, Corralejo','drive','Wybierz wyznaczoną zatokę przy FV-1, w zgodzie z aktualnym oznakowaniem.'],
    port:['Aparcamiento Puerto de Corralejo, Corralejo','drive','Cel samochodowy: parking portu, nie terminal promu.',sources.port],
    pier:['Naviera Nortour, Muelle de Corralejo','walk','Terminalu szukaj przy Muelle de Corralejo, naprzeciw baru Lonja; sprawdź wskazówki przewoźnika.',sources.pier],
    lobpier:['Muelle de Isla de Lobos','ferry','Po przypłynięciu przesiadka na spacer.',sources.lobster],
    lob:['El Puertito, Isla de Lobos','walk','Z przystani idź w prawo; powrót ze sporym zapasem na prom.',sources.lobster],
    lagunitas:['Las Lagunitas, Islote de Lobos','walk','Odcinek pieszy po wschodniej stronie wyspy.',sources.lobster],
    martino:['Faro de Punta Martiño, Islote de Lobos','walk','Latarnia na północy wyspy, punkt zwrotny pętli.',sources.lobster],
    hotelBeach:['Playa de Costa Calma, Fuerteventura','walk','Orientacyjna okolica hotelu, nie dokładne miejsce kąpieli.','https://www.visitfuerteventura.com/pl/plaze/fuerteventura/plaza-costa-calma/'],
    lc:['Playa de la Concha, Isla de Lobos','walk','Od przystani w lewo; wybierz oznaczoną ścieżkę.',sources.lobster],
    lv:['Montaña La Caldera, Isla de Lobos','walk','Punkt opcjonalny. Omiń przy silnym wietrze lub gdy brakuje czasu.',sources.lobster],
    pop:['Rocky Point, Punta Elena, Corralejo','walk','Popcornowe kamyki można zobaczyć także tu. Bez jazdy szutrem do Bajo de la Burra.',sources.pop],
    gui:['Mirador de Guise y Ayose, Betancuria','drive','Postój wyłącznie w zatoce widokowej przy FV-30.'],
    bet:['Parking de Betancuria, Calle Roberto Roldán 20, Betancuria','drive','Wybierz legalne miejsce na asfaltowej części parkingu; dalej pieszo.','https://www.aytobetancuria.org/mejoras-en-el-entorno-del-parking-municipal-de-betancuria-y-varias-calles-del-municipio/'],
    pen:['Mirador del Risco de las Peñas, Fuerteventura','drive','Oznaczona zatoka przy FV-30, tylko bezpieczny postój na asfalcie.'],
    sica:['Aparcamiento Mirador Astronómico de Sicasumbre, FV-605, Fuerteventura','drive','Postój przy FV-605, dalej dojście pieszo na punkt widokowy.'],
    tisc:['Centro de Interpretación de Los Molinos, Tiscamanita','drive','Punkt orientacyjny przy tradycyjnym wiatraku w Tiscamanicie.','https://museosfuerteventura.com/museos/tiscamanita-los-molinos/'],
    paj:['Pájara, Fuerteventura','drive','Punkt orientacyjny w miejscowości. Jeśli planujesz postój, parkuj zgodnie ze znakami.'],
    aju:['Calle El Mero, Ajuy, Fuerteventura','drive','Punkt orientacyjny przy asfaltowej ulicy, nie parking. Tylko dozwolony postój na asfalcie; bez piaszczystych placów i stanowisk autobusowych.','https://www.pajara.es/finalizada-la-primera-fase-del-proyecto-de-asfaltado-de-vias-urbanas-y-caminos-rurales-en-el-municipio-de-pajara/'],
    vega:['Iglesia de Nuestra Señora de la Peña, Vega de Río Palmas','drive','Punkt orientacyjny w miejscowości. Parkuj legalnie na asfaltowej ulicy, dalej pieszo.',officialPenitas],
    naturaleza:['Casa Naturaleza, Vega de Río Palmas','walk','Punkt na trasie pieszej, nie wskazanie miejsca do parkowania.',officialPenitas,false,officialPenitas],
    arco:['Arco de las Peñitas, Fuerteventura','walk','Opcjonalne podejście po skałach od kapliczki. Tylko przy bezpiecznych warunkach; nie kieruj auta do łuku.',arcoFootGuide,false,arcoFootGuide],
    malpaso:['Ermita de Malpaso, Barranco de Las Peñitas','walk','Biała kapliczka za zaporą; tylko pieszo, szlakiem, nie przez gruntowy parking.',officialPenitas,false,officialPenitas],
    ajucave:['Cuevas de Ajuy, Fuerteventura','walk','Szlak od plaży, około 15–20 min w jedną stronę. Odpuść przy zamknięciu lub niebezpiecznych warunkach.',sources.aju],
    cof:['Playa de Cofete, Fuerteventura','tour','Tylko potwierdzony transport 4×4 lub autobus 111 z Morro Jable. Nie używaj auta CICAR.'],
    mir:['Mirador de Cofete, Fuerteventura','tour','Punkt w ramach wycieczki, nie dojazd własnym autem.'],
    vil:['Villa Winter, Cofete','tour','Sprawdź, czy operator przewiduje wejście, czy tylko widok z zewnątrz.']
  };
  const dayLegs={
    1:[['drive',['h','cicar','zoo'],'CICAR → parking Oasis Wildlife'],['drive',['zoo','laj','par'],'La Lajita → La Pared'],['drive',['par','h'],'Powrót do bazy']],
    2:[['drive',['h','mor'],'Parking przy promenadzie Morro Jable'],['walk',['mor','light'],'Promenada → latarnia'],['drive',['mor','sotpark'],'FV-2 → dostęp do laguny'],['walk',['sotpark','sot'],'Dojście do laguny'],['drive',['sotpark','sica'],'Z Playa de la Barca do Sicasumbre'],['drive',['sica','paj','tisc'],'Pájara → wiatrak w Tiscamanicie'],['drive',['tisc','h'],'Powrót do Costa Calma']],
    3:[['drive',['h','tindayaVillage','lajaresField'],'Costa Calma → Tindaya → postój w Lajares'],['walk',['lajaresField','coloradaBase','cal'],'Szlak SL-FV 2: podnóże Montaña Colorada → Calderón Hondo → powrót do auta',officialHondoTrail],['drive',['lajaresField','corralejoCity'],'Lajares → Corralejo'],['walk',['corralejoCity','popCity'],'Dojście do miejskiej Popcorn Beach'],['drive',['corralejoCity','dun','h'],'Wydmy Corralejo → Costa Calma']],
    4:[['drive',['h','port'],'Costa Calma → port w Corralejo'],['ferry',['pier','lobpier'],'11:15 · prom z Corralejo na Lobos'],['walk',['lobpier','lob','lagunitas','martino','lc','lobpier'],'Pętla piesza: przystań → El Puertito → Las Lagunitas → latarnia → Playa de la Concha → przystań',sources.lobster],['ferry',['lobpier','pier'],'14:20 · prom z Lobos do Corralejo'],['drive',['port','h'],'Prosto do hotelu w Costa Calma'],['walk',['h','hotelBeach'],'Dojście na pobliską plażę (obszar)']],
    5:[['drive',['h','paj','aju'],'Costa Calma → FV-605 → FV-621 → asfaltowa ulica w Ajuy'],['walk',['aju','ajucave'],'Plaża → klify i jaskinie, jeśli dojście otwarte','https://www.visitfuerteventura.com/espacios-naturales/fuerteventura/monumento-natural-de-ajuy/'],['drive',['aju','paj','pen','vega'],'Ajuy → Risco de las Peñas → postój w Vega'],['walk',['vega','naturaleza','malpaso'],'Vega → Casa Naturaleza → zapora i kapliczka Malpaso',officialPenitas],['walk',['malpaso','arco'],'Opcjonalnie: od kapliczki do Arco i z powrotem (+60–90 min)',arcoFootGuide],['walk',['malpaso','vega'],'Powrót pieszo do auta w Vega',officialPenitas],['drive',['vega','bet','gui'],'Betancuria → Guise y Ayose'],['drive',['gui','paj','h'],'Powrót głównymi drogami przez Pájarę do hotelu']],
    6:[['tour',['h','mir','vil','cof'],'Cofete z osobnym transportem'],['walk',['h','esm'],'Plan B: Esmeralda pieszo']]
  };
  const modes={drive:'Auto',walk:'Pieszo',ferry:'Prom',tour:'4×4 / autobus'};
  const modeColor={drive:'#086f6e',walk:'#a54b25',ferry:'#22589b',tour:'#76478e'};
  const target=id=>endpoints[id]?.[0]??places[id]?.[0]??id;
  const search=id=>'https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:target(id)});
  function directions(ids,mode){
    if(mode==='ferry')return links.lobos;
    if(mode==='tour')return links.cofeteTour;
    const query=new URLSearchParams({api:'1',origin:target(ids[0]),destination:target(ids.at(-1)),travelmode:mode==='walk'?'walking':'driving'});
    if(ids.length>2)query.set('waypoints',ids.slice(1,-1).map(target).join('|'));
    return 'https://www.google.com/maps/dir/?'+query;
  }
  const go=id=>{
    if(endpoints[id]?.[5])return endpoints[id][5];
    const mode=endpoints[id]?.[1]??'walk';
    if(mode==='tour'||mode==='ferry')return directions([id],mode);
    return 'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',destination:target(id),travelmode:mode==='walk'?'walking':'driving',dir_action:'navigate'});
  };
  const legHtml=d=>`<ol class="legs">${(dayLegs[d]??[]).map(([m,ids,t,url])=>`<li><span class="mode ${m}">${modes[m]}</span><span>${esc(t)}</span>${ext(url??directions(ids,m),url?'Mapa szlaku ↗':m==='tour'||m==='ferry'?'Sprawdź ↗':'Otwórz ↗','leg-link')}</li>`).join('')}</ol>`;
  let map=null,tileLayer=null,baseError=false;
  function reset(){if(map){map.remove();map=null;tileLayer=null}}
  function idsByDay(id){
    const show=id?[days[id-1]]:days;
    return [...new Set(show.flatMap(d=>[...d.stops.map(x=>x[0]),...(dayLegs[d.id]??[]).flatMap(x=>x[1])]))].filter(k=>places[k]&&endpoints[k]);
  }
  function fit(id,zoom){
    if(!map)return;
    const coords=idsByDay(id).map(k=>places[k].slice(1,3));
    map.fitBounds(coords,{padding:[22,24],maxZoom:zoom});
  }
  function init(id){
    reset();
    const el=document.getElementById('leaf-map');
    const status=document.getElementById('map-status');
    if(!el)return;
    if(!window.L){if(status)status.textContent='Mapa ulic niedostępna. Korzystaj z listy punktów i linków poniżej.';return;}
    map=L.map(el,{scrollWheelZoom:false,keyboard:true,attributionControl:true,maxZoom:18});
    map.attributionControl.setPrefix(false);
    baseError=false;
    const msg=text=>{if(status)status.textContent=text};
    const drawTiles=()=>{
      if(!map || tileLayer) return;
      tileLayer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxNativeZoom:19,maxZoom:18,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
      tileLayer.on('tileerror',()=>{if(!baseError){baseError=true;msg('Nie udało się wczytać części mapy ulic. Pinezki i lista punktów nadal działają.')}});
      tileLayer.on('tileload',()=>{if(!baseError)msg('Pinezki obszaru są przybliżone. Przyciski otwierają nazwany parking, wejście lub terminal.')});
    };
    if(navigator.onLine!==false)drawTiles();else msg('Offline: widoczne pinezki i lista. Mapa ulic oraz nawigacja mogą wymagać internetu.');
    map.setView([28.40,-14.14],9);
    for(const k of idsByDay(id)){
      const p=places[k],e=endpoints[k],m=e[1];
      const icon=L.divIcon({className:'trip-pin',html:`<span style="--pin:${modeColor[m]}">${{drive:'A',walk:'P',ferry:'~',tour:'4'}[m]}</span>`,iconSize:[30,30],iconAnchor:[15,15],popupAnchor:[0,-14]});
      L.marker(p.slice(1,3),{icon,title:p[0],alt:p[0],keyboard:true,riseOnHover:true}).bindPopup(`<strong>${esc(p[0])}</strong><br><span>${esc(e[2])}</span><br>${ext(go(k),m==='ferry'||m==='tour'?'Sprawdź transport ↗':'Nawiguj ↗')}${e[3]?' · '+ext(e[3],'Źródło ↗'):''}`).addTo(map);
    }
    fit(id,13);
    requestAnimationFrame(()=>{if(map){map.invalidateSize();fit(id,13)}});
  }
  function page(id){
    const html=pageHead('Roadbook / dojazd','Mapa wyspy','Wybierz dzień albo dotknij pinezki. Nawigacja prowadzi do parkingu lub początku dojścia, a nie do środka atrakcji.')+
      `<nav class="date-switch" aria-label="Zakres mapy">${[0,...days.map(d=>d.id)].map(x=>`<a class="${x===id?'active':''}" href="#mapa${x?'-'+x:''}" ${x===id?'aria-current="page"':''}>${x?('0'+x):'Cała wyspa'}</a>`).join('')}</nav>
      ${googleTripPreview.panel(id)}<div class="eyebrow route-map-label">MAPA PUNKTÓW PLANU / OPENSTREETMAP</div><section class="map-frame"><div id="leaf-map" role="region" aria-label="Interaktywna mapa Fuerteventury"></div><p id="map-status" class="fine" aria-live="polite">Wczytywanie mapy ulic. Lista punktów poniżej działa także bez niej.</p></section>
      <div class="legend-modes">${Object.keys(modes).map(m=>`<span class="mode ${m}">${modes[m]}</span>`).join('')}</div>
      ${id?`<section class="panel"><div class="eyebrow">JAK DOTRZEĆ</div><h3>${esc(days[id-1].title)}</h3>${legHtml(id)}</section>`:''}
      <section class="panel"><div class="eyebrow">PARKINGI / DOJŚCIA / TERMINALE</div><h3>Punkty na mapie</h3><div class="map-destinations">${idsByDay(id).map(k=>{const e=endpoints[k];return `<article><div><span class="mode ${e[1]}">${modes[e[1]]}</span><h4>${esc(places[k][0])}</h4><p>${esc(e[2])}</p></div><div class="actions">${ext(go(k),e[1]==='tour'||e[1]==='ferry'?'Połączenie ↗':'Nawiguj ↗','btn outline small')}${e[3]?ext(e[3],'Źródło ↗','leg-link'):''}</div></article>`}).join('')}</div></section>
      <p class="fine">Nie ma automatycznej gwarancji asfaltu. Jeżeli mapa prowadzi na grunt lub przez zamknięty wjazd, przerwij dojazd i kieruj się oznakowaniem. W Mapach Google pobierz wyspę offline przed wyjazdem; trasy piesze mogą wtedy wymagać sieci.</p>`;
    return html;
  }
  return {page,init,reset,go,search,legHtml,endpoints,modes,dayLegs,sources};
})();
