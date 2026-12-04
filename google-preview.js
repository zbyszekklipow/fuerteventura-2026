'use strict';
// Each iframe URL is copied from Google Maps → Share → Umieszczanie mapy.
const googleTripPreview=(()=>{
 const places={
  island:['Fuerteventura','https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d449231.7719122837!2d-14.16619805!3d28.40044605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc47a473afc20f81%3A0x2ac71c13b5b57f23!2sFuerteventura!5e0!3m2!1spl!2spl!4v1796390940208!5m2!1spl!2spl'],
  cicar:['CICAR · Costa Calma','https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3517.583471146113!2d-14.228429199999999!3d28.1591657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc479c579047bd01%3A0x4f662834be8835a0!2sCICAR%20Fuerteventura!5e0!3m2!1spl!2spl!4v1796390952066!5m2!1spl!2spl'],
  sot:['Playa de la Barca · okolica Sotavento','https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3519.0940636788982!2d-14.257631399999998!3d28.1131642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc479d340fb1ec05%3A0xad5d9c92bd0fce67!2sPlaya%20de%20la%20Barca!5e0!3m2!1spl!2spl!4v1796390973864!5m2!1spl!2spl'],
  faro:['Latarnia Faro del Tostón','https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.137270087602!2d-14.013813199999998!3d28.7154434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc464d520364bf61%3A0x6f4037cf815b27d8!2sFaro%20de%20Tost%C3%B3n!5e0!3m2!1spl!2spl!4v1796390978172!5m2!1spl!2spl'],
  port:['Port Corralejo · okolica','https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13993.133072861012!2d-13.8634044!3d28.740958350000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc4634fec334a2eb%3A0xadade6903c9f4063!2sPuerto%20de%20Corralejo!5e0!3m2!1spl!2spl!4v1796390960446!5m2!1spl!2spl'],
  bet:['Betancuria · centrum','https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7017.572170164495!2d-14.056724599999999!3d28.4257109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc47bb74dfcf1b19%3A0xa7ab754250301980!2s35637%20Betancuria%2C%20Las%20Palmas%20de%20Gran%20Canaria%2C%20Hiszpania!5e0!3m2!1spl!2spl!4v1796391002193!5m2!1spl!2spl'],
  cof:['Playa de Cofete · poglądowo','https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28151.760359426313!2d-14.381940749999998!3d28.116943499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc477749ea712063%3A0x89fa5af1166641ca!2sPlaya%20de%20Cofete!5e0!3m2!1spl!2spl!4v1796390964614!5m2!1spl!2spl']
 };
 const byDay=['island','cicar','sot','faro','port','bet','cof'];
 const where={island:'Fuerteventura, Spain',cicar:'CICAR Costa Calma, Fuerteventura',sot:'Playa de la Barca, Fuerteventura',faro:'Faro del Tostón, Fuerteventura',port:'Puerto de Corralejo, Fuerteventura',bet:'Betancuria, Fuerteventura',cof:'Playa de Cofete, Fuerteventura'};
 function frame(k){
  if(window.navigator.onLine===false)return '<p class="embed-empty">Podgląd Google działa online. Poniżej zostaje mapa punktów i lista dojazdów.</p>';
  const [title,url]=places[k];
  return `<iframe title="${esc('Mapy Google: '+title)}" src="${esc(url)}" width="600" height="420" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
 }
 const openUrl=k=>'https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:where[k]});
 function panel(id){
  const k=byDay[id]??'island';
  return `<section class="panel google-preview"><div class="section-head"><div><div class="eyebrow">GOOGLE MAPS / PODGLĄD</div><h3>Obejrzyj okolicę przed dojazdem</h3></div><a class="leg-link" id="google-preview-open" href="${esc(openUrl(k))}" target="_blank" rel="noopener noreferrer">Otwórz Mapy ↗</a></div><label for="google-preview-select" class="fine">Podgląd miejsca</label><select id="google-preview-select">${Object.entries(places).map(([id,[label]])=>`<option value="${id}" ${k===id?'selected':''}>${esc(label)}</option>`).join('')}</select><div id="google-preview-frame">${frame(k)}</div><p class="fine">Mapa Google pokazuje okolicę, nie zalecaną trasę. Do parkingów i dojść używaj przycisków pod mapą. Na Cofete nie jedź autem z wypożyczalni.</p></section>`;
 }
 function refresh(){const sel=document.getElementById('google-preview-select'),holder=document.getElementById('google-preview-frame'),open=document.getElementById('google-preview-open');if(!sel||!holder||!open||!places[sel.value])return;holder.innerHTML=frame(sel.value);open.href=openUrl(sel.value)}
 document.addEventListener('change',e=>{if(e.target.id==='google-preview-select')refresh()});
 window.addEventListener('online',refresh);window.addEventListener('offline',refresh);
 return {panel};
})();
