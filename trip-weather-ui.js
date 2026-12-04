'use strict';
const tripWeatherUI=(()=>{
 const local='Atlantic/Canary';
 const REFRESH_MS=30*60*1000;
 const dates=Array.from({length:8},(_,i)=>'2026-12-'+String(i+7).padStart(2,'0'));
 const spots={
   '2026-12-07':[['h','Costa Calma']],
   '2026-12-08':[['zoo','Oasis Wildlife'],['par','La Pared']],
   '2026-12-09':[['sot','Sotavento'],['mor','Morro Jable']],
   '2026-12-10':[['cal','Calderón Hondo'],['faro','El Cotillo'],['dun','Wydmy']],
   '2026-12-11':[['lob','Isla de Lobos'],['port','Corralejo']],
   '2026-12-12':[['aju','Ajuy'],['bet','Betancuria']],
   '2026-12-13':[['cof','Cofete'],['h','Costa Calma']],
   '2026-12-14':[['h','Costa Calma']]
 };
 const queries=Object.fromEntries([...new Set(Object.values(spots).flat().map(x=>x[0]))].map(id=>[id,places[id]]));
 const fmt=new Intl.DateTimeFormat('pl-PL',{timeZone:local,day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 let wx=null,pending=null,checkedAt=0,selected=new Intl.DateTimeFormat('sv-SE',{timeZone:local,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 if(!dates.includes(selected))selected='2026-12-08';
 const value=(n,unit)=>Number.isFinite(n)?Math.round(n)+unit:'—';
 const lbl=d=>d.slice(8,10)+'.12';
 const timestamp=x=>x.fetchedAt?' · pobrano '+fmt.format(new Date(x.fetchedAt))+' lokalnie':'';
 const flag=x=>x.gustKmh>=50?'Silne porywy w prognozie. Sprawdź ostrzeżenia AEMET i decyzję przewoźnika.':x.gustKmh>=35?'Możliwy mocny wiatr na otwartym terenie.':'';
 function body(date,variant){
   if(!wx||!window.TripWeather)return `<p class="weather-state" aria-live="polite">${window.TripWeather?'Pobieram prognozę dla punktów trasy…':'Prognoza niedostępna. Sprawdź połączenie.'}</p>`;
   const rs=spots[date]??[['h','Costa Calma']];
   return `<div class="forecast-grid">${rs.map(([id,n])=>{const reading=TripWeather.weatherAt(wx,id,date);
     if(!reading.granularity)return `<article class="forecast-card"><b>${esc(n)}</b><p class="fine">${esc(TripWeather.labels[reading.state]??'Brak danych')}</p></article>`;
     const temp=Number.isFinite(reading.tempMinC)?value(reading.tempMinC,'°')+' / '+value(reading.tempMaxC,'°C'):value(reading.tempC,'°C');
     return `<article class="forecast-card ${reading.state==='stale'?'stale':''}"><div class="forecast-title"><span><strong>${esc(n)}</strong><small>${esc(reading.description??'Warunki modelowe')}</small></span><b>${esc(temp)}</b></div><div class="forecast-metrics"><span>Opad do <b>${value(reading.rainProbability,'%')}</b></span><span>Porywy do <b>${value(reading.gustKmh,' km/h')}</b></span></div>${flag(reading)?`<p class="weather-alert">${esc(flag(reading))}</p>`:''}<small class="fine">${esc(TripWeather.labels[reading.state]+timestamp(reading))}</small>${variant==='full'?`<details class="weather-hours"><summary>Prognoza w godzinach planu</summary><div class="hour-grid">${[9,12,15,18].map(h=>{const x=TripWeather.weatherAt(wx,id,date,h);return `<div><b>${String(h).padStart(2,'0')}:00</b><span>${x.granularity==='hourly'?value(x.tempC,'°C'):'—'}</span><small>${x.granularity==='hourly'?value(x.rainProbability,'%')+' opad · '+value(x.gustKmh,' km/h'):'Brak prognozy godzinowej'}</small></div>`}).join('')}</div></details>`:''}</article>`;
   }).join('')}</div>`;
 }
 const metadata=()=>`<p class="fine wx-source">Czas Wysp Kanaryjskich. Dane są sprawdzane po otwarciu widoku i co ok. 30 min, gdy planer jest otwarty. Prognoza pochodzi z modeli, nie z pomiaru na żywo. ${ext('https://open-meteo.com/en/docs','Open‑Meteo ↗')} · ${ext('https://www.aemet.es/es/eltiempo/prediccion/avisos','Ostrzeżenia AEMET ↗')}</p>`;
 function mini(d,variant='mini'){
   return `<section class="panel weather-panel"><div class="section-head"><div><div class="eyebrow">POGODA DLA PUNKTÓW TRASY</div><h3>${variant==='home'?'Pogoda na wyjazd':'Prognoza · '+lbl(d.date)}</h3></div><a href="#pogoda-${d.date.slice(8)}">Godziny ↗</a></div><div data-forecast-date="${d.date}" data-forecast-variant="mini">${body(d.date,'mini')}</div>${metadata()}</section>`;
 }
 function page(d){
   if(dates.includes(d))selected=d;
   return pageHead('Temperatura / deszcz / porywy','Pogoda na trasie','Sprawdzaj warunki osobno dla miejsc, do których jedziecie. Prognoza dla hotelu nie musi odpowiadać pogodzie na Lobos czy w górach.')+
   `<nav class="date-switch" aria-label="Wybór dnia prognozy">${dates.map(x=>`<a href="#pogoda-${x.slice(8)}" class="${x===selected?'active':''}" ${x===selected?'aria-current="page"':''}>${lbl(x)}</a>`).join('')}</nav><section class="panel weather-panel"><div class="section-head"><div><div class="eyebrow">PROGNOZA LOKALNA</div><h3>${lbl(selected)} · Fuerteventura</h3></div><button class="btn outline small" type="button" id="weather-refresh" ${pending?'disabled':''}>Odśwież</button></div><div data-forecast-date="${selected}" data-forecast-variant="full" aria-live="polite">${body(selected,'full')}</div>${metadata()}</section>`;
 }
 function paint(){
   document.querySelectorAll('[data-forecast-date]').forEach(el=>{
     const open=[...el.querySelectorAll('details')].map(e=>e.open);
     el.innerHTML=body(el.dataset.forecastDate,el.dataset.forecastVariant);
     el.querySelectorAll('details').forEach((e,i)=>e.open=Boolean(open[i]));
   });
 }
 function ensure(force=false){
   if(!window.TripWeather||pending)return pending;
   if(!force&&wx){
     const now=Date.now(), age=now-Date.parse(wx.fetchedAt);
     if(now-checkedAt<60000 || ((wx.state==='fresh'||wx.state==='cached')&&Number.isFinite(age)&&age<REFRESH_MS))return pending;
   }
   const b=document.getElementById('weather-refresh');
   if(b)b.disabled=true;
   pending=TripWeather.load(queries,{force}).then(v=>{wx=v;checkedAt=Date.now();paint();return v;}).catch(()=>{wx={state:'error',locations:{}};paint();}).finally(()=>{pending=null;const b=document.getElementById('weather-refresh');if(b)b.disabled=false;});
   return pending;
 }
 document.addEventListener('click',e=>{if(e.target.closest('#weather-refresh'))ensure(true)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)ensure()});
 window.addEventListener('online',()=>ensure(true));
 setInterval(()=>{if(!document.hidden)ensure();},60*1000);
 return {page,mini,ensure};
})();
