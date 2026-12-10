// Module worker: postMessage({id, q}) -> {id, results:[{s,t,p,d}], ready:true} | {id, error}
import { parseDict, searchDict } from './lib/search.js';

let loading = null;

function load() {
  if (!loading) {
    loading = fetch(new URL('dict/dict.txt', import.meta.url))
      .then(r => { if (!r.ok) throw new Error('dict.txt ' + r.status); return r.text(); })
      .then(parseDict);
    loading.catch(() => { loading = null; }); // allow a retry on the next message
  }
  return loading;
}

self.onmessage = async ev => {
  const { id, q } = ev.data || {};
  try {
    const entries = await load();
    const results = searchDict(entries, q).map(e => ({ s: e.s, t: e.t, p: e.p, d: e.d }));
    self.postMessage({ id, results, ready: true });
  } catch (err) {
    self.postMessage({ id, error: String(err && err.message || err) });
  }
};
