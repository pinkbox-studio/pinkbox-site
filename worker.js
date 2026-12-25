// פינק בוקס - שרת קטן שנותן לכל מוצר ולכל קטגוריה כתובת אמיתית עם כותרת, תיאור ותוכן שגוגל קורא.
// הנתונים נלקחים מ-data/products.json ומ-index.html, כך שכל עדכון במסך הניהול נכנס לבד.
const SITE = 'https://pinkbox.co.il';
const SN = 'פינק בוקס';
const LAUNCH = Date.parse('2026-12-15T08:00:00+02:00');
const OPEN_KEY = 'pink2026';
const PAGES = {
  shop: 'כל המוצרים', search: 'חיפוש', groups: 'הזמנות לקבוצות ולוועדים', about: 'אודות', faq: 'שאלות ותשובות',
  contact: 'צור קשר', terms: 'תקנון ותנאי שימוש', shipping: 'משלוחים והחזרות', privacy: 'מדיניות פרטיות',
  access: 'הצהרת נגישות', wishlist: 'רשימת המשאלות', checkout: 'קופה', thanks: 'תודה על ההזמנה', account: 'החשבון שלי'
};
const NOINDEX = new Set(['search', 'wishlist', 'checkout', 'thanks', 'account', 'terms', 'privacy', 'access']);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pid = n => { let h = 5381; for (const c of String(n)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
const inCat = (p, c) => p.cat === c || (p.cats2 || []).includes(c);
const cut = t => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length <= 155 ? t : t.slice(0, 153).replace(/\s+\S*$/, '') + '…'; };
const abs = src => SITE + '/' + encodeURI(String(src).replace(/^\//, ''));

async function load(env, url) {
  const [ir, dr, pr] = await Promise.all([
    env.ASSETS.fetch(new Request(new URL('/', url))),
    env.ASSETS.fetch(new Request(new URL('/data/products.json', url))),
    env.ASSETS.fetch(new Request(new URL('/data/pages.json', url)))
  ]);
  const html = await ir.text();
  let products = [];
  try { products = ((await dr.json()).products || []).filter(p => p && p.name && p.show !== false).map(p => ({ ...p, id: p.pid || pid(p.name), images: (p.images || []).filter(Boolean) })); } catch (e) {}
  const cats = [...html.matchAll(/\{id:"([^"]+)",intro:"([^"]*)",name:"([^"]+)"(?:,seo:"([^"]*)")?([^}]*)\}/g)].map(m => ({ id: m[1], intro: m[2], name: m[3], seo: m[4], sub: m[5].includes('sub:') }));
  let catTxt = {};
  try { catTxt = JSON.parse(html.match(/^const CATTXT=(\{.*\});$/m)[1]); } catch (e) {}
  let pages = {};
  try { pages = await pr.json(); } catch (e) {}
  const num = re => +((html.match(re) || [])[1] || 0);
  const store = { free: num(/freeShip:(\d+)/), mail: num(/id:"mail"[^}]*?price:(\d+)/), door: num(/id:"(?:door|courier|home|delivery)"[^}]*?price:(\d+)/) };
  // הטקסטים שהאתר מציג בעזרת הסקריפט, כדי שגם גוגל וכלים אחרים יקבלו אותם מיד: זמני ייצור, איך מזמינים וביקורות
  const str = k => (html.match(new RegExp('\\b' + k + ':"([^"]*)"')) || [])[1] || '';
  const arr = re => { try { return JSON.parse(html.match(re)[1].replace(/,\s*\]$/, ']')); } catch (e) { return []; } };
  Object.assign(store, { prep: str('prep'), delivery: str('delivery'), pickup: str('pickup'), nocancel: (html.match(/const NOCANCEL='([^']*)'/) || [])[1] || '',
    howto: arr(/^ ?howto:(\[.*\]),$/m), reviews: arr(/const REVIEWS=(\[[\s\S]*?\n?\]);/) });
  return { html, products, cats, pages, catTxt, store };
}

function inject(html, { title, desc, path, image, ld, body, noindex }) {
  const url = SITE + path;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  if (desc) html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`);
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  if (image) html = html.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(image)}">`);
  let head = '';
  if (noindex) head += '<meta name="robots" content="noindex">';
  for (const j of ld || []) head += `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`;
  html = html.replace('</head>', head + '</head>');
  if (body) html = html.replace('<main id="view" tabindex="-1"></main>', () => `<main id="view" tabindex="-1">${body}</main>`);
  return html;
}

const crumbs = items => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path }))
});
// תיאור תמונה לגוגל תמונות: שם המוצר, ובמוצר עם דגמים גם שם הדגם שבתמונה
const base = s => String(s || '').trim().split('/').pop();
const alt = (p, src) => {
  for (const o of p.opts || []) {
    if (!o.pics) continue;
    const L = v => Array.isArray(v) ? v : String(v || '').split(',').map(x => x.trim());
    const i = L(o.pics).findIndex(x => base(x) === base(src)), n = i < 0 ? '' : L(o.o)[i];
    if (n) return `${p.name.split(' - ')[0]} - ${n}`;
  }
  return p.seo || p.name;
};
// פרטי משלוח לגוגל, לפי המחירים שב-STORE בקובץ index.html. דואר רשום רק למוצרים שאפשר לשלוח בו
const shipLd = (p, st) => {
  const row = (value, name) => ({
    '@type': 'OfferShippingDetails', shippingLabel: name,
    shippingRate: { '@type': 'MonetaryAmount', value: String(value), currency: 'ILS' },
    shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IL' },
    deliveryTime: { '@type': 'ShippingDeliveryTime', transitTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 10, unitCode: 'DAY' } }
  });
  if (p.shipInc || (st.free && +p.price >= st.free)) return [row(0, 'משלוח עד הדלת')];
  return [st.mail && !p.nomail ? row(st.mail, 'דואר רשום') : null, st.door ? row(st.door, 'משלוח עד הדלת') : null].filter(Boolean);
};
// מדיניות החזרות לגוגל, כמו בעמוד המשלוחים וההחזרות: מוצר עם שם או תמונה - אין ביטול; מוצר רגיל - 14 ימים.
// כשההתאמה האישית היא רק אפשרות (למשל חריטה בתוספת, או בחירת אות או נוסח) זה תלוי בהזמנה, ולכן לא מצהירים כלום
const returnLd = p => {
  const o = p.opts || [], txt = o.filter(x => x.t === 'text' || x.t === 'textarea');
  const cat = p.noSketch || txt.some(x => !x.opt) ? 'MerchantReturnNotPermitted' : o.length ? null : 'MerchantReturnFiniteReturnWindow';
  return cat && { '@type': 'MerchantReturnPolicy', applicableCountry: 'IL', returnPolicyCategory: 'https://schema.org/' + cat, ...(cat.includes('Finite') ? { merchantReturnDays: 14 } : {}) };
};
const cardList = ps => `<ul>${ps.map(p => `<li><a href="/p/${p.id}">${esc(p.name)}</a> - ${esc(p.price)} ₪</li>`).join('')}</ul>`;

// דף הבית כפי שגוגל מקבל אותו, עוד לפני שהסקריפט רץ: אותה כותרת, קטגוריות ומוצרים שרואים באתר
// אותו מוצר בשתי קטגוריות (שדה twin) מופיע פעם אחת ברשימות של כל המוצרים, כמו באתר
const uniq = L => { const seen = new Set(); return L.filter(p => !p.twin || (!seen.has(p.twin) && seen.add(p.twin))).map(p => p.twin ? { ...p, name: p.name.split(' - ')[0] } : p); };
const infoBody = (p, st) => {
  const o = p.opts || [], txt = o.some(x => x.t === 'text' || x.t === 'textarea');
  return `<p>${st.prep ? `<b>זמן ייצור:</b> ${esc(st.prep)}${p.noSketch ? ' מקבלת התשלום וכל התמונות' : ''}. ` : ''}${st.delivery ? `<b>משלוח:</b> ${esc(st.delivery)}, או איסוף עצמי חינם${st.pickup ? ' מ' + esc(st.pickup) : ''} בתיאום מראש.` : ''}</p>${!p.noSketch && txt ? '<p><b>שמות וטקסטים:</b> מעבירים בכתב בלבד, והבדיקה באחריות המזמין/ה.</p>' : ''}${(p.noSketch || txt) && st.nocancel ? `<p><b>ביטולים:</b> ${esc(st.nocancel)}</p>` : ''}`;
};
function homeBody({ products, cats, pages, store }) {
  const h = pages.home || {};
  const live = cats.filter(c => products.some(p => inCat(p, c.id)));
  const top = live.filter(c => !c.sub);
  const card = p => `<article class="card"><a class="im" href="/p/${p.id}">${p.images[0] ? `<div class="ph"><img src="/${encodeURI(p.images[0])}" alt="${esc(alt(p, p.images[0]))}" loading="lazy" decoding="async"></div>` : ''}</a><div class="bd"><h3><a href="/p/${p.id}">${esc(p.name)}</a></h3><span class="price">${p.perLetter ? 'החל מ־' : ''}${esc(p.price)} ₪</span></div></article>`;
  return `<div data-ssr><section class="hero"><div class="tx"><h1>${esc(h.h1)}</h1><div class="dv">♥</div><p>${esc(h.sub)}</p><a class="btn" href="/shop">למתנה המושלמת <span aria-hidden="true">←</span></a></div>
<div class="ph">${h.img || ''}</div></section>
<section class="band"><div class="wrap"><div class="st"><h2>הקטגוריות שלנו</h2></div><div class="cats">${top.map(c => `<a href="/c/${c.id}">${esc(c.name)}</a>`).join('')}</div></div></section>
<section class="band"><div class="wrap"><div class="st"><h2>המוצרים שלנו</h2></div><div class="grid">${uniq(products).map(card).join('')}</div></div></section>
${store.howto.length ? `<section class="band"><div class="wrap"><div class="st"><h2>איך מזמינים?</h2></div>${store.howto.map(([, t, d]) => `<h3>${esc(t)}</h3><p>${esc(d)}</p>`).join('')}</div></section>` : ''}
${store.reviews.length ? `<section class="band"><div class="wrap"><div class="st"><h2>מה הלקוחות אומרים</h2></div>${store.reviews.map(([n, t]) => `<blockquote>${esc(t)} - ${esc(n)}</blockquote>`).join('')}</div></section>` : ''}</div>`;
}

function sitemap({ products, cats }) {
  const live = cats.filter(c => products.some(p => inCat(p, c.id)));
  const urls = ['/', '/shop', ...live.map(c => '/c/' + c.id), ...products.map(p => '/p/' + p.id),
    ...['groups', 'about', 'faq', 'contact', 'shipping'].map(k => '/' + k)];
  const pics = new Map(products.map(p => ['/p/' + p.id, p.images]));
  const body = urls.map(u => `  <url><loc>${SITE}${u}</loc>${(pics.get(u) || []).map(s => `<image:image><image:loc>${esc(abs(s))}</image:loc></image:image>`).join('')}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === 'www.pinkbox.co.il' && url.pathname !== '/BingSiteAuth.xml') return Response.redirect(SITE + url.pathname + url.search, 301);
    if (req.method !== 'GET' && req.method !== 'HEAD') return env.ASSETS.fetch(req);
    // דף "פותחים בקרוב" עד ההשקה. קישור סודי לבעלת האתר: ?open=pink2026
    if (Date.now() < LAUNCH) {
      if (url.searchParams.get('open') === OPEN_KEY) {
        url.searchParams.delete('open');
        return new Response(null, { status: 302, headers: { Location: url.pathname + url.search, 'Set-Cookie': 'pb_open=1; Max-Age=2592000; Path=/; Secure; SameSite=Lax', 'Cache-Control': 'no-store' } });
      }
      const isPage = !/^\/(admin|img|data|preview)(\/|$)/.test(url.pathname) && (!/\.[a-z0-9]{2,5}$/i.test(url.pathname) || /\.html$/i.test(url.pathname));
      if (isPage && !/(?:^|;\s*)pb_open=1/.test(req.headers.get('Cookie') || '')) {
        let r = await env.ASSETS.fetch(new Request(new URL('/preview/soon.html', url)));
        if (r.status >= 300 && r.status < 400) r = await env.ASSETS.fetch(new Request(new URL(r.headers.get('Location'), url)));
        const bot = /googlebot|bingbot|yandex|duckduckbot|applebot|baiduspider/i.test(req.headers.get('User-Agent') || '');
        return new Response(r.body, { status: bot ? 503 : 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '86400' } });
      }
    }
    let path; try { path = decodeURI(url.pathname).replace(/\/+$/, '') || '/'; } catch (e) { path = url.pathname; }
    const parts = path.split('/').filter(Boolean);
    // נכסים אמיתיים (תמונות, קבצים) - ישירות
    if (/^(admin|img|data|preview)$/.test(parts[0] || '') || /\.[a-z0-9]{2,5}$/i.test(path)) {
      if (path === '/sitemap.xml') return sitemap(await load(env, url));
      return env.ASSETS.fetch(req);
    }
    const D = await load(env, url);
    let page = null, status = 200;
    if (parts[0] === 'p' && parts[1]) {
      const p = D.products.find(x => x.id === parts[1]);
      if (p) {
        const cat = D.cats.find(c => c.id === p.cat);
        const desc = cut(p.desc);
        const img = p.images[0] ? abs(p.images[0]) : null;
        page = {
          title: `${p.seo || p.name} | ${SN}`, desc, path: '/p/' + p.id, image: img,
          ld: [{
            '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.desc || p.name,
            image: p.images.map(abs), sku: p.id, brand: { '@type': 'Brand', name: 'Pink Box' },
            offers: {
              '@type': 'Offer', url: SITE + '/p/' + p.id, priceCurrency: 'ILS', price: String(+p.price || 0),
              availability: p.stock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition', seller: { '@type': 'Organization', name: 'Pink Box' },
              shippingDetails: shipLd(p, D.store), ...(returnLd(p) ? { hasMerchantReturnPolicy: returnLd(p) } : {})
            }
          }, crumbs([['דף הבית', '/'], ...(cat ? [[cat.name, '/c/' + cat.id]] : []), [p.name, '/p/' + p.id]])],
          body: `<div class="wrap"><nav class="crumbs"><a href="/">דף הבית</a>${cat ? ` / <a href="/c/${cat.id}">${esc(cat.name)}</a>` : ''}</nav>
<h1>${esc(p.name)}</h1>${p.images.map(src => `<img src="/${encodeURI(src)}" alt="${esc(alt(p, src))}" width="600" height="600" style="max-width:100%;height:auto">`).join('')}
<p>${p.perLetter ? 'החל מ־' : ''}${esc(p.price)} ₪${p.min > 1 ? ` · מינימום הזמנה ${esc(p.min)} יחידות` : ''}${p.packs ? ` · ${esc(String(p.packs).split(',').map(x => x.trim().replace(/^(\d+):(\d+)$/, '$1 יחידות: $2 ₪')).join(', '))} (כולל משלוח)` : ''}${p.bulkPrice ? ` · מ־${esc(p.bulkFrom)} יחידות ומעלה${p.bulkSame ? ' באותו עיצוב, באותם צבעים ועם אותו משפט' : ''}: ${esc(p.bulkPrice)} ₪ ליחידה` : ''}</p><p>${esc(p.desc)}</p>${infoBody(p, D.store)}</div>`
        };
      }
    } else if (parts[0] === 'c' && parts[1]) {
      const c = D.cats.find(x => x.id === parts[1]);
      const ps = c ? D.products.filter(p => inCat(p, c.id)) : [];
      if (c && ps.length) page = {
        title: `${c.seo || c.name} | ${SN}`, desc: c.intro, path: '/c/' + c.id, image: ps[0].images[0] ? abs(ps[0].images[0]) : null,
        ld: [crumbs([['דף הבית', '/'], [c.name, '/c/' + c.id]]), {
          '@context': 'https://schema.org', '@type': 'ItemList', name: c.name,
          itemListElement: ps.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + '/p/' + p.id, name: p.name }))
        }],
        body: `<div class="wrap"><h1>${esc(c.name)}</h1><p>${esc(c.intro)}</p>${cardList(ps)}${(D.catTxt[c.id] || []).map(([t, p]) => `<h2>${t}</h2><p>${p.replace(/data-wa='[^']*' /g, '').replace(/href='#p-([a-z0-9]+)'/g, "href='/p/$1'").replace(/href='#cat-([a-z]+)'/g, "href='/c/$1'").replace(/href='#([a-z]+)'/g, "href='/$1'")}</p>`).join('')}</div>`
      };
    } else if (parts.length === 1 && PAGES[parts[0]]) {
      const k = parts[0];
      page = {
        title: `${(D.pages[k] || {}).title || PAGES[k]} | ${SN}`, desc: (D.pages[k] || {}).desc, path: '/' + k, noindex: NOINDEX.has(k),
        body: k === 'shop' ? `<div class="wrap"><h1>כל המוצרים</h1>${cardList(uniq(D.products))}</div>` : (D.pages[k] || {}).body || ''
      };
    } else if (path === '/') {
      return new Response(D.html.replace('<main id="view" tabindex="-1"></main>', () => `<main id="view" tabindex="-1">${homeBody(D)}</main>`), {
        headers: {
          'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate',
          // קישור לבעלת האתר: ‎/?pinkme=1 - הביקורים שלה לא נספרים (עוגייה מהשרת מחזיקה יותר זמן בספארי)
          ...(/^[01]$/.test(url.searchParams.get('pinkme') || '') ? { 'cache-control': 'no-store', 'Set-Cookie': `pb_me=1; Max-Age=${url.searchParams.get('pinkme') === '1' ? 34560000 : 0}; Path=/; Secure; SameSite=Lax` } : {})
        }
      });
    }
    if (!page) { status = 404; page = { title: `הדף לא נמצא | ${SN}`, path, noindex: true }; }
    return new Response(inject(D.html, page), {
      status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' }
    });
  }
};
