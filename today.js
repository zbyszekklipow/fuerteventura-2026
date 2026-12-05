'use strict';
const tripToday=(()=>{
 const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Atlantic/Canary',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const times={
  1:[['09:30','Odbiór samochodu','cicar'],['10:00','Oasis Wildlife','zoo'],['15:30','Spacer w La Lajita','laj'],['16:30','Opcja A: La Pared i zachód słońca','par'],['19:00','Opcja B: procesja zamiast zachodu','laj']],
  2:[['09:00','Promenada w Morro Jable','mor'],['11:30','Dojazd od FV‑2 do Playa de la Barca','sotpark'],['12:15','Dojście do laguny Sotavento','sot'],['15:30','Spacer do Playa Esmeralda','esm']],
  3:[['09:40','Latarnia Faro del Tostón','faro'],['10:40','Playa de la Concha','concha'],['11:40','El Cotillo','cot'],['13:10','Początek szlaku Calderón Hondo','calpark'],['15:40','Wydmy Corralejo','dun']],
  4:[['09:20','Parking przy porcie Corralejo','port'],['09:40','Dojście do terminala Nortour','pier'],['10:00','Planowany rejs na Lobos','lobpier'],['14:20','Planowany prom z Lobos','lobpier'],['15:15','Opcjonalnie: spacer do Punta Elena','pop']],
  5:[['09:00','Punkt widokowy Guise y Ayose','gui'],['09:25','Betancuria','bet'],['11:10','Parking przy wjeździe do Ajuy','aju'],['12:05','Czas ruszyć z Ajuy do Costa Calma','cicar'],['13:15','Planowany zwrot samochodu','cicar']]
 };
 const priorities={
  1:'Odbiór CICAR o 09:30. Uzgodnijcie wcześniejszy sobotni zwrot auta.',
  2:'Prognozowane maksimum laguny o 13:31. Dojazd od Playa de la Barca.',
  3:'Calderón Hondo: od asfaltu pieszo. Nie kierujcie auta pod krater.',
  4:'Sprawdźcie bilety, pozwolenie i warunki na morzu. Powrót 14:20 w obu wariantach.',
  5:'Wyjedźcie z Ajuy najpóźniej o 12:05. Cel: CICAR około 13:15, po uzgodnieniu.',
  6:'Bez wynajętego auta. Cofete tylko z potwierdzonym osobnym transportem.'
 };
 const travelStart='2026-12-07',travelEnd='2026-12-14';
 const verbs={drive:'Otwórz dojazd ↗',walk:'Otwórz dojście ↗',ferry:'Sprawdź prom ↗',tour:'Sprawdź transport ↗'};
 function model(now=new Date()){
  const parts=Object.fromEntries(clock.formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
  const date=parts.year+'-'+parts.month+'-'+parts.day, time=parts.hour+':'+parts.minute;
  const d=days.find(x=>x.date===date);
  if(!d){
   if(date<travelStart)return {kind:'ready',title:'Przed wyjazdem',detail:'Wylot 7 grudnia. Pierwszy punkt zwiedzania: odbiór auta 8.12 o 09:30.',url:'#dzien-1',action:'Otwórz pierwszy dzień'};
   if(date===travelStart||date===travelEnd)return {kind:'travel',title:date===travelStart?'Dziś wylot na wyspę':'Dziś powrót',detail:'Godzinę lotu i transferu sprawdźcie w Strefie Klienta ITAKI oraz u przewoźnika.',url:'#info',action:'Informacje o podróży'};
   return {kind:'archive',title:'Wasz plan Fuerteventury',detail:'Zobaczcie przebieg wyjazdu albo wróćcie do wspomnień i zapisanych wydatków.',url:'#plan',action:'Otwórz cały plan'};
  }
  if(d.id===6)return {kind:'day',day:d.id,title:'Cofete albo Costa Calma',detail:priorities[6],url:'#dzien-6',action:'Zobacz oba warianty'};
  if(d.id===4 && time<='11:15')return {kind:'day',day:d.id,title:'Lobos: prom 10:00 albo 11:15',detail:priorities[4],url:'#dzien-4',action:'Zobacz oba warianty'};
  const n=times[d.id]?.find(([t])=>t>=time);
  if(!n)return {kind:'day',day:d.id,title:'Na dziś nie ma już punktów z godziną',detail:'Zobaczcie cały dzień lub zapiszcie, co chcielibyście zapamiętać.',url:'#dzien-'+d.id,action:'Otwórz plan dnia'};
  const [next,title,id]=n;
  return {kind:'point',day:d.id,title,detail:priorities[d.id],time:next,place:id};
 }
 function body(m){
  const cta=m.place?ext(tripMap.go(m.place),verbs[tripMap.endpoints[m.place]?.[1]]??'Otwórz punkt ↗','btn small'):`<a class="btn small" href="${esc(m.url)}">${esc(m.action)} →</a>`;
  return `<div class="today-main"><div><div class="eyebrow">DZISIAJ W TRASIE${m.time?' · NASTĘPNY PUNKT PLANU':''}</div><h3>${m.time?`<span>${esc(m.time)}</span> · `:''}${esc(m.title)}</h3><p>${esc(m.detail)}</p></div><div class="actions">${cta}${m.place?`<a class="btn outline small" href="#dzien-${m.day}">Cały dzień</a>`:''}</div></div><p class="fine">Czas Wysp Kanaryjskich. Wyświetlamy harmonogram, nie śledzimy lokalizacji.</p>`;
 }
 const panel=()=>`<section class="panel today-panel" id="trip-today">${body(model())}</section>`;
 function repaint(){const e=document.getElementById('trip-today');if(e&&!e.contains(document.activeElement))e.innerHTML=body(model());}
 setInterval(()=>{if(!document.hidden)repaint()},60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)repaint()});
 return {panel,model};
})();
