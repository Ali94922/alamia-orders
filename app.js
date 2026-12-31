/* بيانات تجريبية — شركة العالمية للأغذية */
const SEED_CATS = [
  {id:'legumes', name:'بقوليات',           sub:'عدس • فول • حمص • لوبيا'},
  {id:'grains',  name:'محاصيل وحبوب',      sub:'أرز • قمح • شعير • سمسم'},
  {id:'herbs',   name:'أعشاب طبيعية',      sub:'بابونج • كركديه • نعناع'},
  {id:'meals',   name:'وجبات جاهزة',       sub:'تسخين دقيقتين — وجبات كاملة'}
];

const SEED_PRODUCTS = [
  /* ---------- بقوليات ---------- */
  {id:1, cat:'legumes', name:'عدس أصفر مصري', unit:'كيلو', price:78,
   desc:'عدس أصفر مصري درجة أولى، منقّى ومغسول، حبة كاملة من غير شوائب. مناسب للشوربة والكشري.'},
  {id:2, cat:'legumes', name:'عدس بجبة', unit:'كيلو', price:84,
   desc:'عدس بجبة كبير الحبة، فرز مصري، لونه بني غامق متجانس. يطبخ بسرعة ومش بيفتح.'},
  {id:3, cat:'legumes', name:'فول بلدي مدشوش', unit:'كيلو', price:46,
   desc:'فول بلدي مدشوش خشونة متوسطة، تنظيف يدوي. مناسب للفول المدمس والطبيخ.'},
  {id:4, cat:'legumes', name:'حمص حبة', unit:'كيلو', price:95,
   desc:'حمص حبة صحيح، حجم متوسط إلى كبير، منقّى من الحصى والحبات المكسورة.'},
  {id:5, cat:'legumes', name:'لوبيا بيضاء', unit:'كيلو', price:88,
   desc:'لوبيا بيضاء ناعمة القشرة، حبة متجانسة، تصلح للطبيخ والسلطات.'},
  {id:6, cat:'legumes', name:'فاصوليا بيضاء', unit:'كيلو', price:92,
   desc:'فاصوليا بيضاء كبيرة الحبة، منقّاة يدويًا، لون أبيض ناصع من غير تبقيع.'},
  {id:7, cat:'legumes', name:'ترمس مصري', unit:'كيلو', price:70,
   desc:'ترمس حبة كبيرة، مرارة قليلة، جاهز للنقع والسلق.'},
  {id:8, cat:'legumes', name:'فول صويا', unit:'كيلو', price:55,
   desc:'فول صويا حبة كاملة، نسبة بروتين عالية، مناسب للتجارة والتصنيع.'},

  /* ---------- محاصيل وحبوب ---------- */
  {id:9,  cat:'grains', name:'أرز مصري رفيع', unit:'كيلو', price:42,
   desc:'أرز مصري رفيع الحبة، مضروب ومفرول، من غير رجيع. تعبئة 1 كجم.'},
  {id:10, cat:'grains', name:'أرز مصري — كرتونة 10 كجم', unit:'كرتونة', price:395,
   desc:'كرتونة 10 كجم أرز مصري رفيع (10 أكياس × 1 كجم). سعر الكرتونة كاملة.'},
  {id:11, cat:'grains', name:'قمح بلدي', unit:'كيلو', price:24,
   desc:'قمح بلدي نضيف، درجة رطوبة منخفضة، مناسب للطحن والتجارة بالجملة.'},
  {id:12, cat:'grains', name:'ذرة صفراء', unit:'كيلو', price:19,
   desc:'ذرة صفراء مجففة، حبة سليمة، مناسبة للأعلاف والتصنيع.'},
  {id:13, cat:'grains', name:'شعير', unit:'كيلو', price:26,
   desc:'شعير مجروش أو حبة كاملة حسب الطلب، نظيف ومصفّى.'},
  {id:14, cat:'grains', name:'سمسم مقشور', unit:'كيلو', price:145,
   desc:'سمسم مقشور أبيض، تحميص خفيف اختياري، رائحة طبيعية قوية.'},
  {id:15, cat:'grains', name:'حلبة حبة', unit:'كيلو', price:60,
   desc:'حلبة حبة كاملة، لون ذهبي، منقّاة من الشوائب.'},
  {id:16, cat:'grains', name:'بذور كتان', unit:'كيلو', price:65,
   desc:'بذور كتان بني، حبة كاملة، تعبئة محكمة تحافظ على الزيوت الطبيعية.'},

  /* ---------- أعشاب طبيعية ---------- */
  {id:17, cat:'herbs', name:'بابونج مجفف', unit:'كيلو', price:320,
   desc:'زهور بابونج مجففة طبيعيًا في الظل، لونها ذهبي ورائحتها قوية. من غير إضافات.'},
  {id:18, cat:'herbs', name:'كركديه', unit:'كيلو', price:240,
   desc:'كركديه أحمر فاتح اللون، أوراق كبيرة، تجفيف طبيعي يحافظ على اللون والحموضة.'},
  {id:19, cat:'herbs', name:'نعناع مجفف', unit:'كيلو', price:260,
   desc:'نعناع بلدي مجفف، ورق كامل مش مفروم، رائحة نفّاذة.'},
  {id:20, cat:'herbs', name:'ينسون', unit:'كيلو', price:210,
   desc:'ينسون حبة نظيفة، رائحة حلوة، مناسب للتحويج والمشروبات.'},
  {id:21, cat:'herbs', name:'حبة البركة', unit:'كيلو', price:180,
   desc:'حبة البركة (الحبة السوداء) مصري، حبة لامعة ونسبة زيوت عالية.'},
  {id:22, cat:'herbs', name:'زعتر بلدي', unit:'كيلو', price:150,
   desc:'زعتر بلدي مجفف، أوراق خضراء، من غير ملح ولا إضافات.'},
  {id:23, cat:'herbs', name:'إكليل الجبل (روزماري)', unit:'كيلو', price:190,
   desc:'روزماري مجفف، أوراق إبرية كاملة، رائحة قوية، مناسب للتوابل واللحوم.'},
  {id:24, cat:'herbs', name:'شمر', unit:'كيلو', price:175,
   desc:'بذور شمر نظيفة، طعم حلو خفيف، تستخدم في المشروبات والتوابل.'},

  /* ---------- وجبات جاهزة ---------- */
  {id:25, cat:'meals', name:'كشري بالصلصة', unit:'وجبة 400 جم', price:65,
   desc:'كشري مصري: أرز وعدس ومكرونة، مع صلصة طماطم وبصل مقلي. تسخين دقيقتين في الميكروويف.'},
  {id:26, cat:'meals', name:'ملوخية بالفراخ', unit:'وجبة 400 جم', price:95,
   desc:'ملوخية خضراء بالفراخ البلدية، مسبكة على الطريقة المصرية، مع أرز أبيض.'},
  {id:27, cat:'meals', name:'بامية باللحمة', unit:'وجبة 400 جم', price:120,
   desc:'بامية صغيرة باللحمة الضاني وصلصة طماطم، طبيخ بيتي على نار هادية.'},
  {id:28, cat:'meals', name:'محشي ورق عنب', unit:'وجبة 400 جم', price:110,
   desc:'ورق عنب محشي أرز بالبقدونس والطماطم، محشي يدوي بزيت زيتون مع صلصة.'},
  {id:29, cat:'meals', name:'كفتة بالصوص', unit:'وجبة 400 جم', price:130,
   desc:'كفتة لحمة بلدي مشوية في صينية مع صلصة طماطم وبطاطس، تكفي فرد.'},
  {id:30, cat:'meals', name:'شوربة عدس', unit:'وجبة 400 جم', price:45,
   desc:'شوربة عدس أصفر كريمية مع كمون وليمون، جاهزة على النار في 3 دقائق.'}
];

/* ================= التطبيق ================= */
const CART_KEY = 'alamia_cart_v1';
const ORD_KEY  = 'alamia_orders_v1';
const state = { cat: 'all', q: '', adminTab: 'items', adminFilter: 'all' };

const $ = s => document.querySelector(s);
const _mem = {};
const LS = (() => { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return localStorage; }
  catch (e) { return { getItem: k => (k in _mem ? _mem[k] : null), setItem: (k, v) => { _mem[k] = String(v); }, removeItem: k => { delete _mem[k]; } }; } })();
const app = () => document.getElementById('app');
const P = id => PRODUCTS.find(p => String(p.id) === String(id));
const money = n => Number(n).toLocaleString('en-US');
const catName = id => (CATS.find(c => c.id === id) || {}).name || 'بدون قسم';
const MENU = () => PRODUCTS.filter(p => p.visible !== false);
const imgFor = p => p.img || ph(p.cat);
const PAY = {
  cod:      { name: 'الدفع عند الاستلام', hint: 'بتدفع لما الأوردر يوصلك',
              note: '' },
  instapay: { name: 'إنستاباي / تحويل',  hint: 'فريق البيع هيتواصل معاك لتأكيد التحويل',
              note: 'مفيش بوابة دفع أونلاين في النسخة التجريبية — التحويل بيتأكد مع فريق البيع قبل التسليم.' },
  card:     { name: 'بطاقة بنكية (فيزا / ماستركارد)', hint: 'الدفع على بوابة دفع آمنة',
              note: 'الدفع بالبطاقة بيتم على بوابة دفع آمنة، وإحنا ما بنخزّنش أرقام كروت ولا CVV. في النسخة التجريبية بيتسجل الاختيار بس، وصفحة الدفع بتتفتح في النسخة النهائية.' }
};
const payKey = o => (o && o.payment && PAY[o.payment]) ? o.payment : 'cod';
const payName = o => PAY[payKey(o)].name;
const instaCfg = () => Object.assign({ number: '01063863717', demo: true },
  (typeof window !== 'undefined' && window.APP_CONFIG && window.APP_CONFIG.instapay) || {});
const instaNumber = () => String(instaCfg().number || '').trim();
const instaDemo = () => !!instaCfg().demo;

/* ---------- إشعار العميل (محلي، بدون سيرفر) ---------- */
const NOTIFY_KEY = 'alamia_notify_dismiss';
const notifySupported = () => ('Notification' in window) && ('serviceWorker' in navigator);
const notifyPerm = () => notifySupported() ? Notification.permission : 'unsupported';
const notifyDismissed = () => { const t = Number(LS.getItem(NOTIFY_KEY) || 0); return t && (Date.now() - t) < 14 * 864e5; };
function hideInstallForNotify() {
  const b = document.getElementById('install');
  if (b && !b.hidden) { b.dataset.was = '1'; b.hidden = true; }
}
function restoreInstallAfterNotify() {
  const b = document.getElementById('install');
  if (!b || standalone() || installHiddenRecently()) return;
  if (b.dataset.was === '1' || installEvt) { b.dataset.was = ''; b.hidden = false; }
}
function showNotifyBanner() {
  const b = document.getElementById('notify');
  if (!b || standalone() === undefined) return;
  hideInstallForNotify();
  b.hidden = false;
}
function maybeAskNotify() {
  if (notifyPerm() !== 'default') return;
  if (notifyDismissed()) return;
  const b = document.getElementById('notify');
  if (b && !b.hidden) return;
  showNotifyBanner();
}
async function askNotifyPermission() {
  const b = document.getElementById('notify');
  try {
    const res = await Notification.requestPermission();
    if (b) b.hidden = true;
    if (res === 'granted') toast('الإشعارات اتفعلت ✓ هنبلغك أول ما أوردرك يتسجل');
    else { LS.setItem(NOTIFY_KEY, String(Date.now())); toast('مفيش مشكلة — هنعرضلك تأكيد الأوردر في الصفحة'); }
  } catch (e) {
    if (b) b.hidden = true;
    LS.setItem(NOTIFY_KEY, String(Date.now()));
  }
  restoreInstallAfterNotify();
}
const NOTIFY_TITLE = 'تم استلام طلبك';
const PAY_SHORT = { cod: 'الدفع عند الاستلام', instapay: 'إنستاباي / تحويل', card: 'بطاقة بنكية' };
function notifyBody(o) {
  const k = o && o.payment && PAY_SHORT[o.payment] ? o.payment : null;
  return k
    ? `شكراً على استخدام منتجنا — طريقة الدفع: ${PAY_SHORT[k]} — هنكلمك لتأكيد الطلب`
    : 'شكراً على استخدام منتجنا — هنكلمك لتأكيد الطلب';
}
async function notifyOrder(o, bodyText) {
  const title = NOTIFY_TITLE;
  const body = bodyText || notifyBody(o);
  if (notifyPerm() !== 'granted') return false;
  try {
    const reg = await navigator.serviceWorker.ready;
    if (!reg || !reg.showNotification) return false;
    await reg.showNotification(title, {
      body, icon: './icon-192.png', badge: './icon-192.png',
      tag: 'alamia-order-' + o.code, renotify: true,
      dir: 'rtl', lang: 'ar', vibrate: [90, 50, 90],
      data: { url: './#/done/' + o.id }
    });
    return true;
  } catch (e) { return false; }
}
function fillNotifyState(ok, bodyText) {
  const el = document.getElementById('notify-state');
  if (!el || ok) return;   // لو الإشعار ظهر مش محتاجين تنبيه إضافي
  el.innerHTML = `<div class="notifyok">${ICON.tick.replace('width="38" height="38"','width="16" height="16"')}<span><b>${NOTIFY_TITLE}</b><br>${esc(bodyText || '')}</span></div>`;
}
const standalone = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;

/* ---------- تخزين محلي: IndexedDB مع بديل localStorage ---------- */
const DB_NAME = 'alamia_db_v1', STORE = 'kv';
let _dbp = null;
function idb() {
  if (_dbp) return _dbp;
  _dbp = new Promise((res, rej) => {
    try {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
      r.onblocked = () => rej(new Error('blocked'));
    } catch (e) { rej(e); }
  });
  return _dbp;
}
async function kvGet(k) {
  try {
    const db = await idb();
    const v = await new Promise((res, rej) => {
      const t = db.transaction(STORE, 'readonly').objectStore(STORE).get(k);
      t.onsuccess = () => res(t.result); t.onerror = () => rej(t.error);
    });
    if (v !== undefined && v !== null) return v;
  } catch (e) {}
  try { const raw = LS.getItem('alamia_' + k); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
}
async function kvSet(k, v) {
  try {
    const db = await idb();
    await new Promise((res, rej) => {
      const t = db.transaction(STORE, 'readwrite').objectStore(STORE).put(v, k);
      t.onsuccess = () => res(); t.onerror = () => rej(t.error);
    });
    return true;
  } catch (e) {
    try { LS.setItem('alamia_' + k, JSON.stringify(v)); return true; } catch (e2) { toast('المتصفح رفض يحفظ التعديل'); return false; }
  }
}

/* ================= طبقة البيانات (local / remote) =================
   كل قراءة وكتابة للأوردرات والمنتجات والأقسام بتعدي من هنا.
   الواجهة ما تعرفش إذا كان التخزين محلي ولا على سيرفر.
   الوضع بيتحدد من config.js (window.APP_CONFIG.mode). */
const CFG = Object.assign({ mode: 'local', apiBase: '', timeoutMs: 12000 }, (typeof window !== 'undefined' && window.APP_CONFIG) || {});

function apiUrl(path) {
  const base = String(CFG.apiBase || '').replace(/\/+$/, '');
  return base + path;
}
async function api(path, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), CFG.timeoutMs);
  try {
    const res = await fetch(apiUrl(path), Object.assign({
      signal: ctrl.signal,
      headers: Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {})
    }, opts, { body: opts.body ? JSON.stringify(opts.body) : undefined }));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const txt = await res.text();
    return txt ? JSON.parse(txt) : null;
  } finally { clearTimeout(t); }
}


/* ================= وضع فايربيست (تخزين أونلاين) =================
   الأوردرات والمنيو بيتخزنوا في Cloud Firestore (خطة Spark المجانية)
   عشان كل الأجهزة تشوف نفس البيانات. */
const FB = Object.assign({ projectId: '', apiKey: '' },
  (typeof window !== 'undefined' && window.APP_CONFIG && window.APP_CONFIG.firebase) || {});
const fbBase = () => `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents`;

function toFs(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'string') return { stringValue: v };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toFs) } };
  if (typeof v === 'object') {
    const f = {};
    Object.keys(v).forEach(k => { if (v[k] !== undefined) f[k] = toFs(v[k]); });
    return { mapValue: { fields: f } };
  }
  return { stringValue: String(v) };
}
function fromFs(v) {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('timestampValue' in v) return v.timestampValue;
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromFs);
  if ('mapValue' in v) {
    const o = {}, f = v.mapValue.fields || {};
    Object.keys(f).forEach(k => { o[k] = fromFs(f[k]); });
    return o;
  }
  return null;
}
const toFields = obj => {
  const f = {};
  Object.keys(obj).forEach(k => { if (obj[k] !== undefined) f[k] = toFs(obj[k]); });
  return f;
};
const fromDoc = d => {
  const o = {}, f = (d && d.fields) || {};
  Object.keys(f).forEach(k => { o[k] = fromFs(f[k]); });
  return o;
};

async function fsRequest(path, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), CFG.timeoutMs || 12000);
  const sep = path.indexOf('?') >= 0 ? '&' : '?';
  const url = fbBase() + '/' + path + sep + 'key=' + encodeURIComponent(FB.apiKey);
  try {
    const res = await fetch(url, Object.assign({
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json' }
    }, opts, { body: opts.body ? JSON.stringify(opts.body) : undefined }));
    if (res.status === 404) return null;
    const txt = await res.text();
    if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + txt.slice(0, 160));
    return txt ? JSON.parse(txt) : null;
  } finally { clearTimeout(t); }
}

const Store = {
  mode: CFG.mode === 'remote' ? 'remote' : (CFG.mode === 'firebase' ? 'firebase' : 'local'),

  /* ---------- محلي ---------- */
  local: {
    async products() { const v = await kvGet('products'); return Array.isArray(v) ? v : null; },
    async saveProducts(list) { return kvSet('products', list); },
    async cats() { const v = await kvGet('cats'); return Array.isArray(v) ? v : null; },
    async saveCats(list) { return kvSet('cats', list); },
    async orders() { try { return JSON.parse(LS.getItem(ORD_KEY)) || []; } catch (e) { return []; } },
    async createOrder(o) { const os = await this.orders(); os.unshift(o); LS.setItem(ORD_KEY, JSON.stringify(os)); return o; },
    async updateOrder(o) { const os = await this.orders(); const i = os.findIndex(x => String(x.id) === String(o.id)); if (i >= 0) os[i] = o; else os.unshift(o); LS.setItem(ORD_KEY, JSON.stringify(os)); return o; }
  },

  /* ---------- سيرفر ---------- */
  remote: {
    async products() { return await api('/products', { method: 'GET' }); },
    async saveProducts(list) { return await api('/products', { method: 'POST', body: { products: list } }); },
    async cats() { try { return await api('/categories', { method: 'GET' }); } catch (e) { return null; } },
    async saveCats(list) { try { return await api('/categories', { method: 'POST', body: { categories: list } }); } catch (e) { return null; } },
    async orders() { return (await api('/orders', { method: 'GET' })) || []; },
    async createOrder(o) { return await api('/orders', { method: 'POST', body: o }); },
    async updateOrder(o) { return await api('/orders/' + encodeURIComponent(o.id), { method: 'PATCH', body: { status: o.status, payment: o.payment } }); }
  },

  /* ---------- فايربيست ---------- */
  firebase: {
    async products() {
      const r = await fsRequest('meta/menu');
      const v = r && r.fields && r.fields.products ? fromFs(r.fields.products) : null;
      return Array.isArray(v) ? v : null;
    },
    async saveProducts(list) {
      await fsRequest('meta/menu?updateMask.fieldPaths=products', { method: 'PATCH', body: { fields: { products: toFs(list) } } });
      return true;
    },
    async cats() {
      const r = await fsRequest('meta/menu');
      const v = r && r.fields && r.fields.cats ? fromFs(r.fields.cats) : null;
      return Array.isArray(v) ? v : null;
    },
    async saveCats(list) {
      await fsRequest('meta/menu?updateMask.fieldPaths=cats', { method: 'PATCH', body: { fields: { cats: toFs(list) } } });
      return true;
    },
    async orders() {
      const out = [];
      let token = '';
      for (let i = 0; i < 10; i++) {
        const q = 'orders?pageSize=300' + (token ? '&pageToken=' + encodeURIComponent(token) : '');
        const r = await fsRequest(q);
        (r && r.documents ? r.documents : []).forEach(d => out.push(fromDoc(d)));
        token = (r && r.nextPageToken) || '';
        if (!token) break;
      }
      out.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
      return out;
    },
    async createOrder(o) {
      await fsRequest('orders?documentId=' + encodeURIComponent(o.id), { method: 'POST', body: { fields: toFields(o) } });
      return o;
    },
    async updateOrder(o) {
      await fsRequest('orders/' + encodeURIComponent(o.id), { method: 'PATCH', body: { fields: toFields(o) } });
      return o;
    }
  },
  get impl() { return this.mode === 'remote' ? this.remote : this.mode === 'firebase' ? this.firebase : this.local; },
  async products() { return await this.impl.products(); },
  async saveProducts(l) { return await this.impl.saveProducts(l); },
  async cats() { return await this.impl.cats(); },
  async saveCats(l) { return await this.impl.saveCats(l); },
  async orders() { return await this.impl.orders(); },
  async createOrder(o) { return await this.impl.createOrder(o); },
  async updateOrder(o) { return await this.impl.updateOrder(o); }
};
async function storageGuard(promise, what) {
  try { return await promise; } catch (e) { toast('مش قدرنا نحفظ ' + what + ' — جرّب تاني'); return null; }
}

/* ---------- بيانات المنيو ---------- */
let CATS = SEED_CATS.slice();
let PRODUCTS = [];
let dataReady = false;

async function loadData() {
  let c = null, p = null;
  try { c = await Store.cats(); } catch (e) {}
  try { p = await Store.products(); } catch (e) {}
  if (Array.isArray(c) && c.length) CATS = c;
  if (Array.isArray(p) && p.length) {
    PRODUCTS = p.map(x => ({ ...x, visible: x.visible !== false }));
  } else {
    /* لو مفيش منيو أونلاين، ناخد المنيو المحفوظ على المتصفح (لو موجود) قبل البذرة */
    let localMenu = null;
    if (Store.mode === 'firebase') { try { localMenu = await kvGet('products'); } catch (e) {} }
    PRODUCTS = (Array.isArray(localMenu) && localMenu.length)
      ? localMenu.map(x => ({ ...x, visible: x.visible !== false }))
      : SEED_PRODUCTS.map(x => ({ ...x, visible: true }));
    await storageGuard(Store.saveProducts(PRODUCTS), 'المنيو');
  }
  try { const os = await Store.orders(); ORDERS = Array.isArray(os) ? os : []; } catch (e) { ORDERS = []; }
  await migrateLocalOrders();
  dataReady = true;
}

/* ---------- نقل الأوردرات القديمة من المتصفح للسحابة (مرة واحدة) ---------- */
async function migrateLocalOrders() {
  if (Store.mode !== 'firebase') return;
  if (LS.getItem('alamia_cloud_migrated_v1')) return;
  try {
    let local = [];
    try { local = JSON.parse(LS.getItem(ORD_KEY)) || []; } catch (e) {}
    if (Array.isArray(local) && local.length) {
      const have = {};
      ORDERS.forEach(o => { if (o && o.id) have[String(o.id)] = 1; });
      const missing = local.filter(o => o && o.id && !have[String(o.id)]);
      for (const o of missing) {
        try { await Store.createOrder(o); ORDERS.push(o); } catch (e) {}
      }
      if (missing.length) ORDERS.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    }
    LS.setItem('alamia_cloud_migrated_v1', '1');
  } catch (e) {}
}

const saveProducts = () => storageGuard(Store.saveProducts(PRODUCTS), 'المنيو');
const saveCats = () => storageGuard(Store.saveCats(CATS), 'الأقسام');

/* ---------- السلة والأوردرات ---------- */
function getCart() { try { return JSON.parse(LS.getItem(CART_KEY)) || {}; } catch (e) { return {}; } }
function setCart(c) { LS.setItem(CART_KEY, JSON.stringify(c)); }
let ORDERS = [];
function getOrders() { return ORDERS; }
function setOrders(o) { ORDERS = Array.isArray(o) ? o : []; }
function cartCount() { const c = getCart(); return Object.values(c).reduce((a, b) => a + b, 0); }
function cartTotal() { const c = getCart(); return Object.keys(c).reduce((s, id) => s + (P(id) ? P(id).price * c[id] : 0), 0); }

/* ---------- صور بديلة (SVG) ---------- */
function ph(cat) {
  const pal = {
    legumes: ['#EFF3E2', '#D8E3C1', '#7E9A55'],
    grains:  ['#FBF2DC', '#EEDCB0', '#AE8845'],
    herbs:   ['#E9F3E7', '#CDE5C9', '#5A8A53'],
    meals:   ['#FBEFE4', '#F2D7C2', '#B2754A']
  }[cat] || ['#F1F1EC', '#DDDDD3', '#8A8A7A'];
  const c = pal[2];
  const icons = {
    legumes: `<g fill="${c}" opacity=".5">
      <ellipse cx="150" cy="160" rx="44" ry="31" transform="rotate(-22 150 160)"/>
      <ellipse cx="252" cy="150" rx="40" ry="28" transform="rotate(16 252 150)"/>
      <ellipse cx="200" cy="238" rx="44" ry="31" transform="rotate(-8 200 238)"/>
      <ellipse cx="146" cy="258" rx="26" ry="19" transform="rotate(30 146 258)"/></g>`,
    grains: `<g stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".5">
      <path d="M200 300 L200 120"/></g>
      <g fill="${c}" opacity=".5">
      <ellipse cx="176" cy="150" rx="24" ry="14" transform="rotate(-30 176 150)"/>
      <ellipse cx="224" cy="150" rx="24" ry="14" transform="rotate(30 224 150)"/>
      <ellipse cx="176" cy="192" rx="24" ry="14" transform="rotate(-30 176 192)"/>
      <ellipse cx="224" cy="192" rx="24" ry="14" transform="rotate(30 224 192)"/>
      <ellipse cx="176" cy="234" rx="24" ry="14" transform="rotate(-30 176 234)"/>
      <ellipse cx="224" cy="234" rx="24" ry="14" transform="rotate(30 224 234)"/>
      <ellipse cx="200" cy="108" rx="15" ry="22"/></g>`,
    herbs: `<g fill="${c}" opacity=".5">
      <path d="M200 300 C120 268 118 176 200 112 C282 176 280 268 200 300 Z"/>
      <path d="M200 296 L200 132" stroke="${pal[1]}" stroke-width="6" opacity=".9"/></g>`,
    meals: `<g fill="${c}" opacity=".5">
      <path d="M112 200 h176 a88 88 0 0 1 -176 0 Z"/>
      <rect x="150" y="292" width="100" height="14" rx="7"/></g>
      <g stroke="${c}" stroke-width="9" stroke-linecap="round" opacity=".38" fill="none">
      <path d="M170 150 q14 -22 0 -44"/><path d="M200 140 q14 -24 0 -48"/><path d="M230 150 q14 -22 0 -44"/></g>`
  }[cat] || `<g fill="${c}" opacity=".45"><rect x="120" y="120" width="160" height="160" rx="26"/></g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="0 0 400 400">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${pal[0]}"/><stop offset="1" stop-color="${pal[1]}"/></linearGradient></defs>
    <rect width="400" height="400" fill="url(#g)"/>
    <circle cx="330" cy="70" r="60" fill="#ffffff" opacity=".28"/>
    <circle cx="64" cy="330" r="44" fill="#ffffff" opacity=".2"/>
    ${icons}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/* ---------- مساعدات ---------- */
function fmtTime(iso) {
  const d = new Date(iso);
  const h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()}/${d.getMonth() + 1} — ${(h % 12) || 12}:${m} ${h < 12 ? 'ص' : 'م'}`;
}
function ago(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 90) return 'منذ لحظات';
  const m = Math.round(s / 60);
  if (m < 60) return `منذ ${m} دقيقة`;
  const h = Math.round(m / 60);
  if (h < 24) return `منذ ${h} ساعة`;
  const dd = Math.round(h / 24);
  return dd === 1 ? 'منذ يوم' : `منذ ${dd} أيام`;
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
let toastT;
function toast(msg) {
  const t = $('#toast');
  t.firstElementChild.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2000);
}

/* ---------- السلة ---------- */
function addToCart(id, qty = 1) {
  const c = getCart(); c[id] = (c[id] || 0) + qty; setCart(c);
  toast(`تمت إضافة ${P(id).name} للسلة`);
  setTimeout(maybeAskNotify, 900);
}
function setQty(id, qty) {
  const c = getCart();
  if (qty <= 0) delete c[id]; else c[id] = qty;
  setCart(c);
}

/* ---------- أيقونات ---------- */
const ICON = {
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  plus: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`,
  bag: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1.4 11.2a1.6 1.6 0 0 1-1.6 1.8H6.2a1.6 1.6 0 0 1-1.6-1.8L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  tick: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>`,
  trash: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>`,
  info: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`,
  box: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9-5 9 5v8l-9 5-9-5V8Z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>`,
  gear: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6 2 2 0 1 1 14 4.6a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4Z"/></svg>`
};

/* ---------- الهيدر ---------- */
function topBar() {
  return `<div class="top">
    <div class="brand">
      <div class="logo">ع</div>
      <div class="brand-txt">
        <h1>العالمية للأغذية</h1>
        <p>محاصيل • بقوليات • أعشاب طبيعية • وجبات جاهزة</p>
      </div>
    </div>
    <div class="demo-badge"><span></span> نسخة تجريبية — الأسعار للعرض فقط</div>
    ${navigator.onLine === false ? '<div class="offline-pill">أوفلاين — بتشوف نسخة محفوظة على الجهاز</div>' : ''}
  </div>`;
}

function cartBar() {
  const n = cartCount(); if (!n) return '';
  return `<div class="cartbar"><div class="cartbar-in">
    <div class="cbi-right"><span class="n">${n} ${n === 1 ? 'صنف' : 'أصناف'} في السلة</span><span class="t">${money(cartTotal())} ج.م</span></div>
    <a class="go" href="#/cart">عرض السلة ${ICON.bag}</a>
  </div></div>`;
}

function foot() {
  return `<div class="foot">
    <b>العالمية للأغذية</b> — سموحة، ٢٤ شارع فوزي معاذ، الإسكندرية<br>
    الأسعار المعروضة تجريبية لأغراض العرض فقط<br>
    <a href="#/admin">لوحة التحكم</a>
  </div>`;
}

/* ---------- المنيو ---------- */
function productCard(p) {
  const q = getCart()[p.id] || 0;
  return `<div class="card cat-${esc(p.cat)}">
    <a class="thumb" href="#/p/${p.id}">
      <img class="${p.img ? '' : 'ph'}" src="${imgFor(p)}" alt="${esc(p.name)}" loading="lazy">
      <span class="unit-tag">${esc(p.unit)}</span>
    </a>
    <div class="card-body">
      <a href="#/p/${p.id}"><h3>${esc(p.name)}</h3></a>
      <div class="price-row">
        <span class="price">${money(p.price)} <small>ج.م</small></span>
        ${q ? `<div class="mini-step">
            <button data-act="dec" data-id="${p.id}" aria-label="تقليل">−</button><b>${q}</b>
            <button data-act="inc" data-id="${p.id}" aria-label="زيادة">+</button></div>`
          : `<button class="add" data-act="add" data-id="${p.id}" aria-label="أضف للسلة">${ICON.plus}</button>`}
      </div>
    </div>
  </div>`;
}

function gridFor(cat) {
  const q = state.q.trim();
  let list = MENU().filter(p => (cat === 'all' || p.cat === cat));
  if (q) list = MENU().filter(p => p.name.includes(q) || (p.desc || '').includes(q));
  if (!list.length) return `<div class="empty"><div class="ic">${ICON.box}</div><h3>مفيش منتج هنا</h3><p>${q ? 'جرّب كلمة تانية زي «عدس» أو «بابونج»' : 'ضيف أصناف من لوحة التحكم'}</p></div>`;
  return `<div class="grid">${list.map(productCard).join('')}</div>`;
}

function gridsHtml() {
  if (state.q.trim()) {
    const n = MENU().filter(p => p.name.includes(state.q.trim()) || (p.desc || '').includes(state.q.trim())).length;
    return `<div class="section-head"><h2>نتايج البحث</h2><span>${n} منتج</span></div>${gridFor('all')}`;
  }
  const cats = state.cat === 'all' ? CATS : CATS.filter(c => c.id === state.cat);
  const html = cats.map(c => {
    if (!MENU().some(p => p.cat === c.id)) return '';
    return `<div class="section-head" data-cat="${esc(c.id)}"><h2>${esc(c.name)}</h2><span>${esc(c.sub || '')}</span></div>${gridFor(c.id)}`;
  }).join('');
  return html || gridFor('all');
}

function viewHome() {
  const chips = [{ id: 'all', name: 'الكل' }, ...CATS]
    .map(c => `<button class="chip ${state.cat === c.id ? 'on' : ''}" data-act="cat" data-cat="${c.id}">${esc(c.name)}</button>`).join('');
  return `${topBar()}
    <div class="search-wrap"><div class="search">${ICON.search}
      <input id="q" type="search" placeholder="ابحث عن منتج… عدس، أرز، بابونج" value="${esc(state.q)}">
    </div></div>
    <div class="chips">${chips}</div>
    <div id="grids">${gridsHtml()}</div>
    ${foot()}
    ${cartBar()}`;
}

/* ---------- صفحة الصنف ---------- */
let pQty = 1;
function viewProduct(id) {
  const p = P(id);
  if (!p) return `${topBar()}<div class="empty"><h3>الصنف مش موجود</h3><p>ارجع للمنيو واختار تاني</p><a class="btn" href="#/">المنيو</a></div>`;
  const q = getCart()[p.id] || 0;
  return `<div class="page-head"><a class="back" href="#/">${ICON.back}</a><h1>${esc(p.name)}</h1></div>
    <div class="pd-hero cat-${esc(p.cat)}"><img class="${p.img ? '' : 'ph'}" src="${imgFor(p)}" alt="${esc(p.name)}"></div>
    <div class="pd-body">
      <div class="pd-meta"><span class="pill">${esc(catName(p.cat))}</span><span class="pill gold">متاح للتوريد</span></div>
      <div class="pd-price">${money(p.price)} <small>ج.م / ${esc(p.unit)}</small></div>
      <p class="pd-desc">${esc(p.desc || '')}</p>
      <div class="note">${ICON.info}<span>السعر تجريبي للعرض. السعر النهائي بيتحدد حسب الكمية وطريقة التوريد.</span></div>
      <div class="note" style="background:#F4F7F1;border-color:#D8E3D3;color:#3F5A42">${ICON.info}<span>وحدة البيع: <b>${esc(p.unit)}</b> — للجملة والكميات الكبيرة كلمنا.</span></div>
    </div>
    <div class="pd-actions"><div class="pd-actions-in">
      <div class="step"><button data-act="decp" data-id="${p.id}">−</button><b id="pq">${q || 1}</b><button data-act="incp" data-id="${p.id}">+</button></div>
      <button class="btn" data-act="addp" data-id="${p.id}">${ICON.bag} أضف للسلة</button>
    </div></div>
    ${cartBar()}`;
}

/* ---------- السلة ---------- */
let instaDone = false;
function renderPayPanel() {
  const box = document.getElementById('paypanel');
  if (!box) return;
  const sel = document.querySelector('input[name=pay]:checked');
  const k = sel ? sel.value : 'cod';
  if (k !== 'instapay') { box.innerHTML = ''; return; }
  const total = money(cartTotal());
  box.innerHTML = `<div class="instabox">
    <div class="insta-h">تحويل إنستاباي</div>
    <div class="insta-row"><span>الرقم</span><b dir="ltr" class="insta-num">${esc(instaNumber())}</b>${instaDemo() ? '<i class="insta-demo">رقم تجربة</i>' : ''}</div>
    <div class="insta-row"><span>المبلغ المطلوب</span><b>${total} ج.م</b></div>
    <div class="insta-btns">
      <button class="mini" data-act="copyinsta">انسخ الرقم</button>
      <button class="mini" data-act="openinsta">افتح إنستاباي</button>
    </div>
    <button class="btn wide insta-done ${instaDone ? 'ok' : ''}" data-act="instadone">${instaDone ? '✓ تم التحويل — كمّل الأوردر' : 'تم التحويل'}</button>
    <div class="insta-note">حوّل المبلغ على الرقم ده من تطبيق إنستاباي، وبعدين اضغط «تم التحويل» وكمّل الأوردر. فريق البيع بيتأكد التحويل قبل التسليم.</div>
  </div>`;
}

function viewCart() {
  const c = getCart();
  const ids = Object.keys(c).filter(id => P(id));
  if (!ids.length) {
    return `<div class="page-head"><a class="back" href="#/">${ICON.back}</a><h1>السلة</h1></div>
      <div class="empty"><div class="ic">${ICON.bag}</div><h3>السلة فاضية</h3><p>اختار منتجات من المنيو وابدأ أوردر</p>
      <a class="btn" href="#/" style="display:inline-flex;padding:11px 22px">اتفرج على المنيو</a></div>${foot()}`;
  }
  const lines = ids.map(id => {
    const p = P(id), q = c[id];
    return `<div class="line">
      <img src="${imgFor(p)}" alt="">
      <div class="li">
        <h4>${esc(p.name)}</h4>
        <p>${money(p.price)} ج.م / ${esc(p.unit)}</p>
        <b>${money(p.price * q)} ج.م</b>
      </div>
      <div class="line-side">
        <div class="mini-step"><button data-act="dec" data-id="${id}">−</button><b>${q}</b><button data-act="inc" data-id="${id}">+</button></div>
        <button class="rm" data-act="rm" data-id="${id}">${ICON.trash} شيل</button>
      </div>
    </div>`;
  }).join('');

  return `<div class="page-head"><a class="back" href="#/">${ICON.back}</a><h1>السلة</h1><span class="badge-count">${ids.length} أصناف</span></div>

  <div class="block"><div class="block-h">المنتجات <small>${ids.length} أصناف</small></div>${lines}</div>

  <div class="block">
    <div class="block-h">بيانات العميل <small>مطلوبة لتأكيد الأوردر</small></div>
    <div class="field" id="f-name"><label>الاسم</label><input id="c-name" placeholder="اسم العميل أو المحل"><div class="err">اكتب الاسم (٣ حروف على الأقل)</div></div>
    <div class="field" id="f-phone"><label>التليفون</label><input id="c-phone" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx"><div class="err">رقم موبايل مصري — 11 رقم يبدأ بـ 01</div></div>
    <div class="field" id="f-addr"><label>العنوان</label><input id="c-addr" placeholder="المحافظة، المنطقة، الشارع"><div class="err">اكتب العنوان بالتفصيل</div></div>
    <div class="field"><label>ملاحظات (اختياري)</label><textarea id="c-notes" placeholder="ميعاد التوصيل، تفاصيل الطلب، اسم المحل…"></textarea></div>
  </div>

  <div class="block">
    <div class="block-h">طريقة الدفع</div>
    <div class="paywrap">
      <label class="payopt">
        <input type="radio" name="pay" value="cod" checked>
        <span class="paybox"><b>${PAY.cod.name}</b><i>${PAY.cod.hint}</i></span>
      </label>
      <label class="payopt">
        <input type="radio" name="pay" value="instapay">
        <span class="paybox"><b>${PAY.instapay.name}</b><i>${PAY.instapay.hint}</i></span>
      </label>
      <label class="payopt">
        <input type="radio" name="pay" value="card">
        <span class="paybox"><b>${PAY.card.name}</b><i>${PAY.card.hint}</i></span>
      </label>
    </div>
    <div class="paynote" id="paynote" hidden></div>
    <div id="paypanel"></div>
  </div>

  <div class="block">
    <div class="block-h">ملخص الأوردر</div>
    <div class="sum"><span>عدد الأصناف</span><span>${ids.length}</span></div>
    <div class="sum"><span>عدد الوحدات</span><span>${cartCount()}</span></div>
    <div class="sum"><span>التوصيل</span><span>يتحدد مع فريق المبيعات</span></div>
    <div class="sum"><span>طريقة الدفع</span><span id="pay-sum">${PAY.cod.name}</span></div>
    <div class="sum total"><span>الإجمالي</span><b>${money(cartTotal())} ج.م</b></div>
    <div class="pad"><button class="btn wide" data-act="submit">إرسال الأوردر</button></div>
  </div>
  <div class="admin-note">الأسعار تجريبية للعرض. الأوردر بيتسجل أونلاين على طول وفريق البيع بيشوفه، وهنكلمك على التليفون لتأكيد التفاصيل والتوصيل.</div>
  ${foot()}`;
}

/* ---------- إرسال أوردر ---------- */
function submitOrder() {
  const name = $('#c-name').value.trim();
  const phone = $('#c-phone').value.replace(/[\s-]/g, '');
  const addr = $('#c-addr').value.trim();
  const notes = $('#c-notes').value.trim();
  const payEl = document.querySelector('input[name=pay]:checked');
  const payment = payEl && PAY[payEl.value] ? payEl.value : 'cod';
  const bad = [];
  const mark = (fid, ok) => { $('#' + fid).classList.toggle('bad', !ok); if (!ok) bad.push(fid); };
  mark('f-name', name.length >= 3);
  mark('f-phone', /^01\d{9}$/.test(phone));
  mark('f-addr', addr.length >= 8);
  if (bad.length) { $('#' + bad[0]).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }

  const c = getCart();
  const items = Object.keys(c).filter(id => P(id)).map(id => ({ id: P(id).id, name: P(id).name, unit: P(id).unit, price: P(id).price, qty: c[id] }));
  const orders = getOrders();
  const now = new Date();
  const day = orders.filter(o => new Date(o.createdAt).toDateString() === now.toDateString()).length + 1;
  const code = `ORD-${String(now.getDate()).padStart(2, '0')}${String(now.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(3, '0')}`;
  const awaiting = (payment === 'instapay' && instaDone);
  const order = {
    id: 'o' + Date.now(), code, createdAt: now.toISOString(),
    status: awaiting ? 'awaiting_payment' : 'new',
    customer: { name, phone, address: addr, notes }, payment, items,
    total: items.reduce((s, i) => s + i.price * i.qty, 0)
  };
  orders.unshift(order); setOrders(orders); setCart({}); instaDone = false;
  storageGuard(Store.createOrder(order), 'الأوردر');
  location.hash = '#/done/' + order.id;
  const nbody = notifyBody(order);
  notifyOrder(order, nbody).then(ok => setTimeout(() => fillNotifyState(ok, nbody), 250));
}

/* ---------- تأكيد الأوردر ---------- */
function viewDone(id) {
  const o = getOrders().find(x => x.id === id);
  if (!o) return `<div class="page-head"><a class="back" href="#/">${ICON.back}</a><h1>الأوردر</h1></div>
    <div class="empty"><h3>مش لاقي الأوردر ده</h3><p>يمكن الأوردر اتشال من المتصفح</p><a class="btn" href="#/">المنيو</a></div>`;
  const rows = o.items.map(i => `<div><span>${esc(i.name)} × ${i.qty}</span><span>${money(i.price * i.qty)} ج.م</span></div>`).join('');
  return `<div class="page-head"><a class="back" href="#/">${ICON.back}</a><h1>تم الإرسال</h1></div>
    <div class="done">
      <div class="tick">${ICON.tick}</div>
      <h2>تم استلام أوردرك</h2>
      <p>سجّلنا أوردرك باسم <b>${esc(o.customer.name)}</b><br>وهنكلمك على <b dir="ltr">${esc(o.customer.phone)}</b> لتأكيد التفاصيل والتوصيل.</p>
      <div class="ordno">${o.code}</div>
    </div>
    <div class="block" style="margin-top:18px">
      <div class="block-h">ملخص الأوردر <small>${fmtTime(o.createdAt)}</small></div>
      <div class="items-mini" style="padding-top:8px">${rows}</div>
      <div class="sum total"><span>الإجمالي</span><b>${money(o.total)} ج.م</b></div>
      <div style="height:10px"></div>
    </div>
    <div class="block">
      <div class="block-h">بيانات التوصيل</div>
      <div class="items-mini" style="padding-top:8px">
        <div><span>العنوان</span><span style="text-align:left">${esc(o.customer.address)}</span></div>
        ${o.customer.notes ? `<div><span>ملاحظات</span><span style="text-align:left">${esc(o.customer.notes)}</span></div>` : ''}
        <div><span>طريقة الدفع</span><span style="text-align:left">${payName(o)}${payKey(o) === 'instapay' ? ' — في انتظار تأكيد التحويل' : payKey(o) === 'card' ? ' — الدفع على بوابة آمنة (النسخة النهائية)' : ''}</span></div>
        <div><span>الحالة</span><span style="text-align:left">${statusText(o)}</span></div>
      </div>
      <div style="height:10px"></div>
    </div>
    <div id="notify-state" data-code="${esc(o.code)}"></div>
    <div class="pad" style="padding:0 16px"><a class="btn wide" href="#/" style="display:flex">كمّل تسوق</a></div>
    ${foot()}`;
}

/* ================= دخول فريق الشركة ================= */
const SESS_KEY = 'alamia_admin_session';
const DEMO_USER = 'admin', DEMO_PASS = '1234';
function isLogged() { try { const s = JSON.parse(LS.getItem(SESS_KEY) || 'null'); return !!(s && s.user === DEMO_USER && s.at && (Date.now() - s.at) < 12 * 3600e3); } catch (e) { return false; } }
function login(u, p) {
  if (String(u).trim() === DEMO_USER && String(p) === DEMO_PASS) {
    LS.setItem(SESS_KEY, JSON.stringify({ user: DEMO_USER, at: Date.now() }));
    return true;
  }
  return false;
}
function logout() { LS.removeItem(SESS_KEY); }

function viewLogin() {
  return `<div class="page-head"><a class="back" href="#/">${ICON.back}</a><h1>دخول فريق الشركة</h1></div>
    <div class="block" style="margin-top:6px">
      <div class="block-h">بيانات الدخول</div>
      <div class="field" id="l-user-f"><label>اسم المستخدم</label><input id="l-user" autocomplete="username" placeholder="admin"></div>
      <div class="field" id="l-pass-f"><label>كلمة السر</label><input id="l-pass" type="password" autocomplete="current-password" placeholder="••••"></div>
      <div class="err" id="l-err" style="display:none;color:#B3453C;font-size:11.5px;font-weight:700;padding:0 14px 6px">اسم المستخدم أو كلمة السر غلط</div>
      <div class="pad"><button class="btn wide" data-act="login">دخول</button></div>
    </div>
    <div class="admin-note">نسخة تجريبية — بيانات الدخول: admin / 1234<br>الدخول ده على المتصفح بس (مش حماية حقيقية)، وفي النسخة النهائية بيتحقق على السيرفر.</div>
    ${foot()}`;
}

/* ================= لوحة التحكم ================= */
function adminHead(sub) {
  return `<div class="page-head"><a class="back" href="#/">${ICON.back}</a><h1>لوحة التحكم</h1>
    <button class="mini" data-act="logout" style="margin-inline-start:auto">خروج</button>
    <span class="badge-count">${sub}</span></div>
  <div class="admin-banner">${ICON.info}<span>التعديلات بتتحفظ على المتصفح ده بس (على نفس الجهاز). مش متزامنة مع أجهزة تانية ولا مع السيرفر.</span></div>`;
}

function adminTabs() {
  return `<div class="tabs">
    <button class="tab ${state.adminTab === 'items' ? 'on' : ''}" data-act="atab" data-t="items">الأصناف (${PRODUCTS.length})</button>
    <button class="tab ${state.adminTab === 'orders' ? 'on' : ''}" data-act="atab" data-t="orders">الأوردرات (${getOrders().length})</button>
  </div>`;
}
function viewAdmin() {
  if (!isLogged()) return viewLogin();
  return state.adminTab === 'orders' ? adminOrders() : adminItems();
}

function adminItems() {
  const rows = PRODUCTS.length ? PRODUCTS.map(p => `
    <div class="aitem">
      <img src="${imgFor(p)}" alt="">
      <div class="ai">
        <h4>${esc(p.name)}</h4>
        <div class="aimeta"><b>${money(p.price)} ج.م</b><span>${esc(p.unit)}</span><span>${esc(catName(p.cat))}</span>${p.visible === false ? '<span class="offtag">مخفي</span>' : ''}</div>
      </div>
      <div class="aia">
        <button class="mini" data-act="ptoggle" data-id="${p.id}">${p.visible === false ? 'إظهار' : 'إخفاء'}</button>
        <a class="mini edit" href="#/admin/edit/${p.id}">تعديل</a>
        <button class="mini del" data-act="pdel" data-id="${p.id}">حذف</button>
      </div>
    </div>`).join('') : `<div class="empty"><div class="ic">${ICON.box}</div><h3>مفيش أصناف</h3><p>ابدأ بإضافة صنف جديد</p></div>`;

  return `${adminHead(PRODUCTS.length + ' صنف')}
    ${adminTabs()}
    <div class="pad" style="padding:0 16px 12px"><a class="btn wide" href="#/admin/new" style="display:flex">+ إضافة صنف جديد</a></div>
    <div class="alist">${rows}</div>
    <div class="block">
      <div class="block-h">نسخة احتياطية من المنيو <small>JSON</small></div>
      <div class="pad" style="display:flex;gap:8px;padding:12px 14px">
        <button class="mini" data-act="pexport" style="flex:1;padding:10px">تصدير المنيو</button>
        <label class="mini" style="flex:1;padding:10px;text-align:center;position:relative;overflow:hidden">استيراد منيو
          <input type="file" accept="application/json,.json" id="import-file" style="position:absolute;inset:0;opacity:0;font-size:0">
        </label>
      </div>
    </div>
    <div class="admin-note">الأسعار والأصناف هنا للعرض التجريبي. في النسخة النهائية البيانات بتتحفظ على سيرفر مشترك ولوحة إدارة بكلمة سر.</div>
    ${foot()}`;
}

let pendingImg = null, pendingImgCleared = false;
function viewItemForm(id) {
  const isNew = id === 'new';
  const p = isNew ? { name: '', price: '', unit: 'كيلو', cat: (CATS[0] || {}).id, desc: '', visible: true, img: '' } : P(id);
  if (!p) return `${adminHead('')}<div class="empty"><h3>الصنف مش موجود</h3><a class="btn" href="#/admin">رجوع</a></div>`;
  pendingImg = null; pendingImgCleared = false;
  const catOpts = CATS.map(c => `<option value="${c.id}" ${c.id === p.cat ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
  return `${adminHead(isNew ? 'صنف جديد' : 'تعديل صنف')}
    <div class="block">
      <div class="block-h">بيانات الصنف</div>
      <div class="field"><label>الاسم</label><input id="p-name" value="${esc(p.name)}" placeholder="مثال: عدس أصفر مصري"></div>
      <div class="field"><label>السعر (ج.م)</label><input id="p-price" type="number" inputmode="decimal" min="0" step="0.5" value="${esc(p.price)}" placeholder="0"></div>
      <div class="field"><label>الوحدة</label><input id="p-unit" value="${esc(p.unit)}" placeholder="كيلو / كرتونة / وجبة"></div>
      <div class="field"><label>القسم</label><select id="p-cat">${catOpts}<option value="__new">+ قسم جديد…</option></select></div>
      <div class="field" id="newcat-wrap" style="display:none"><label>اسم القسم الجديد</label><input id="p-newcat" placeholder="مثال: توابل"></div>
      <div class="field"><label>الوصف (اختياري)</label><textarea id="p-desc" placeholder="وصف قصير للصنف">${esc(p.desc || '')}</textarea></div>
    </div>
    <div class="block">
      <div class="block-h">الصورة</div>
      <div class="imgpick">
        <img id="p-img-prev" src="${p.img || ph(p.cat)}" alt="">
        <div class="imgpick-btns">
          <label class="mini" style="position:relative;overflow:hidden">رفع صورة من الجهاز
            <input type="file" accept="image/*" id="p-img-file" style="position:absolute;inset:0;opacity:0;font-size:0">
          </label>
          <button class="mini del" data-act="imgclear">حذف الصورة</button>
        </div>
      </div>
    </div>
    <div class="block">
      <div class="block-h">الحالة</div>
      <label class="switchrow"><span>ظاهر في المنيو</span>
        <span class="switch"><input type="checkbox" id="p-visible" ${p.visible === false ? '' : 'checked'}><i></i></span>
      </label>
    </div>
    <div class="pad" style="padding:0 16px 10px"><button class="btn wide" data-act="psave" data-id="${isNew ? 'new' : p.id}">حفظ</button></div>
    ${!isNew ? `<div class="pad" style="padding:0 16px 24px"><button class="mini del wide" data-act="pdel" data-id="${p.id}" style="width:100%;padding:12px">حذف الصنف نهائيًا</button></div>` : ''}
    ${foot()}`;
}

function readImageFile(file, cb) {
  const fr = new FileReader();
  fr.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 900;
      let w = img.width, h = img.height;
      if (Math.max(w, h) > max) { const s = max / Math.max(w, h); w = Math.round(w * s); h = Math.round(h * s); }
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      let out = cv.toDataURL('image/webp', 0.8);
      if (!out.startsWith('data:image/webp')) out = cv.toDataURL('image/jpeg', 0.82);
      cb(out);
    };
    img.onerror = () => toast('الصورة مش مقروءة');
    img.src = fr.result;
  };
  fr.onerror = () => toast('مش قدرنا نقرأ الملف');
  fr.readAsDataURL(file);
}

async function saveItem(id) {
  const name = $('#p-name').value.trim();
  const price = Number($('#p-price').value);
  const unit = $('#p-unit').value.trim() || 'وحدة';
  const desc = $('#p-desc').value.trim();
  const visible = $('#p-visible').checked;
  let cat = $('#p-cat').value;
  if (!name) { toast('اكتب اسم الصنف'); $('#p-name').focus(); return; }
  if (!(price >= 0) || $('#p-price').value === '') { toast('اكتب سعر صحيح'); $('#p-price').focus(); return; }
  if (cat === '__new') {
    const nm = ($('#p-newcat').value || '').trim();
    if (!nm) { toast('اكتب اسم القسم الجديد'); $('#p-newcat').focus(); return; }
    let ex = CATS.find(c => c.name === nm);
    if (!ex) { ex = { id: 'c' + Date.now(), name: nm, sub: '' }; CATS.push(ex); await saveCats(); }
    cat = ex.id;
  }
  const isNew = id === 'new';
  const old = isNew ? null : P(id);
  const item = {
    id: isNew ? Date.now() : old.id,
    name, price, unit, cat, desc, visible,
    img: pendingImgCleared ? '' : (pendingImg || (old && old.img) || '')
  };
  if (isNew) PRODUCTS.unshift(item);
  else PRODUCTS = PRODUCTS.map(p => String(p.id) === String(item.id) ? item : p);
  const ok = await saveProducts();
  if (ok) toast(isNew ? 'تم إضافة الصنف ✓' : 'تم حفظ التعديل ✓');
  if (location.hash === '#/admin') route(); else location.hash = '#/admin';
}

async function deleteItem(id) {
  const p = P(id);
  if (!p) return;
  if (!confirm(`حذف «${p.name}» نهائيًا؟`)) return;
  PRODUCTS = PRODUCTS.filter(x => String(x.id) !== String(id));
  const c = getCart(); delete c[id]; setCart(c);
  await saveProducts();
  toast('تم حذف الصنف');
  if (location.hash === '#/admin') route(); else location.hash = '#/admin';
}

/* ---------- أوردرات ---------- */
const PAY_HINT = { cod: 'كاش عند الاستلام', instapay: 'تحويل إنستاباي', card: 'بطاقة بنكية' };
function orderStatus(o) {
  if (o.status === 'paid') return 'paid';
  if (o.status === 'awaiting_payment') return 'awaiting';
  if (o.status === 'confirmed' || o.status === 'contacted') return 'confirmed';
  return 'new';
}
const STATUS_LABEL = { new: 'جديد', awaiting: 'بانتظار تأكيد الدفع', confirmed: 'تم التأكيد', paid: 'الدفع اتحصّل' };
const paidLabel = o => payKey(o) === 'instapay' ? 'مدفوع — إنستاباي' : 'مدفوع';
const statusText = o => { const st = orderStatus(o); return STATUS_LABEL[st] + (st === 'new' ? ' — في انتظار التواصل' : st === 'awaiting' ? ' — في انتظار تأكيد التحويل' : ''); };

function waPhone(raw) {
  let d = String(raw || '').replace(/[^0-9]/g, '');
  if (d.startsWith('0020')) d = d.slice(2);
  if (d.startsWith('20')) { /* already international */ }
  else if (d.startsWith('0')) d = '20' + d.slice(1);
  else if (d.length === 10) d = '20' + d;
  return /^20[0-9]{9,10}$/.test(d) ? d : null;
}
function waMessage(o) {
  const total = Number(o.total).toLocaleString('en-US');
  const insta = payKey(o) === 'instapay'
    ? ` — تحويل إنستاباي على ${instaNumber()} بمبلغ ${total} ج.م`
    : '';
  return `العالمية للأغذية: تم استلام أوردرك رقم ${o.code} بإجمالي ${total} ج.م — طريقة الدفع: ${PAY_SHORT[payKey(o)] || PAY_SHORT.cod}${insta} — هنكلمك لتأكيد التفاصيل. شكراً لاستخدام منتجنا.`;
}

function adminOrders() {
  const all = getOrders();
  const f = state.adminFilter;
  const list = f === 'all' ? all : all.filter(o => orderStatus(o) === f);
  const nNew = all.filter(o => orderStatus(o) === 'new').length;
  const nAwait = all.filter(o => orderStatus(o) === 'awaiting').length;
  const nConf = all.filter(o => orderStatus(o) === 'confirmed').length;
  const nPaid = all.filter(o => orderStatus(o) === 'paid').length;
  const waiting = all.filter(o => orderStatus(o) === 'awaiting');

  const cards = list.length ? list.map(o => {
    const st = orderStatus(o);
    const items = o.items.map(i => `<div class="row"><span class="k">${i.qty}×</span><span class="v">${esc(i.name)} <span style="color:#8A968A">(${esc(i.unit)})</span></span><span style="font-weight:800;color:#17532E">${money(i.price * i.qty)}</span></div>`).join('');
    const phone = waPhone(o.customer.phone);
    const waHref = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(waMessage(o))}` : '';
    const paidTxt = st === 'paid' ? (payKey(o) === 'instapay' ? 'مدفوع — إنستاباي' : 'تم التحصيل')
      : st === 'awaiting' ? 'بانتظار تأكيد التحويل' : 'لم يُحصّل';
    return `<div class="order">
      <div class="order-h">
        <div><div class="no">${o.code}</div><div class="time">${ago(o.createdAt)} — ${fmtTime(o.createdAt)}</div></div>
        <span class="status ${st}">${STATUS_LABEL[st]}</span>
      </div>
      <div class="order-b">
        <div class="row"><span class="k">العميل</span><span class="v">${esc(o.customer.name)}</span></div>
        <div class="row"><span class="k">تليفون</span><span class="v" dir="ltr" style="text-align:right">${esc(o.customer.phone)}</span></div>
        <div class="row"><span class="k">العنوان</span><span class="v">${esc(o.customer.address)}</span></div>
        <div class="row"><span class="k">الدفع</span><span class="v"><b class="${payKey(o) === 'instapay' ? 'paytag-inst' : ''}">${payName(o)}</b> — <span class="${st === 'paid' ? 'paidok' : 'paidno'}">${paidTxt}</span></span></div>
        ${o.customer.notes ? `<div class="row"><span class="k">ملاحظات</span><span class="v">${esc(o.customer.notes)}</span></div>` : ''}
        <div style="border-top:1px dashed #E9E2D2;margin:5px 0 3px"></div>
        ${items}
      </div>
      <div class="order-f" style="flex-wrap:wrap;gap:7px">
        ${st === 'new' ? `<button class="sbtn" data-act="ostatus" data-id="${o.id}" data-s="confirmed">تأكيد الأوردر</button>` : ''}
        ${st === 'awaiting' ? `<button class="sbtn paynow" data-act="ostatus" data-id="${o.id}" data-s="paid">تأكيد الدفع</button>` : ''}
        ${st === 'confirmed' ? `<button class="sbtn" data-act="ostatus" data-id="${o.id}" data-s="paid">تأكيد استلام الدفع</button>` : ''}
        ${st === 'paid' ? `<span class="sbtn done-chip">✓ ${STATUS_LABEL.paid}</span>` : ''}
        ${phone
          ? `<a class="sbtn wa" href="${waHref}" target="_blank" rel="noopener">أرسل تأكيد واتساب</a>`
          : `<span class="sbtn wa off" aria-disabled="true">أرسل تأكيد واتساب</span>`}
        <span class="tot">${money(o.total)} ج.م</span>
      </div>
      ${phone ? '' : `<div class="wanote">رقم التليفون مش صالح لإرسال واتساب — صحّح الرقم أو كلم العميل عادي.</div>`}
    </div>`;
  }).join('') : `<div class="empty"><div class="ic">${ICON.box}</div><h3>مفيش أوردرات هنا</h3><p>لسه مفيش أوردر في الحالة دي</p></div>`;

  const tab = (k, label, n) => `<button class="tab ${f === k ? 'on' : ''}" data-act="afilter" data-f="${k}">${label} (${n})</button>`;

  const alertBox = nAwait ? `<div class="payalert">
      <div class="payalert-h">${ICON.info}<b>${nAwait} أوردر إنستاباي مستني تأكيد الدفع</b></div>
      ${waiting.map(o => `<div class="payalert-row"><span class="pa-code">${esc(o.code)}</span><span class="pa-amt">${money(o.total)} ج.م</span><span class="pa-who">${esc(o.customer.name)}</span><button class="mini paynow" data-act="ostatus" data-id="${o.id}" data-s="paid">تأكيد الدفع</button></div>`).join('')}
    </div>` : '';

  return `${adminHead(all.length + ' أوردر')}
    ${adminTabs()}
    ${alertBox}
    <div class="stats">
      <div class="stat"><b>${all.length}</b><span>إجمالي الأوردرات</span></div>
      <div class="stat"><b style="color:#A6611C">${nNew}</b><span>جديد</span></div>
      <div class="stat"><b style="color:#8A5A16">${nAwait}</b><span>بانتظار الدفع</span></div>
      <div class="stat"><b>${nPaid}</b><span>الدفع اتحصّل</span></div>
    </div>
    <div class="tabs">${tab('all', 'الكل', all.length)}${tab('new', 'جديد', nNew)}${tab('awaiting', 'بانتظار الدفع', nAwait)}${tab('confirmed', 'تم التأكيد', nConf)}${tab('paid', 'الدفع اتحصّل', nPaid)}</div>
    ${cards}
    <div class="admin-note">الأوردرات محفوظة أونلاين — أي جهاز يفتح اللوحة بيشوف نفس الأوردرات (بتتحدّث لوحدها كل شوية).</div>
    ${foot()}`;
}

/* ---------- الراوتر ---------- */
function route(keepScroll) {
  const y = window.scrollY;
  const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
  let html;
  if (!dataReady) html = `<div class="empty" style="padding-top:80px"><h3>لحظة…</h3><p>بنجهز المنيو</p></div>`;
  else if (parts[0] === 'p' && parts[1]) { pQty = 1; html = viewProduct(parts[1]); }
  else if (parts[0] === 'cart') html = viewCart();
  else if (parts[0] === 'done' && parts[1]) html = viewDone(parts[1]);
  else if (parts[0] === 'admin' && !isLogged()) html = viewLogin();
  else if (parts[0] === 'admin' && parts[1] === 'new') html = viewItemForm('new');
  else if (parts[0] === 'admin' && parts[1] === 'edit' && parts[2]) html = viewItemForm(parts[2]);
  else if (parts[0] === 'admin') html = viewAdmin();
  else html = viewHome();
  app().innerHTML = html;
  if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
}

/* ---------- أحداث ---------- */
document.addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'pay') {
    const note = document.getElementById('paynote');
    const sum = document.getElementById('pay-sum');
    const k = PAY[t.value] ? t.value : 'cod';
    if (note) { note.textContent = PAY[k].note || ''; note.hidden = !PAY[k].note; }
    if (sum) sum.textContent = PAY[k].name;
    renderPayPanel();
    return;
  }
  if (t.id === 'p-img-file' && t.files && t.files[0]) {
    readImageFile(t.files[0], d => {
      pendingImg = d; pendingImgCleared = false;
      const prev = document.getElementById('p-img-prev'); if (prev) prev.src = d;
      toast('الصورة اتظبطت — اضغط حفظ');
    });
  } else if (t.id === 'p-cat') {
    const w = document.getElementById('newcat-wrap'); if (w) w.style.display = t.value === '__new' ? '' : 'none';
  } else if (t.id === 'import-file' && t.files && t.files[0]) {
    const fr = new FileReader();
    fr.onload = async () => {
      try {
        const d = JSON.parse(fr.result);
        if (!Array.isArray(d.products)) throw 0;
        PRODUCTS = d.products.map(x => ({ ...x, visible: x.visible !== false }));
        if (Array.isArray(d.cats) && d.cats.length) { CATS = d.cats; await saveCats(); }
        await saveProducts(); toast('تم استيراد المنيو ✓'); route();
      } catch (err) { toast('الملف مش صالح'); }
    };
    fr.readAsText(t.files[0]);
  }
});

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  if (act === 'add') { addToCart(id, 1); route(true); }
  else if (act === 'inc') { const c = getCart(); setQty(id, (c[id] || 0) + 1); route(true); }
  else if (act === 'dec') { const c = getCart(); setQty(id, (c[id] || 0) - 1); route(true); }
  else if (act === 'rm') { setQty(id, 0); route(true); }
  else if (act === 'addp') { addToCart(id, pQty); location.hash = '#/cart'; }
  else if (act === 'incp') { pQty++; $('#pq').textContent = pQty; }
  else if (act === 'decp') { if (pQty > 1) { pQty--; $('#pq').textContent = pQty; } }
  else if (act === 'cat') { state.cat = el.dataset.cat; state.q = ''; route(); }
  else if (act === 'submit') { submitOrder(); }
  else if (act === 'afilter') { state.adminFilter = el.dataset.f; route(true); }
  else if (act === 'atab') { state.adminTab = el.dataset.t; route(); }
  else if (act === 'login') {
    const u = ($('#l-user') || {}).value || '', pw = ($('#l-pass') || {}).value || '';
    if (login(u, pw)) { toast('أهلاً — دخلت لوحة التحكم'); route(); }
    else { const e = document.getElementById('l-err'); if (e) e.style.display = ''; toast('بيانات الدخول غلط'); }
  }
  else if (act === 'logout') { logout(); toast('خرجت من لوحة التحكم'); location.hash = '#/admin'; route(); }
  else if (act === 'copyinsta') {
    const num = instaNumber();
    const done = () => toast('تم نسخ رقم إنستاباي ✓');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(num).then(done).catch(() => toast(num));
    else toast(num);
  }
  else if (act === 'openinsta') {
    toast('بنفتح إنستاباي… لو ما فتحش، افتحه من موبايلك والصق الرقم');
    try { location.href = 'instapay://'; } catch (e) {}
  }
  else if (act === 'instadone') {
    instaDone = true;
    renderPayPanel();
    toast('اتسجل إنك حوّلت — كمّل الأوردر');
  }
  else if (act === 'ostatus') {
    const os = getOrders(); const o = os.find(x => x.id === id);
    if (o) {
      o.status = el.dataset.s === 'paid' ? 'paid' : 'confirmed';
      setOrders(os);
      storageGuard(Store.updateOrder(o), 'حالة الأوردر');
      toast(o.status === 'paid'
        ? (payKey(o) === 'instapay' ? 'اتسجل: مدفوع — إنستاباي ✓' : 'اتسجل: الدفع اتحصّل ✓')
        : 'اتسجل: تم تأكيد الأوردر ✓');
    }
    route(true);
  }
  else if (act === 'ptoggle') {
    const p = P(id); if (!p) return;
    p.visible = p.visible === false;
    saveProducts().then(() => { toast(p.visible === false ? 'الصنف اتخفى من المنيو' : 'الصنف ظهر في المنيو'); route(true); });
  }
  else if (act === 'pdel') { deleteItem(id); }
  else if (act === 'psave') { saveItem(id); }
  else if (act === 'imgclear') {
    pendingImg = null; pendingImgCleared = true;
    const prev = document.getElementById('p-img-prev'); if (prev) prev.src = ph(($('#p-cat') || {}).value || '');
    toast('الصورة اتشالت — اضغط حفظ');
  }
  else if (act === 'pexport') {
    const blob = new Blob([JSON.stringify({ cats: CATS, products: PRODUCTS }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'alamia-menu.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('تم تنزيل ملف المنيو');
  }

});

document.addEventListener('input', e => {
  if (e.target.id === 'q') {
    state.q = e.target.value;
    const g = document.getElementById('grids');
    if (g) g.innerHTML = gridsHtml();
  }
});
window.addEventListener('hashchange', () => route());
window.addEventListener('online', () => route(true));
window.addEventListener('offline', () => route(true));

/* ---------- PWA: تثبيت + service worker ---------- */
let installEvt = null;
const INSTALL_KEY = 'alamia_install_dismiss';
function installHiddenRecently() {
  const t = Number(LS.getItem(INSTALL_KEY) || 0);
  return t && (Date.now() - t) < 7 * 864e5;
}
function showInstallBanner(ios) {
  const b = document.getElementById('install');
  if (!b || standalone()) return;
  const nb = document.getElementById('notify');
  if (nb && !nb.hidden) return;   // متزاحمش مع بانر الإشعارات
  if (ios) { b.dataset.ios = '1'; const btn = document.getElementById('install-btn'); if (btn) btn.style.display = 'none'; }
  b.hidden = false;
}
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installEvt = e;
  if (!installHiddenRecently()) showInstallBanner(false);
});
window.addEventListener('appinstalled', () => {
  installEvt = null;
  const b = document.getElementById('install'); if (b) b.hidden = true;
  toast('تم تثبيت التطبيق ✓');
});
document.addEventListener('click', e => {
  if (e.target.id === 'notify-btn') { askNotifyPermission(); return; }
  if (e.target.id === 'notify-x') {
    LS.setItem(NOTIFY_KEY, String(Date.now()));
    const b = document.getElementById('notify'); if (b) b.hidden = true;
    restoreInstallAfterNotify();
    return;
  }
  if (e.target.id === 'install-btn') {
    const b = document.getElementById('install');
    if (!installEvt) { if (b) b.hidden = true; return; }
    installEvt.prompt();
    installEvt.userChoice.then(() => { installEvt = null; if (b) b.hidden = true; }).catch(() => {});
  } else if (e.target.id === 'install-x') {
    LS.setItem(INSTALL_KEY, String(Date.now()));
    const b = document.getElementById('install'); if (b) b.hidden = true;
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      if (reg.waiting) toast('في نسخة جديدة — اقفل التطبيق وافتحه للتحديث');
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) toast('في نسخة جديدة — اقفل التطبيق وافتحه للتحديث');
        });
      });
    }).catch(() => {});
  });
}


/* ---------- تحديث تلقائي للأوردرات في اللوحة (وضع السحابة) ---------- */
let _ordersPoll = null;
async function refreshOrders() {
  if (Store.mode !== 'firebase' || !dataReady) return;
  try {
    const os = await Store.orders();
    const next = Array.isArray(os) ? os : [];
    if (JSON.stringify(next) !== JSON.stringify(ORDERS)) {
      setOrders(next);
      if (location.hash === '#/admin') route(true);
    }
  } catch (e) {}
}
function startOrdersPoll() {
  if (_ordersPoll || Store.mode !== 'firebase') return;
  _ordersPoll = setInterval(() => { if (!document.hidden) refreshOrders(); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshOrders(); });
  window.addEventListener('focus', () => refreshOrders());
}

/* ---------- الإقلاع ---------- */
(async function boot() {
  if (window.ALAMIA_ADMIN_APP && (!location.hash || location.hash === '#' || location.hash === '#/')) {
    try { location.replace('#/admin'); } catch (e) { location.hash = '#/admin'; }
  }
  await loadData();
  route();
  startOrdersPoll();
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  if (isIOS && !standalone() && !installHiddenRecently()) showInstallBanner(true);
})();
