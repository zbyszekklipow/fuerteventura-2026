
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initial={checked:{},visited:{},favorites:{},expenses:[],notes:{},budget:450};
function migrateState(){
  let out={...initial};
  try{
    const v4=localStorage.getItem('beyond-coast-v4');
    if(v4) return {...out,...JSON.parse(v4)};
    const prev=localStorage.getItem('beyond-coast-v3');
    if(prev){ out={...out,...JSON.parse(prev)}; localStorage.setItem('beyond-coast-v4',JSON.stringify(out)); }
  }catch(e){}
  return out;
}
let state=migrateState();
let storageOK=true;
function save(){try{localStorage.setItem('beyond-coast-v4',JSON.stringify(state));return true}catch(e){storageOK=false;toast('Nie udało się zapisać danych na urządzeniu.');return false}}
function toast(t){const old=$('.toast');if(old)old.remove();const n=document.createElement('div');n.className='toast';n.setAttribute('role','status');n.textContent=t;document.body.append(n);setTimeout(()=>n.remove(),2600)}
const money=n=>new Intl.NumberFormat('pl-PL',{style:'currency',currency:'EUR'}).format(n||0);
const mapName=id=>places[id][0]+(id==='h'?'':', Fuerteventura, Spain');
const mapLink=id=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapName(id));
const routeLink=(ids,mode='driving')=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(mapName(ids[0]))+'&destination='+encodeURIComponent(mapName(ids.at(-1)))+'&travelmode='+mode+(ids.length>2?'&waypoints='+ids.slice(1,-1).map(x=>encodeURIComponent(mapName(x))).join('%7C'):'');
const ext=(url,text,cls='')=>`<a ${cls?`class="${cls}"`:''} href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const totalStops=days.reduce((a,d)=>a+d.stops.length,0);
const countVisited=()=>days.reduce((a,d)=>a+d.stops.filter((_,i)=>state.visited[`${d.id}-${i}`]).length,0);
const expTotal=()=>state.expenses.reduce((a,x)=>a+Number(x.amount||0),0);
const dayLabel=d=>`${d.weekday} · ${String(d.id+7).padStart(2,'0')}.12`;
const localDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Atlantic/Canary',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dayNow=()=>days.find(d=>d.date===localDate());
const countdown=()=>{const n=Math.round((Date.parse('2026-12-08T00:00:00Z')-Date.parse(localDate()+'T00:00:00Z'))/86400000);return n>0?`${n} dni do road tripu`:dayNow()?`Dzień ${dayNow().id} z 6`:'Wasz road trip po Fuerteventurze'};
function render(){
  const hash=(location.hash||'#start').replace(/^#/,'');
  document.querySelectorAll('.dock a').forEach(a=>a.classList.toggle('active',a.dataset.tab===hash|| (hash.startsWith('dzien-')&&a.dataset.tab==='plan')));
  const app=$('#app');
  const m=hash.match(/^dzien-(\d)$/);
  if(m) app.innerHTML=dayPage(+m[1]);
  else if(hash==='plan') app.innerHTML=planPage();
  else if(hash==='mapa') app.innerHTML=mapPage();
  else if(hash==='nasze') app.innerHTML=ourPage();
  else if(hash==='info') app.innerHTML=infoPage();
  else app.innerHTML=startPage();
  app.focus({preventScroll:true});
}
function pageHead(k,h,p){return `<header class="page-head"><div class="eyebrow">${esc(k)}</div><h1>${h}</h1><p class="muted">${p}</p></header>`}
function progressMarkup(done,total){const pct=total?Math.round(done/total*100):0;return `<div class="progress-wrap"><div class="row"><strong>${done}/${total}</strong><span class="fine">${pct}% planu</span></div><div class="progress"><i style="width:${pct}%"></i></div></div>`}
function dayCard(d){const visited=d.stops.filter((_,i)=>state.visited[`${d.id}-${i}`]).length; return `<a class="day-card" href="#dzien-${d.id}"><div class="day-cover" style="background:linear-gradient(135deg, ${d.color}, var(--sea))"><div class="eyebrow" style="color:#ffe9d0">Day 0${d.id}</div><div class="day-meta"><div class="day-number">0${d.id}</div><div class="chip">${dayLabel(d)}</div></div></div><div class="day-body"><h3>${esc(d.title)}</h3><p class="muted">${esc(d.summary)}</p><div class="day-tags"><span>${esc(d.area)}</span><span>${visited}/${d.stops.length} miejsc</span></div></div></a>`; }
function startPage(){
  const current=dayNow()||days[0];
  const highlight=days[1];
  return `
    <section class="hero">
      <img class="hero-media" src="hero-couple.png" alt="Wasze zdjęcie z wyprawy w słonecznym kanionie">
      <div class="hero-content">
        <div class="hero-topline">
          <span class="chip">08–13 grudnia 2026</span>
          <span class="chip">Costa Calma · Higos Beach</span>
          <span class="chip">Klimat: Canary Slow Roadtrip</span>
        </div>
        <div class="eyebrow" style="color:#fff2db">${countdown()}</div>
        <h1>Beyond<br>the Coast.</h1>
        <p>Wasz osobisty przewodnik po Fuerteventurze w bardziej słonecznej, travelowej odsłonie: oceaniczny turkus, piaskowe beże, terracotta, zachody słońca i dużo pozytywnej energii.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#dzien-${current.id}">${dayNow()?'Plan na dziś':'Zaczynamy'} →</a>
          <a class="btn secondary" href="#plan">Cały roadbook</a>
        </div>
        <div class="hero-personal">
          <div class="hero-note"><strong>To jest Wasza aplikacja.</strong><span>Zdjęcie, favicon KZ i styl zostały dopracowane tak, by od razu czuć Fuerteventurę: słońce, pustynne skały, ocean i luz.</span></div>
        </div>
      </div>
    </section>

    <section class="section kpi-grid">
      <div class="kpi"><strong>06</strong><small>dni podróży</small></div>
      <div class="kpi"><strong>~650</strong><small>km trasy</small></div>
      <div class="kpi"><strong>${countVisited()}/${totalStops}</strong><small>odwiedzone miejsca</small></div>
    </section>

    <section class="section story-grid">
      <div class="story-card panel">
        <div class="eyebrow">Klimat aplikacji</div>
        <h2>Travelowy, słoneczny, kanaryjski</h2>
        <p class="muted" style="margin-top:10px">Zaproponowałem klimat butikowego travel guide'a: jasne tła jak piasek, akcenty terracotty jak klify Ajuy, turkus Atlantyku i bardziej emocjonalny, lifestylowy charakter.</p>
        <div class="story-points">
          <div class="point"><strong>Słońce & ocean</strong><span>ciepła kolorystyka i turkusowe akcenty</span></div>
          <div class="point"><strong>Wasze zdjęcie</strong><span>na ekranie startowym i w klimacie wyspy</span></div>
          <div class="point"><strong>KZ favicon</strong><span>bardziej osobisty znak aplikacji</span></div>
          <div class="point"><strong>PWA na iPhone</strong><span>działa jak aplikacja po dodaniu do ekranu</span></div>
        </div>
      </div>
      <div class="story-photo"><img src="couple-original.jpg" alt="Wasze oryginalne zdjęcie"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <div class="eyebrow">Roadbook 01–06</div>
          <h2>Plan podróży</h2>
        </div>
        <a class="muted" href="#plan">Zobacz cały harmonogram →</a>
      </div>
      <div class="day-grid">${days.map(dayCard).join('')}</div>
    </section>

    <section class="section highlight-grid">
      <div class="highlight-card panel">
        <div class="eyebrow">Must see</div>
        <h3>Sotavento</h3>
        <p class="muted">Laguna 9 grudnia to Wasz najbardziej czuły moment planu. Warto być na miejscu przed 12:15.</p>
        <div style="margin-top:14px">${ext(links.tides,'Kalendarz laguny ↗','btn ghost small')}</div>
      </div>
      <div class="highlight-card panel">
        <div class="eyebrow">Dzień 01</div>
        <h3>${esc(days[0].title)}</h3>
        <p class="muted">Najpierw spokojne wejście w wyspę: odbiór auta, zoo, La Lajita i zachód słońca w La Pared.</p>
        <div style="margin-top:14px"><a class="btn ghost small" href="#dzien-1">Otwórz dzień 01</a></div>
      </div>
      <div class="highlight-card panel">
        <div class="eyebrow">Dzień 06</div>
        <h3>${esc(days[5].title)}</h3>
        <p class="muted">Spektakularny finał: Mirador de Cofete, Villa Winter i dzika plaża – bez ryzyka jazdy po szutrze autem z CICAR.</p>
        <div style="margin-top:14px"><a class="btn ghost small" href="#dzien-6">Otwórz dzień 06</a></div>
      </div>
    </section>`;
}
function planPage(){
  return pageHead('Roadbook / całość','Plan wyjazdu','Układ zachowuje wszystkie główne atrakcje i rozkłada energię wyjazdu od spokojnego wejścia w okolice hotelu po wyprawy w dalsze rejony wyspy.')+
  `<div class="notice">Pierwszego dnia odbieracie auto i oswajacie okolicę. Kolejne dni ruszacie coraz śmielej w wyspę, ale bez rezygnowania z żadnej ważnej atrakcji.</div>
   <section class="section day-grid">${days.map(dayCard).join('')}</section>
   <section class="section panel"><h3>Szacowany przebieg</h3><table class="table">${days.map(d=>`<tr><td>${dayLabel(d)}</td><td>${d.area.split(' · ')[1]||d.area}</td></tr>`).join('')}<tr><th>Łącznie</th><th>ok. 595–710 km</th></tr></table><p class="fine" style="margin-top:10px">Odległości i czasy orientacyjne. Rejs, zoo i 4×4 do Cofete nadal wymagają potwierdzenia rezerwacji.</p></section>`;
}
function stopMarkup(day,s,i){ const key=`${day.id}-${i}`; return `<article class="stop"><div class="stop-head"><div class="stop-copy"><small>${esc(s[1])}</small><h3>${esc(s[2])}</h3><p>${esc(s[3])}</p><div class="stop-actions">${ext(mapLink(s[0]),'📍 Mapa miejsca ↗','btn ghost small')}<label class="visited"><input type="checkbox" data-visit="${key}" ${state.visited[key]?'checked':''}>Odwiedzone</label></div></div><button class="star ${state.favorites[key]?'on':''}" data-fav="${key}" aria-label="Ulubione" aria-pressed="${!!state.favorites[key]}">${state.favorites[key]?'♥':'♡'}</button></div></article>`; }
function dayPage(id){ const d=days[id-1]; if(!d) return planPage(); const visited=d.stops.filter((_,i)=>state.visited[`${d.id}-${i}`]).length; const routeButtons=d.id===6?`${ext(routeLink(['h','cicar']),'Zwrot auta ↗','btn primary')}${ext(links.cofeteTour,'Wycieczka 4×4 ↗','btn ghost')}`:d.id===1?`${ext(routeLink(['h','cicar','zoo','laj']),'CICAR, zoo, La Lajita ↗','btn primary')}${ext(routeLink(['laj','par','h']),'La Pared i powrót ↗','btn ghost')}`:d.id===2?`${ext(routeLink(['h','mor','light','ris']),'Plaże południa A ↗','btn primary')}${ext(routeLink(['ris','sot','h']),'Laguna i powrót ↗','btn ghost')}`:d.id===3?`${ext(routeLink(['h','faro','concha','cot']),'Pętla północ A ↗','btn primary')}${ext(routeLink(['cot','cal','dun','h']),'Pętla północ B ↗','btn ghost')}`:d.id===4?`${ext(routeLink(['h','port','h']),'Port Corralejo ↗','btn primary')}${ext(links.lobos,'Prom na Lobos ↗','btn ghost')}`:`${ext(routeLink(['h','gui','bet','pen']),'Góry A ↗','btn primary')}${ext(routeLink(['pen','paj','aju','h']),'Góry B ↗','btn ghost')}`;
  return `
    <a class="back" href="#plan">← Wszystkie dni</a>
    <section class="day-hero">
      ${d.id===1?'<img class="art" src="hero-couple.png" alt="">':`<img class="art" src="art-${(d.id+1)%7}.svg" alt="">`}
      <div class="day-hero-content">
        <div class="eyebrow" style="color:#ffe9d0">Day 0${d.id} / ${dayLabel(d)}</div>
        <h1>${esc(d.title)}</h1>
        <p>${esc(d.summary)}</p>
        <div class="meta-pills"><span>${esc(d.area)}</span><span>🚗 ${esc(d.drive)}</span><span>🚶 ${esc(d.walk)}</span></div>
      </div>
    </section>

    <section class="section">
      <div class="panel">
        <div class="row"><div><div class="eyebrow">Postęp dnia</div><h3 style="margin-top:6px">${visited}/${d.stops.length} odwiedzonych punktów</h3></div><div style="min-width:160px">${progressMarkup(visited,d.stops.length)}</div></div>
      </div>
    </section>

    <section class="section panel">
      <div class="eyebrow">Nawigacja</div>
      <div class="hero-actions" style="margin-top:12px">${routeButtons}<a class="btn ghost" href="#mapa">Mapa wyspy</a></div>
      <div class="route-tip" style="margin-top:14px"><div>☀️</div><div><b>Tip na klimat dnia</b><span>${esc(d.note)}</span></div></div>
    </section>

    <section class="split">
      <div class="panel"><div class="eyebrow">Harmonogram</div><h3 style="margin:8px 0 14px">Czas lokalny</h3><div class="timeline">${d.timeline.map(t=>`<div class="time">${esc(t[0])}</div><div class="text">${esc(t[1])}</div>`).join('')}</div></div>
      <div class="panel"><div class="eyebrow">Miejsca</div><h3 style="margin:8px 0 14px">Do odkrycia</h3>${d.stops.map((s,i)=>stopMarkup(d,s,i)).join('')}</div>
    </section>

    ${d.id===4?`<section class="section panel links">${ext(links.lobos,'Nortour – prom ↗')}${ext(links.permit,'LobosPass – zezwolenie ↗')}</section>`:''}
    ${d.id===1?`<section class="section panel links">${ext(links.zoo,'Bilety do zoo ↗')}${ext(links.zoobus,'Oasis Bus ↗')}</section>`:''}
    ${d.id===6?`<section class="section panel links">${ext(links.cofeteTour,'Wycieczka 4×4 ↗')}${ext(links.cofete,'Autobus terenowy 111 ↗')}</section>`:''}

    <section class="section panel"><div class="eyebrow">Wasze notatki</div><h3 style="margin:8px 0 10px">Notatnik dnia</h3><label class="fine" for="note">Zapisuje się lokalnie na tym urządzeniu.</label><textarea id="note" data-note="${d.id}" placeholder="Pomysły, zdjęcia do zrobienia, wspomnienia…">${esc(state.notes[d.id]||'')}</textarea></section>

    <div class="nextprev">${d.id>1?`<a class="btn ghost" href="#dzien-${d.id-1}">← Poprzedni</a>`:''}${d.id<6?`<a class="btn primary" href="#dzien-${d.id+1}">Następny dzień →</a>`:''}</div>`;
}
function mapPage(){
  const colors=days.map(d=>d.color);
  const pts=[['1',26,58,colors[0]],['2',21,65,colors[1]],['3',71,18,colors[2]],['4',74,21,colors[3]],['5',44,36,colors[4]],['6',17,74,colors[5]]];
  return pageHead('Mapa / wyspa','Mapa Fuerteventury','Orientacyjny układ Waszych dni. Kropki nie zastępują nawigacji, ale dobrze pokazują logikę całego planu.')+
  `<section class="panel map-card"><div class="map"><svg viewBox="0 0 100 150" role="img" aria-label="Schemat mapy Fuerteventury"><defs><linearGradient id="islandFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#f6dfbf"/><stop offset="100%" stop-color="#e9c697"/></linearGradient></defs><path d="M42 4c5 2 9 8 11 13 2 6 7 9 12 14 7 7 12 17 13 28 2 15-6 25-10 34-3 8-2 17-5 24-4 10-15 15-25 19-11 5-16 11-16 11s-2-7-7-12c-4-5-10-10-11-19-2-14 9-25 9-36 1-13-5-25-2-38 4-16 19-36 31-38Z" fill="url(#islandFill)" stroke="#dba86d" stroke-width="1.3"/><path d="M33 18c6 4 7 11 7 18m7 10c5 6 7 14 5 22m-8 19c-5 6-13 10-18 16" fill="none" stroke="#e8b97d" stroke-width="1.2" stroke-linecap="round" opacity=".75"/>${pts.map(([n,x,y,c])=>`<a href="#dzien-${n}"><circle cx="${x}" cy="${y}" r="7.2" fill="${c}" opacity=".95"/><text x="${x}" y="${+y+1}" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">${n}</text></a>`).join('')}</svg></div><div class="map-legend">${days.map(d=>`<span><span class="legend-dot" style="background:${d.color}"></span>Dzień 0${d.id} · ${esc(d.title)}</span>`).join('')}</div></section>`;
}
function ourPage(){
  const done=countVisited();
  const pct=Math.round(done/totalStops*100);
  return pageHead('Nasze / wspólne','Wasza przestrzeń','Miejsca zapisane, notatki, budżet i eksport danych na drugi telefon.')+
  `<section class="section panel"><div class="eyebrow">Progress</div><h2 style="margin:8px 0 14px">Podróż pod kontrolą</h2>${progressMarkup(done,totalStops)}<p class="fine" style="margin-top:10px">Dane zapisują się lokalnie na tym urządzeniu. Aby przenieść je na drugi iPhone, użyj eksportu i importu JSON.</p></section>
   <section class="split">
     <div class="panel"><div class="eyebrow">Ulubione miejsca</div><h3 style="margin:8px 0 14px">Zapisane punkty</h3>${favoriteList()}</div>
     <div class="panel"><div class="eyebrow">Budżet</div><div class="row" style="margin:8px 0 10px"><div class="money">${money(expTotal())}</div><div class="fine">z budżetu ${money(Number(state.budget||0))}</div></div><div class="progress"><i style="width:${Math.min(100,Math.round((expTotal()/(Number(state.budget||1)||1))*100))}%"></i></div><form id="expense-form"><div class="field"><label for="expense-name">Za co?</label><input id="expense-name" placeholder="np. lunch, bilety, kawa"></div><div class="field"><label for="expense-amount">Kwota w €</label><input id="expense-amount" inputmode="decimal" placeholder="0.00"></div><button class="btn primary" type="submit">Dodaj wydatek</button></form><div style="margin-top:12px">${expenseList()}</div></div>
   </section>
   <section class="section panel"><div class="eyebrow">Checklist</div><h3 style="margin:8px 0 14px">Przygotowania</h3>${checklist.map((c,i)=>`<label class="visited" style="padding:10px 0;border-bottom:1px solid var(--line)"><input type="checkbox" data-check="${i}" ${state.checked[i]?'checked':''}><span>${esc(c)}</span></label>`).join('')}</section>
   <section class="section panel"><div class="eyebrow">Synchronizacja ręczna</div><h3 style="margin:8px 0 14px">Eksport / import</h3><div class="hero-actions"><button id="export" class="btn ghost" type="button">Eksport JSON</button><button id="import" class="btn ghost" type="button">Import JSON</button><input id="import-file" type="file" accept="application/json,.json" hidden></div><p class="fine" style="margin-top:12px">Eksportuj dane na jednym telefonie i zaimportuj plik na drugim.</p></section>`;
}
function favoriteList(){
  const items=[];
  days.forEach(d=>d.stops.forEach((s,i)=>{const key=`${d.id}-${i}`; if(state.favorites[key]) items.push({day:d.id,title:s[2],id:s[0]})}));
  if(!items.length) return '<div class="empty">Jeszcze nic nie zapisaliście.</div>';
  return `<div class="links">${items.map(x=>`${ext(mapLink(x.id),`Day 0${x.day} · ${esc(x.title)} ↗`)}`).join('')}</div>`;
}
function expenseList(){
  if(!state.expenses.length) return '<div class="empty">Brak zapisanych wydatków.</div>';
  return state.expenses.map((x,i)=>`<div class="expense"><div><strong>${esc(x.name)}</strong><div class="fine">${esc(x.date||'')}</div></div><div><strong>${money(Number(x.amount||0))}</strong></div><button type="button" data-delete="${i}" aria-label="Usuń">×</button></div>`).join('');
}
function infoPage(){
  return pageHead('Info / praktyczne','Informacje praktyczne','Najważniejsze linki, baza wypadowa i szybkie narzędzia przed wyjazdem.')+
  `<section class="split">
      <div class="panel"><div class="eyebrow">Baza</div><h3 style="margin:8px 0 10px">001 Higos Beach Boutique</h3><p class="muted">Costa Calma · Full Board Plus · punkt wypadowy na południu wyspy.</p><div class="links" style="margin-top:10px">${ext(links.hotel,'Hotel ↗')}${ext(links.cicarOffice,'CICAR Costa Calma ↗')}${ext(links.video,'Film inspiracyjny ↗')}</div></div>
      <div class="panel"><div class="eyebrow">Transport & rezerwacje</div><div class="links" style="margin-top:4px">${ext(links.cicar,'CICAR ↗')}${ext(links.lobos,'Prom na Lobos ↗')}${ext(links.permit,'Zezwolenie Lobos ↗')}${ext(links.zoo,'Oasis Wildlife ↗')}${ext(links.cofeteTour,'Wycieczka do Cofete ↗')}</div></div>
    </section>
    <section class="section panel"><div class="eyebrow">Pogoda</div><h3 style="margin:8px 0 10px">Prognoza</h3><p class="muted">Aplikacja może pobrać orientacyjną prognozę z Open-Meteo.</p><div class="hero-actions" style="margin-top:14px"><button id="weather" class="btn ghost" type="button">Pobierz prognozę</button></div><div id="weather-out" class="weather-box fine">Prognoza pojawi się tutaj po pobraniu.</div></section>
    <section class="section panel"><div class="eyebrow">Wersja aplikacji</div><h3 style="margin:8px 0 10px">Beyond the Coast 4.0</h3><p class="muted">Nowa odsłona wizualna z Waszym zdjęciem, faviconem KZ i bardziej kanaryjskim klimatem.</p></section>`;
}
function loadWeather(){
  const out=$('#weather-out'),btn=$('#weather'); if(!out||!btn) return; btn.disabled=true; out.textContent='Pobieranie…';
  fetch('https://api.open-meteo.com/v1/forecast?latitude=28.16&longitude=-14.23&daily=temperature_2m_max,temperature_2m_min,wind_speed_10m_max&timezone=Atlantic%2FCanary&forecast_days=7')
  .then(r=>r.ok?r.json():Promise.reject()).then(j=>{const d=j.daily; out.innerHTML=`<table class="table"><tr><th>Data</th><th>Min / max</th><th>Wiatr max</th></tr>${d.time.map((t,i)=>`<tr><td>${esc(t)}</td><td>${esc(d.temperature_2m_min[i])} / ${esc(d.temperature_2m_max[i])} °C</td><td>${esc(d.wind_speed_10m_max[i])} km/h</td></tr>`).join('')}</table><p class="fine">Źródło: Open-Meteo.</p>`;})
  .catch(()=>out.textContent='Nie udało się pobrać prognozy.')
  .finally(()=>btn.disabled=false);
}
window.addEventListener('hashchange',render);
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.matches('[data-visit]')){state.visited[t.dataset.visit]=t.checked;save();render();}
  if(t.matches('[data-check]')){state.checked[t.dataset.check]=t.checked;save();}
  if(t.id==='import-file'&&t.files[0]){
    const fr=new FileReader();
    fr.onload=()=>{try{const data=JSON.parse(String(fr.result));if(data.state){state={...initial,...data.state};save();render();toast('Dane zaimportowane');}else toast('Nieprawidłowy plik.');}catch(err){toast('Nie udało się odczytać pliku.')}finally{t.value=''}};
    fr.readAsText(t.files[0]);
  }
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.matches('[data-note]')){state.notes[t.dataset.note]=t.value;save();}
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.fav){const k=b.dataset.fav; state.favorites[k]=!state.favorites[k]; save(); render();}
  if(b.dataset.delete!==undefined){ if(confirm('Usunąć ten wydatek?')){ state.expenses.splice(Number(b.dataset.delete),1); save(); render(); } }
  if(b.id==='export'){ const blob=new Blob([JSON.stringify({format:'beyond-coast-v4',state},null,2)],{type:'application/json'}); const u=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=u; a.download='beyond-the-coast-data.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(u),2000); }
  if(b.id==='import'){ $('#import-file').click(); }
  if(b.id==='offline'){ toast(b.classList.contains('ready')?'Plan zapisany w pamięci offline.':'Offline niegotowe. Poczekaj chwilę po uruchomieniu.'); }
  if(b.id==='weather'){ loadWeather(); }
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='expense-form') return;
  e.preventDefault();
  const name=$('#expense-name').value.trim(); const amount=Number(String($('#expense-amount').value).replace(',','.'));
  if(!name || !Number.isFinite(amount) || amount<=0) return toast('Uzupełnij nazwę i prawidłową kwotę.');
  state.expenses.push({name,amount:Math.round(amount*100)/100,date:localDate()}); save(); e.target.reset(); render(); toast('Wydatek zapisany');
});
render();
if(!storageOK) toast('Pamięć lokalna może być niedostępna.');
if('serviceWorker' in navigator && location.protocol !== 'file:'){
  let reloading=false, hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!reloading){reloading=true;location.reload();}});
  navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{const btn=$('#offline'); if(btn){btn.textContent='Offline: gotowe';btn.classList.add('ready');}}).catch(()=>{const btn=$('#offline'); if(btn) btn.textContent='Offline: błąd';});
}else{ const btn=$('#offline'); if(btn) btn.textContent='Offline: podgląd'; }
