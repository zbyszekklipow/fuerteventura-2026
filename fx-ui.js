'use strict';
const tripFXUI=(()=>{
 const pln=new Intl.NumberFormat('pl-PL',{style:'currency',currency:'PLN'});
 const perEuro=new Intl.NumberFormat('pl-PL',{minimumFractionDigits:4,maximumFractionDigits:4});
 const when=new Intl.DateTimeFormat('pl-PL',{timeZone:'Europe/Warsaw',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 const source='https://nbp.pl/statystyka-i-sprawozdawczosc/kursy/tabela-a/';
 let quote=null,inflight=null,lastAttempt=0,quick='25';
 const valid=q=>q&&Number.isFinite(q.rate)&&q.rate>0&&/^\d{4}-\d{2}-\d{2}$/.test(q.effectiveDate);
 const parseAmount=value=>{
   const s=String(value??'').trim().replace(',','.');
   const v=/^\d{1,6}(?:\.\d{1,2})?$/.test(s)?Number(s):NaN;
   return Number.isFinite(v)&&v>=0&&v<=100000?v:null;
 };
 const dateLabel=x=>x.split('-').reverse().join('.');
 const shown=()=>valid(quote)?quote:null;
 const defaultCache=()=>{try{return window.TripFX?.readCached()??null}catch{return null}};
 function content(q){
   if(!q)return `<span>${inflight||!lastAttempt?'Pobieram kurs EUR/PLN…':'Nie udało się pobrać kursu. Brak zapisanej wartości.'}</span>`;
   const datetime=Date.parse(q.fetchedAt);
   const detail=(q.state==='stale'?'Ostatnia zapisana kopia':q.state==='cached'?'Z pamięci urządzenia':'Kurs pobrany online')+(Number.isFinite(datetime)?' · sprawdzono '+when.format(new Date(datetime))+' (PL)':'');
   return `<strong>1 € = ${esc(perEuro.format(q.rate))} zł</strong><small>NBP · tabela A · z dnia ${esc(dateLabel(q.effectiveDate))}</small><small>${esc(detail)}</small>`;
 }
 function estimate(){
   const q=shown();
   const v=parseAmount(quick);
   return q&&v!==null?'≈ '+pln.format(v*q.rate):'—';
 }
 function panel(){
   if(!quote)quote=defaultCache();
   return `<div class="fx-panel"><div class="fx-top"><div id="fx-status" aria-live="polite">${content(shown())}</div><button id="fx-refresh" type="button" class="btn outline small" ${inflight?'disabled':''}>Odśwież</button></div><div class="fx-convert"><label for="fx-amount">Przelicz z euro</label><div><input id="fx-amount" type="text" inputmode="decimal" maxlength="10" value="${esc(quick)}" autocomplete="off"><span aria-hidden="true">€</span><output id="fx-estimate" for="fx-amount" aria-live="polite">${esc(estimate())}</output></div></div><p class="fine">Kurs średni, orientacyjny. Bank może rozliczyć płatność inaczej. ${ext(source,'Tabela NBP ↗')}</p></div>`;
 }
 function paint(){
   const status=document.getElementById('fx-status');if(status)status.innerHTML=content(shown());
   const out=document.getElementById('fx-estimate');if(out)out.value=estimate();
   const b=document.getElementById('fx-refresh');if(b)b.disabled=Boolean(inflight);
 }
 function ensure(force=false){
   const api=window.TripFX;
   if(!api||inflight||(!force&&!document.getElementById('fx-status')))return inflight;
   const now=Date.now(), ttl=api.TTL_MS||1800000;
   const age=now-Date.parse(quote?.fetchedAt??'');
   if(!force&&lastAttempt&&(now-lastAttempt<60000||(valid(quote)&&quote.state!=='stale'&&Number.isFinite(age)&&age>=0&&age<ttl)))return inflight;
   lastAttempt=now;
   inflight=api.load({force}).then(q=>{quote=q;return q;}).catch(()=>{const q=defaultCache();quote=q?{...q,state:'stale'}:null;}).finally(()=>{inflight=null;paint()});
   paint();
   return inflight;
 }
 function snapshot(actual,eur){
   const p=parseAmount(actual);
   if(p!==null&&p>0)return {plnActual:p};
   const q=shown();
   return q&&Number.isFinite(eur)?{plnEstimate:Math.round(eur*q.rate*100)/100,fxDate:q.effectiveDate}:{};
 }
 function expense(x){
   if(Number.isFinite(x.plnActual)&&x.plnActual>0)return `<small class="muted fx-expense">Z karty: ${esc(pln.format(x.plnActual))}</small>`;
   if(Number.isFinite(x.plnEstimate)&&x.plnEstimate>=0&&typeof x.fxDate==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.fxDate))return `<small class="muted fx-expense">≈ ${esc(pln.format(x.plnEstimate))} · NBP ${esc(dateLabel(x.fxDate))}</small>`;
   return '';
 }
 document.addEventListener('input',e=>{if(e.target.id==='fx-amount'){quick=e.target.value;const out=document.getElementById('fx-estimate');if(out)out.value=estimate();}});
 document.addEventListener('click',e=>{if(e.target.closest('#fx-refresh'))ensure(true)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)ensure()});
 window.addEventListener('online',()=>{if(document.getElementById('fx-status'))ensure(true)});
 setInterval(()=>{if(!document.hidden)ensure()},60000);
 return {panel,ensure,snapshot,expense,parseAmount};
})();
