/* Open-Meteo forecast adapter. All date/time keys are local to Atlantic/Canary.
   load(places) => {state, fetchedAt, locations, error, timezone, sourceUrl}
   weatherAt(data,id,'YYYY-MM-DD', '14:30'|14) => hour or daily;
   omit hour for daily. All numeric fields are nullable, and 0 is meaningful.
   Daily rainProbability, windKmh and gustKmh are daily maxima, not hourly values. */
(function (root) {
  "use strict";
  const timezone = "Atlantic/Canary";
  const sourceUrl = "https://open-meteo.com/";
  const endpoint = "https://api.open-meteo.com/v1/forecast";
  const key = "trip-weather-open-meteo-v1-";
  const TTL = 30 * 60 * 1000, MAX_AGE = 36 * 60 * 60 * 1000, LIMIT = 12;
  const hourlyFields = "temperature_2m,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m";
  const dailyFields = "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max";
  const wmo = {
    0:"Bezchmurnie",1:"Przeważnie słonecznie",2:"Częściowe zachmurzenie",3:"Pochmurno",
    45:"Mgła",48:"Osadzająca się mgła",51:"Lekka mżawka",53:"Mżawka",55:"Silna mżawka",
    56:"Marznąca mżawka",57:"Silna marznąca mżawka",61:"Lekki deszcz",63:"Deszcz",65:"Silny deszcz",
    66:"Marznący deszcz",67:"Silny marznący deszcz",71:"Lekki śnieg",73:"Śnieg",75:"Silny śnieg",
    77:"Śnieg ziarnisty",80:"Lekkie przelotne opady",81:"Przelotne opady",
    82:"Silne przelotne opady",85:"Przelotny śnieg",86:"Silny przelotny śnieg",
    95:"Burze",96:"Burze z gradem",99:"Silne burze z gradem"
  };
  const labels = {
    fresh:"Prognoza pobrana teraz",cached:"Prognoza z pamięci urządzenia",
    stale:"Nie udało się odświeżyć; pokazuję starszą prognozę",
    error:"Prognoza niedostępna","out-of-range":"Data poza zakresem aktualnej prognozy"
  };
  const num = x => typeof x === "number" && Number.isFinite(x) ? x : null;
  const iso = x => Number.isFinite(x) ? new Date(x).toISOString() : null;
  const isSeries = x => x && Array.isArray(x.time) && x.time.length > 0;
  const usable = x => x && (isSeries(x.hourly) || isSeries(x.daily));
  const read = (series, name, i) => num(series[name]?.[i]);
  const storageRead = k => { try { return JSON.parse(root.localStorage.getItem(k)); } catch (_) { return null; } };
  const storageWrite = (k,v) => { try { root.localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
  const coords = ([id,p]) => {
    const lat = Number(Array.isArray(p) ? p[1] : p?.lat ?? p?.latitude);
    const lon = Number(Array.isArray(p) ? p[2] : p?.lon ?? p?.lng ?? p?.longitude);
    return id && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat)<=90 && Math.abs(lon)<=180
      ? [id, lat, lon, key + lat + "," + lon] : null;
  };
  function requestUrl(group) {
    return endpoint + "?" + new URLSearchParams({
      latitude:group.map(p=>p[1]).join(","), longitude:group.map(p=>p[2]).join(","),
      hourly:hourlyFields, daily:dailyFields, forecast_days:"16",
      timezone, temperature_unit:"celsius", wind_speed_unit:"kmh"
    });
  }
  async function forecast(group) {
    const ctrl = new AbortController();
    const t = setTimeout(()=>ctrl.abort(), 9500);
    try {
      const response = await root.fetch(requestUrl(group), {signal:ctrl.signal, cache:"no-store"});
      if (!response.ok) throw new Error("Open-Meteo HTTP "+response.status);
      const raw = await response.json();
      const items = Array.isArray(raw) ? raw : [raw];
      if (items.length !== group.length) throw new Error("Niepełna odpowiedź Open-Meteo");
      return items;
    } finally { clearTimeout(t); }
  }
  async function load(places, {force=false} = {}) {
    const all = Object.entries(places || {}).map(coords).filter(Boolean);
    const unique = new Map(all.map(p=>[p[3],p]));
    const now = Date.now(), records = new Map(), pending = [];
    for (const p of unique.values()) {
      const row = storageRead(p[3]);
      const age = row && Number.isFinite(row.at) ? now - row.at : Infinity;
      const cached = age>=0 && age<=MAX_AGE && usable(row.value) ? row : null;
      if (cached) records.set(p[3],{forecast:cached.value,at:cached.at,state:age<TTL?"cached":"stale"});
      if (force || !cached || age>=TTL) pending.push(p);
    }
    const chunks = [];
    for(let i=0;i<pending.length;i+=LIMIT) chunks.push(pending.slice(i,i+LIMIT));
    await Promise.all(chunks.map(async group => {
      try {
        const results = await forecast(group), at = Date.now();
        results.forEach((value,i)=>{
          if (!usable(value)) return;
          const k = group[i][3];
          records.set(k,{forecast:value,at,state:"fresh"});
          storageWrite(k,{value,at});
        });
      } catch (_) { /* A missing record remains error; a retained older one is stale. */ }
    }));
    const locations = Object.create(null);
    const states = new Set();
    let oldest = Infinity;
    for(const [id,,,cacheKey] of all){
      const record = records.get(cacheKey);
      const state = record?.state || "error";
      states.add(state);
      if (record) oldest = Math.min(oldest, record.at);
      locations[id] = {...record,state,fetchedAt:iso(record?.at)};
    }
    const state = !states.size || (states.size===1 && states.has("error")) ? "error"
      : states.has("stale") || states.has("error") ? "stale"
      : states.has("cached") ? "cached" : "fresh";
    return {state, fetchedAt:iso(oldest), locations,
      error:states.has("error") || state==="error" ? labels.error : null, sourceUrl, timezone};
  }
  function hourKey(hour) {
    if (typeof hour !== "string" && typeof hour !== "number") return null;
    const match = /^(\d{1,2})(?::([0-5]\d))?$/.exec(String(hour).trim());
    if (!match || Number(match[1])>23) return null;
    return match[1].padStart(2,"0") + ":00";
  }
  function weatherAt(data,locationId,date,hour) {
    const point = data?.locations?.[locationId];
    const base = {date,time:null,fetchedAt:point?.fetchedAt || null,
      state:point?.state || "error",granularity:null,sourceUrl,timezone,
      tempC:null,tempMinC:null,tempMaxC:null,rainProbability:null,windKmh:null,gustKmh:null,
      code:null,description:null};
    const h = point?.forecast?.hourly, d = point?.forecast?.daily, hourStr = hourKey(hour);
    if (!isSeries(h) && !isSeries(d)) return base;
    const idxH = hourStr && isSeries(h) ? h.time.indexOf(date + "T" + hourStr) : -1;
    const idxD = isSeries(d) ? d.time.indexOf(date) : -1;
    let values;
    if (idxH>=0) {
      const i = idxH;
      values = {time:hourStr,granularity:"hourly",tempC:read(h,"temperature_2m",i),
        rainProbability:read(h,"precipitation_probability",i), windKmh:read(h,"wind_speed_10m",i),
        gustKmh:read(h,"wind_gusts_10m",i), code:read(h,"weather_code",i)};
    }
    if ((!values || ![values.tempC,values.rainProbability,values.gustKmh,values.code].some(v=>v!==null)) && idxD>=0) {
      const i = idxD;
      values = {granularity:"daily",tempC:read(d,"temperature_2m_max",i),tempMaxC:read(d,"temperature_2m_max",i),
        tempMinC:read(d,"temperature_2m_min",i),rainProbability:read(d,"precipitation_probability_max",i),
        windKmh:read(d,"wind_speed_10m_max",i),gustKmh:read(d,"wind_gusts_10m_max",i),code:read(d,"weather_code",i)};
    }
    if (!values) return {...base,state:"out-of-range"};
    if (![values.tempC,values.rainProbability,values.gustKmh,values.code].some(v=>v!==null)) return {...base,state:"error"};
    return {...base,...values,description:wmo[values.code] || null};
  }
  root.TripWeather = Object.freeze({load,weatherAt,labels,sourceUrl,timezone});
})(window);
