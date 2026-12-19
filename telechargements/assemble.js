'use strict';
// Each entry references either a slice of the original asset or the bytes specific
// to this distribution. HTML uses the full base64 form of each referenced asset.
async function assemble(kind, read, progress) {
  const sources = JSON.parse(new TextDecoder().decode(await read('sources.json')));
  const { filename, hash, parts } = sources[kind];
  const pending = [...new Set(parts.map(part => part[0]))];
  const count = pending.length;
  const data = new Map();
  async function load() {
    while (pending.length) {
      const key = pending.shift();
      const bytes = await read(key ? '../' + key : kind + '.bin');
      if (key && kind === 'html') {
        let str = '';
        for (let i=0; i<bytes.length; i+=12288)
          str += btoa(String.fromCharCode(...bytes.subarray(i,i+12288)));
        data.set(key, str);
      } else data.set(key, bytes);
      progress(data.size, count);
    }
  }
  await Promise.all(Array.from({ length: 5 }, load));
  const blob = new Blob(parts.map(([key,start,len]) => {
    const source = data.get(key);
    return typeof source === 'string' ? source : source.subarray(start, start+len);
  }), { type: kind === 'html' ? 'text/html;charset=utf-8' : 'application/zip' });
  data.clear();
  const sum = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
  const actual = Array.from(new Uint8Array(sum), v => v.toString(16).padStart(2,'0')).join('');
  if (actual !== hash) throw Error('Les ressources ont changé. Recharge la page et réessaie.');
  return {filename, blob};
}
