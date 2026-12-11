'use strict';
const tripToday=(()=>{
 const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Atlantic/Canary',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const times={
  1:[['09:30','Odbiór samochodu','cicar'],['10:00','Oasis Wildlife','zoo'],['15:30','Spacer w La Lajita','laj'],['16:30','Opcja A: La Pared i zachód słońca','par'],['19:00','Opcja B: procesja zamiast zachodu','laj']],
  5:[['08:15','Wyjazd z hotelu','h'],['09:15','Ajuy · punkt orientacyjny przy Calle El Mero','aju'],['11:10','Mirador Risco de las Peñas','pen'],['11:45','Vega de Río Palmas · start do Las Peñitas','vega'],['14:15','Parking miejski w Betancurii','bet'],['15:45','Guise y Ayose','gui'],['16:05','Powrót do hotelu','h']]
 };
 const priorities={
  1:'Odbiór CICAR o 09:30. Uzgodnijcie wcześniejszy sobotni zwrot auta.',
  5:'Priorytet: Las Peñitas i kapliczka. Arco po kapliczce tylko przy bezpiecznym dojściu. Jaskinie i panoramy zależą od warunków.',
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
  if(d.completed)return {kind:'day',day:d.id,title:'Tak minął dzień',detail:d.summary,url:'#dzien-'+d.id,action:'Zobacz przebieg dnia'};
  if(d.id===6)return {kind:'day',day:d.id,title:'Cofete albo Costa Calma',detail:priorities[6],url:'#dzien-6',action:'Zobacz oba warianty'};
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
