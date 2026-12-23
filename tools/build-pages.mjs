// יוצר את data/pages.json מתוך index.html: התוכן של העמודים הקבועים, כדי שגוגל יקבל אותם מלאים מהשרת.
// להריץ אחרי כל שינוי ב-STORE, ב-PAGES, ב-PMETA או בעמודי קבוצות / צור קשר:  node tools/build-pages.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const html = fs.readFileSync(new URL('index.html', root), 'utf8');
const between = (a, b) => { const i = html.indexOf(a), j = html.indexOf(b, i); if (i < 0 || j < 0) throw new Error('לא נמצא: ' + a); return html.slice(i, j); };
const list = JSON.parse(fs.readFileSync(new URL('data/products.json', root), 'utf8'));
const line = a => html.split('\n').find(l => l.startsWith(a)) + '\n';
const code = line('const pid=') + line('function normalize(') + between('const STORE={', 'const ICO={') + between('const PMETA={', '/* ===== מנוע האתר') +
  between('const esc=', 'const nis=') + between('const wa=', 'const cartIc=') +
  between('function groups(){', 'function notFound(){') +
  `;gUI=()=>{};const V={},$=()=>({}),nis=n=>n+' ₪',hasPk=p=>p.packs.length>0;let P=normalize(LIST);out={};
for(const k in PMETA){V.innerHTML='';if(k==='groups')groups();else if(k==='contact')contact();else if(PAGES[k])page(k);out[k]={title:PMETA[k][0],desc:PMETA[k][1],body:V.innerHTML}}
out.home={h1:STORE.heroH1,sub:STORE.heroSub};`;
const ctx = { out: null, LIST: Array.isArray(list) ? list : list.products }; vm.runInNewContext(code, ctx);
const out = JSON.parse(JSON.stringify(ctx.out));
const link = h => h === 'home' ? '/' : h.startsWith('cat-') ? '/c/' + h.slice(4) : h.startsWith('p-') ? '/p/' + h.slice(2) : '/' + h;
for (const k in out) if (out[k].body) out[k].body = out[k].body.replace(/href="#([a-z0-9-]+)"/g, (m, h) => `href="${link(h)}"`);
out.home.img = html.match(/<img src="img\/hero-[^>]*>/)[0];
fs.writeFileSync(new URL('data/pages.json', root), JSON.stringify(out, null, 1) + '\n');
console.log(Object.entries(out).map(([k, v]) => k + ':' + (v.body || '').length).join(' '));
