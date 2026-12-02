// Talks to the Express API. If the API isn't reachable (e.g. static preview),
// falls back to localStorage so the card still works.
const LS = 'wedding-wishes';
const local = () => { try { return JSON.parse(localStorage.getItem(LS)) || []; } catch { return []; } };
const saveLocal = (list) => { try { localStorage.setItem(LS, JSON.stringify(list)); } catch {} };

async function req(url, opts) {
  const r = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...opts });
  const ct = r.headers.get('content-type') || '';
  if (!ct.includes('json')) throw new Error('offline');
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export async function getWishes() {
  try { return await req('/api/wishes'); } catch { return local(); }
}

export async function postWish(body) {
  try { return await req('/api/wishes', { method: 'POST', body: JSON.stringify(body) }); }
  catch (e) {
    if (e.message !== 'offline' && !/fetch/i.test(e.message)) throw e;
    const w = { _id: String(Date.now()), ...body, createdAt: new Date().toISOString() };
    saveLocal([w, ...local()]);
    return w;
  }
}

export async function postRsvp(body) {
  try { return await req('/api/rsvp', { method: 'POST', body: JSON.stringify(body) }); }
  catch (e) {
    if (e.message !== 'offline' && !/fetch/i.test(e.message)) throw e;
    return { ok: true, local: true };
  }
}
