/* NBP Table A: 1 EUR in PLN; the effectiveDate is NBP's publication date.
   load({force:false}) resolves to {rate, effectiveDate, fetchedAt, state, source, tableNo}.
   The "fresh" state means we just fetched NBP's latest publication, not that it was
   necessarily published today (e.g. weekends/holidays). readCached() is synchronous.
   Without a valid value the rate, dates, and table number are null; never guessed. */
(function (root) {
  "use strict";
  const sourceUrl = "https://api.nbp.pl/api/exchangerates/rates/a/eur/?format=json";
  const source = "NBP, tabela A";
  const TTL_MS = 30 * 60 * 1000;
  const TIMEOUT_MS = 8500;
  const CLOCK_TOLERANCE_MS = 2 * 60 * 1000;
  const cacheKey = "fuerteventura.fx.eur-pln.nbp-a.v1";
  let memory = null;
  let inFlight = null;

  function validDate(day) {
    if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
    const time = Date.parse(day + "T00:00:00Z");
    return Number.isFinite(time) && new Date(time).toISOString().slice(0,10) === day;
  }

  function validRecord(record) {
    if (!record || !Number.isFinite(record.rate) || record.rate <= 0 ||
        !validDate(record.effectiveDate) || typeof record.fetchedAt !== "string") return false;
    const at = Date.parse(record.fetchedAt);
    return Number.isFinite(at) && new Date(at).toISOString() === record.fetchedAt &&
      at <= Date.now() + CLOCK_TOLERANCE_MS;
  }

  function noRate() {
    return {rate:null,effectiveDate:null,fetchedAt:null,tableNo:null,state:"error",source,sourceUrl};
  }

  function result(record,state) {
    return validRecord(record) ? {
      rate:record.rate, effectiveDate:record.effectiveDate, fetchedAt:record.fetchedAt,
      tableNo:typeof record.tableNo === "string" ? record.tableNo : null,
      state, source, sourceUrl
    } : noRate();
  }

  function readCached() {
    let stored = null;
    try { stored = JSON.parse(root.localStorage.getItem(cacheKey)); } catch (_) {}
    const candidates = [memory,stored].filter(validRecord);
    candidates.sort((a,b)=>a.fetchedAt < b.fetchedAt ? 1 : a.fetchedAt > b.fetchedAt ? -1 : 0);
    const record = candidates[0];
    return record ? result(record,Date.now()-Date.parse(record.fetchedAt) < TTL_MS ? "cached" : "stale") : noRate();
  }

  async function fetchRate() {
    const controller = new AbortController();
    let timer;
    try {
      const receive = (async ()=>{
        const response = await root.fetch(sourceUrl, {
          method:"GET", mode:"cors", credentials:"omit", cache:"no-store", signal:controller.signal
        });
        if (!response.ok) throw new Error("NBP HTTP " + response.status);
        const data = await response.json();
        if (data?.table !== "A" || data?.code !== "EUR" || !Array.isArray(data.rates) || data.rates.length !== 1) {
          throw new Error("Nieoczekiwany format kursu NBP");
        }
        const item = data.rates[0];
        const record = {rate:item?.mid,effectiveDate:item?.effectiveDate,
          fetchedAt:new Date().toISOString(),tableNo:item?.no};
        if (!validRecord(record)) throw new Error("Nieprawidłowy kurs NBP");
        return record;
      })();
      const timeout = new Promise((_,reject)=>{
        timer=setTimeout(()=>{controller.abort();reject(new Error("Limit czasu pobierania kursu NBP"));}, TIMEOUT_MS);
      });
      const record = await Promise.race([receive,timeout]);
      memory = record;
      try { root.localStorage.setItem(cacheKey,JSON.stringify(record)); } catch (_) {}
      return result(record,"fresh");
    } catch (_) {
      const cached = readCached();
      return cached.rate === null ? cached : {...cached,state:"stale"};
    } finally { clearTimeout(timer); }
  }

  async function load({force=false}={}) {
    if (inFlight) return inFlight;
    const cached = readCached();
    if (!force && cached.state === "cached") return cached;
    inFlight = fetchRate();
    try { return await inFlight; } finally { inFlight=null; }
  }

  root.TripFX = Object.freeze({load,readCached,sourceUrl,TTL_MS});
})(window);
