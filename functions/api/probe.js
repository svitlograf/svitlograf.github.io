// ТИМЧАСОВО (лише гілка hvylia1, у main не зливати): чи відповідають API обленерго запитам із Cloudflare.
const T = [
  ["lviv-cities", "https://power-api.loe.lviv.ua/api/pw_cities?name=%D0%9B%D1%8C%D0%B2"],
  ["ternopil-cities", "https://api-poweron.toe.com.ua/api/pw_cities?name=%D0%A2%D0%B5%D1%80%D0%BD"],
  ["mykolaiv-filii", "https://off.energy.mk.ua/api/addr/filii"],
  ["lviv-menus", "https://api.loe.lviv.ua/api/menus?page=1&type=photo-grafic"],
];
export async function onRequest() {
  const out = {};
  for (const [k, u] of T) {
    const t0 = Date.now();
    try {
      const r = await fetch(u, { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0 (Linux; Android 14) Svitlograf" } });
      const b = await r.text();
      out[k] = { status: r.status, ms: Date.now() - t0, bytes: b.length, head: b.slice(0, 160) };
    } catch (e) { out[k] = { error: String(e), ms: Date.now() - t0 }; }
  }
  return new Response(JSON.stringify(out, null, 1), { headers: { "content-type": "application/json; charset=utf-8" } });
}
