// Base commune : sauvegarde privée, formulaires, onglets, messages.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = parseFloat(String(v ?? '').replace(/[^\d,.\-]/g, '').replace(',', '.')); return isFinite(n) ? n : 0; };
const eur = (n, d = 0) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: d, maximumFractionDigits: d }).format(n || 0);
const pad = n => String(n).padStart(2, '0');
const iso = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const day = s => { const [a, b, c] = String(s || iso()).split('-'); return new Date(+a, +b - 1, +(c || 1)); };
const addDays = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
const fdate = (s, o = { day: 'numeric', month: 'long' }) => day(s).toLocaleDateString('fr-FR', o);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// version autonome (hors de Claude) : window.SEULE donne son nom, et chaque application garde ses données à part
const PX = (window.SEULE ? window.SEULE + ':' : '') + 'inv:', SK = (window.SEULE || '') + 'style';
const K = {
  data: {}, ok: {}, acts: {}, forms: {}, tab: '', draw: () => {}, extra: null, pend: {},
  // ---- données ----
  all(c) { return this.data[c] || []; },
  get(c, id) { return this.all(c).find(x => x.id === id); },
  live(c) { return !!this.ok[c]; },
  note(t) { const s = $('#sync'); s.textContent = t || ''; s.hidden = !t; },
  async open(cols) {
    cols.forEach(c => this.data[c] = []);
    this.note('Ouverture de tes données…');
    const slow = setTimeout(() => this.note('Tes données n’arrivent pas encore. Vérifie ta connexion ; rien n’est perdu.'), 10000);
    let db = null, id = null, own = true;
    if (!window.SEULE) try {
      db = await window.claude?.use('db');
      const u = await window.claude?.use('user');
      id = await u?.id(); own = u ? await u.isOwner() : true;
    } catch (e) { }
    if (window.SEULE) { this.own = false; this.invite(); } else if (!db || !id) { clearTimeout(slow); this.lock.say('Ouvre cette application dans Claude, avec ton compte.'); this.note('La sauvegarde ne fonctionne pas ici. Ouvre l’application dans Claude, avec ton compte.'); return; }
    if (!window.SEULE) { this.own = own; this.ref = c => db.collection(`data/users/${id}/lists/${c}`); }
    if (!own && !window.SEULE) try { if (localStorage.invite === '1') this.invite(); } catch (e) { }
    clearTimeout(slow); await this.lock.start(this.ref('verrou'));
    this.note('Ouverture de tes données…'); const slow2 = setTimeout(() => this.note('Tes données n’arrivent pas encore. Vérifie ta connexion ; rien n’est perdu.'), 10000);
    this.style.open();
    cols.forEach(c => this.ref(c).onSnapshot(s => {
      this.data[c] = s.docs.map(d => ({ ...d.data(), id: d.id }));
      if (!s.metadata.fromCache) this.ok[c] = true;
      if (cols.every(x => this.ok[x])) { clearTimeout(slow2); this.note(''); }
      this.later();
    }, e => { clearTimeout(slow2); this.ok[c] = false; this.note('La connexion à tes données est coupée. Ferme puis rouvre l’application.'); }));
  },
  // personne invitée : la plateforme refuse ses écritures, alors tout reste sur son appareil.
  // Elle reçoit les nouveautés de l'application sans toucher aux données de la propriétaire.
  invite() {
    const subs = {}, lire = c => JSON.parse(localStorage[PX + c] || '{}');
    const dire = c => { const o = lire(c), docs = Object.entries(o).map(([id, d]) => ({ id, data: () => d, metadata: {} })); (subs[c] || []).forEach(f => f({ docs, metadata: { fromCache: false } })); };
    const ecrit = (c, o) => { try { localStorage[PX + c] = JSON.stringify(o); } catch (e) { throw { code: 'quota_exceeded' }; } setTimeout(() => dire(c)); };
    localStorage.invite = '1'; this.local = true; navigator.storage?.persist?.().catch(() => { });
    this.ref = c => ({ onSnapshot(f) { (subs[c] ||= []).push(f); setTimeout(() => dire(c)); return () => { }; }, doc: id => ({ set: async d => ecrit(c, { ...lire(c), [id]: d }), delete: async () => { const o = lire(c); delete o[id]; ecrit(c, o); } }) });
    
  },
  sauve() { const o = {}; if (!this.local) for (const c in this.data) o[c] = Object.fromEntries(this.all(c).map(({ id, ...d }) => [id, d])); else for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PX) && k !== PX + 'verrou' && k !== PX + 'style') o[k.slice(PX.length)] = JSON.parse(localStorage[k]); } return JSON.stringify({ app: document.title, o }); },
  rend(t) { let x; try { x = JSON.parse(t); } catch (e) { } if (x?.app !== document.title || !x.o || typeof x.o !== 'object') return this.toast('Ce texte n’est pas une sauvegarde de cette application.'); try { for (const [c, o] of Object.entries(x.o)) if (/^[a-z]+$/.test(c) && c !== 'verrou' && c !== 'style' && o && typeof o === 'object') localStorage[PX + c] = JSON.stringify(o); } catch (e) { return this.toast('Espace plein sur cet appareil.'); } location.reload(); },
  put(c, o) {
    if (!this.ok[c]) { this.toast('Tes données ne sont pas encore ouvertes. Réessaie dans un instant.'); return false; }
    const { id = uid(), ...body } = o, key = c + '/' + id;
    const list = this.all(c).filter(x => x.id !== id); this.data[c] = [...list, { ...body, id }];
    // une seule écriture à la fois par fiche ; la dernière version gagne
    const p = this.pend[key];
    if (p) { p.next = body; } else this.write(c, id, body, key);
    this.later();
    return id;
  },
  async write(c, id, body, key) {
    const me = this.pend[key] = { next: null };
    try { await this.ref(c).doc(id).set(JSON.parse(JSON.stringify(body))); }
    catch (e) { this.toast(e?.code === 'quota_exceeded' ? 'Espace plein : supprime d’anciens éléments.' : 'Non enregistré. Vérifie ta connexion et réessaie.'); }
    delete this.pend[key];
    if (me.del) this.ref(c).doc(id).delete().catch(() => {}); else if (me.next) this.write(c, id, me.next, key);
  },
  del(c, id, label = 'Supprimé') {
    const old = this.get(c, id); if (!old || !this.ok[c]) return false;
    this.data[c] = this.all(c).filter(x => x.id !== id);
    const p = this.pend[c + '/' + id];
    if (p) p.del = true; else this.ref(c).doc(id).delete().catch(() => this.toast('Suppression impossible. Réessaie.'));
    this.later(); this.toast(label, 'Annuler', () => { if (p) p.del = false; this.put(c, old); });
    return true;
  },
  // ---- messages ----
  toast(t, lab, fn) {
    const el = $('#toast'); el.replaceChildren(Object.assign(document.createElement('span'), { textContent: t }));
    if (lab) { const b = Object.assign(document.createElement('button'), { textContent: lab }); b.onclick = () => { el.hidden = true; fn(); }; el.append(b); }
    el.hidden = false; try { el.hidePopover(); el.showPopover(); } catch (e) { } clearTimeout(this.tt); this.tt = setTimeout(() => el.hidden = true, lab ? 7000 : 4000);
  },
  // ---- affichage : on ne redessine jamais sous un champ en cours de saisie ----
  // une courte attente évite de remplacer un champ ou un bouton pendant qu'on passe de l'un à l'autre
  later() { clearTimeout(this.lt); this.lt = setTimeout(() => this.down ? this.later() : this.redraw(), 60); },
  redraw(force) {
    if (!force && document.activeElement?.matches('main input:not([type=checkbox]),main textarea,main select')) { this.late = true; return; }
    this.late = false; this.draw();
  },
  go(t, keep) {
    const v = $$('section[data-view]'); if (!v.some(x => x.dataset.view === t)) t = v[0].dataset.view;
    const moved = this.tab && this.tab !== t; this.tab = t;
    v.forEach(x => x.hidden = x.dataset.view !== t);
    $$('nav.tabs button').forEach(b => b.dataset.tab === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    if (!keep && location.hash !== '#' + t) location.hash = t;
    if (moved) scrollTo(0, 0);
    this.redraw(true);
  },
  // ---- formulaires ----
  form(id, save, del) { this.forms[id] = { save, del }; },
  edit(id, o = {}) {
    const d = document.getElementById(id), f = $('form', d); f.reset(); f._o = o;
    for (const e of f.elements) if (e.name && o[e.name] !== undefined) e.type === 'checkbox' ? e.checked = !!o[e.name] : e.value = e.hasAttribute('data-num') ? String(o[e.name]).replace('.', ',') : o[e.name];
    $$('[data-del]', d).forEach(b => b.hidden = !o.id);
    f.dispatchEvent(new Event('fill')); d.showModal();
  },
  vals(f) { const o = {}; for (const e of f.elements) if (e.name) o[e.name] = e.type === 'checkbox' ? e.checked : e.hasAttribute('data-num') ? num(e.value) : e.value.trim(); return o; },
  boot(cols, draw) {
    this.draw = draw; this.style.start(); this.lock.show();
    document.body.insertAdjacentHTML('beforeend', '<div id="toast" role="status" popover="manual" hidden></div>');
    document.addEventListener('click', e => {
      const b = e.target.closest('button,[data-act]'); if (!b) return;
      if (b.dataset.tab) return this.go(b.dataset.tab);
      if (b.hasAttribute('data-close')) return b.closest('dialog').close();
      if (b.hasAttribute('data-del')) { const d = b.closest('dialog'); d.close(); return this.forms[d.id].del($('form', d)._o); }
      if (b.dataset.act && b.type !== 'checkbox') this.acts[b.dataset.act]?.(b.dataset, b);
    });
    document.addEventListener('change', e => { const a = e.target.dataset?.change; if (a) this.acts[a]?.(e.target.dataset, e.target); });
    document.addEventListener('submit', e => {
      e.preventDefault(); const d = e.target.closest('dialog'); if (!d) return;
      if (this.forms[d.id].save({ ...e.target._o, ...this.vals(e.target) }) !== false) d.close();
    });
    document.addEventListener('focusout', () => this.late && this.later());
    addEventListener('pointerdown', () => this.down = true, true); for (const x of ['pointerup', 'pointercancel']) addEventListener(x, () => this.down = false, true);
    addEventListener('hashchange', () => this.go(location.hash.slice(1), true));
    const h = window.claude?.hot;
    const start = s => {
      s = s || {}; this.restore?.(s.x); this.go(s.tab || location.hash.slice(1), true);
      if (s.f && this.forms[s.f.id]) { this.edit(s.f.id, { ...s.f.o, ...s.f.v }); $('#' + s.f.id + ' form')._o = s.f.o; }
      this.open(cols);
    };
    h?.snapshot?.(() => { const d = $('dialog[open]:not(#lock):not(#style)'), f = d && $('form', d); return { tab: this.tab, x: this.extra?.() ?? null, f: f && this.forms[d.id] && !this.forms[d.id].raw ? { id: d.id, o: f._o || {}, v: this.vals(f) } : null }; });
    h?.ready ? h.ready(start) : start(h?.data);
  }
};

// ---- mot de passe : il ferme l'écran. Seule une empreinte est gardée, jamais le mot de passe. ----
K.lock = {
  on: false, rec: undefined, bad: 0, wait: 0, mode: 'load',
  show() {
    if (!$('#lock')) {
      document.body.insertAdjacentHTML('beforeend', `<dialog id="lock" aria-labelledby="lk-t"><form id="lk-f"><span class="aic xl" aria-hidden="true">${document.documentElement.dataset.ic || "🔒"}</span><h2 id="lk-t"></h2><p id="lk-m" role="status"></p>
<label id="lk-l0"><span></span><input type="password" id="lk-password" autocomplete="current-password"></label><label id="lk-l1">Nouveau mot de passe<input type="password" id="lk-password-new" autocomplete="new-password"></label><label id="lk-l2">Répète le nouveau mot de passe<input type="password" id="lk-password-again" autocomplete="new-password"></label>
<label class="ck plain" id="lk-s"><input type="checkbox" id="lk-see"><span>Afficher</span></label><button class="b" id="lk-b"></button><button type="button" class="b t" id="lk-c"></button></form><div class="stks lk" aria-hidden="true">${(document.documentElement.dataset.st || "").split(",").map((s, i) => `<span class="s${i}">${s}</span>`).join("")}</div></dialog><button id="lk-go" aria-label="Verrouiller l’application"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5zM12 15v2"/></svg></button>`);
      const d = $('#lock');
      d.addEventListener('cancel', e => e.preventDefault()); d.addEventListener('close', () => this.on && d.showModal());
      $('#lk-f').addEventListener('submit', e => { e.preventDefault(); e.stopPropagation(); this.send(); });
      $('#lk-see').addEventListener('change', e => $$('#lk-f input:not([type=checkbox])').forEach(x => x.type = e.target.checked ? 'text' : 'password'));
      $('#lk-c').onclick = () => this.set(this.mode === 'change' ? 'ask' : 'change');
      $('#lk-go').onclick = () => this.close();
      // se referme après 2 minutes passées hors de l'application
      let t = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) t = Date.now(); else if (t && Date.now() - t > 120000) this.close(); });
    }
    this.on = true; this.set('load'); if (!$('#lock').open) $('#lock').showModal();
  },
  close() { if (this.on || !this.rec) return; this.on = true; this.set('ask'); $('#lock').showModal(); },
  say(t) { $('#lk-m').textContent = t; },
  set(m) {
    this.mode = m; const c = m === 'new', g = m === 'change', a = m === 'ask';
    $('#lk-t').textContent = c ? 'Choisis ton mot de passe' : g ? 'Changer le mot de passe' : document.title;
    this.say(c ? 'Au moins 6 caractères. Il sera demandé à chaque ouverture de cette application. Prends-en un que tu n’utilises pas ailleurs.' : a ? 'Entre ton mot de passe pour ouvrir.' : g ? '' : 'Ouverture…');
    $('#lk-l0').hidden = !(a || g); $('#lk-l0 span').textContent = g ? 'Mot de passe actuel' : 'Mot de passe'; $('#lk-l1').hidden = $('#lk-l2').hidden = !(c || g); $('#lk-s').hidden = $('#lk-b').hidden = m === 'load'; $('#lk-c').hidden = !(a || g);
    $('#lk-b').textContent = a ? 'Ouvrir' : 'Enregistrer'; $('#lk-c').textContent = g ? 'Annuler' : 'Changer le mot de passe';
    $('#lk-f').reset(); $$('#lk-f input:not([type=checkbox])').forEach(x => x.type = 'password');
  },
  start(ref) {
    this.ref = ref;
    return new Promise(ok => {
      this.ok = ok; const t = setTimeout(() => this.mode === 'load' && this.say('La connexion tarde. Vérifie ton réseau.'), 10000);
      ref.onSnapshot(s => {
        const d = s.docs.find(x => x.id === 'code');
        if (d) this.rec = d.data(); else if (s.metadata.fromCache) return; else this.rec = null;
        clearTimeout(t); if (!this.on) return;
        if (this.mode === 'load' || (this.mode === 'new' && this.rec)) this.set(this.rec ? 'ask' : 'new');
      }, () => { clearTimeout(t); this.say('La connexion est coupée. Ferme puis rouvre l’application.'); });
    });
  },
  async hash(p, salt) {
    const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(p.normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
    const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(atob(salt), c => c.charCodeAt(0)), iterations: 310000 }, k, 256);
    return btoa(String.fromCharCode(...new Uint8Array(b)));
  },
  async send() {
    if (this.busy) return; const a = $('#lk-password').value, n = $('#lk-password-new').value, m = this.mode;
    if (Date.now() < this.wait) return this.say(`Trop d’essais. Réessaie dans ${Math.ceil((this.wait - Date.now()) / 1000)} secondes.`);
    if (m !== 'ask') { if (n.length < 6) return this.say('Il faut au moins 6 caractères.'); if (n !== $('#lk-password-again').value) return this.say('Les deux mots de passe sont différents.'); }
    this.busy = true; $('#lk-b').disabled = true;
    try {
      if (m !== 'new' && await this.hash(a, this.rec.salt) !== this.rec.hash) {
        if (++this.bad % 5 === 0) this.wait = Date.now() + 30000; $('#lk-password').value = ''; this.say('Mot de passe incorrect.'); return;
      }
      if (m !== 'ask') { const salt = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))), r = { salt, hash: await this.hash(n, salt) }; 
        try { await this.ref.doc('code').set(r); } catch (e) { if (m !== 'new' || K.own || K.local || !['invalid_argument', 'not_granted'].includes(e?.code)) throw e; K.invite(); this.ref = K.ref('verrou'); await this.ref.doc('code').set(r); }
        this.rec = r; }
      this.bad = 0; this.on = false; $('#lk-f').reset(); $('#lock').close(); this.ok();
      if (m !== 'ask') K.toast(K.local ? 'Bienvenue ! Tes données restent sur cet appareil.' : 'Mot de passe enregistré');
    } catch (e) { this.say(m === 'new' ? 'Rien n’a été enregistré. Si on t’a partagé cette application, fais d’abord ta copie : menu ••• en haut, puis « Dupliquer ». Sinon, vérifie ta connexion.' : 'Ça n’a pas marché. Vérifie ta connexion et réessaie.'); }
    finally { this.busy = false; $('#lk-b').disabled = false; }
  }
};

// ---- couleurs pastel et fond d'écran ----
const THEMES = { // nom, fond, encre, gris, trait, pastel, accent, trois teintes du dégradé
  rose: ['Rose', '#fdf1f5', '#3c2230', '#77596a', '#f5d3de', '#f9c0d3', '#c03a6b', '#ffc9dc', '#dccbff', '#ffe1c9'],
  lavande: ['Lavande', '#f5f2fe', '#2b2448', '#635a82', '#ddd3f6', '#cfc0f5', '#6b4ccb', '#d9c9ff', '#c4dcff', '#ffd3ea'],
  ciel: ['Ciel', '#eff6fe', '#17304b', '#4f6a84', '#cde2f4', '#b4d9f6', '#1f6fc0', '#bfe0ff', '#d5d0ff', '#c9f3ea'],
  menthe: ['Menthe', '#eef9f4', '#173a2f', '#4b6f63', '#c6e8db', '#b2e3d0', '#157a5c', '#bdf0dc', '#c9e6ff', '#fdf0bf'],
  peche: ['Pêche', '#fff4ee', '#472a1f', '#7c5a4d', '#fad8c8', '#ffcab1', '#bf4b24', '#ffd3bd', '#ffc9da', '#fff0b8'],
  vanille: ['Vanille', '#fffaea', '#3f3314', '#70633f', '#f1e3b6', '#fce4a0', '#8f6306', '#fdeaac', '#ffd7bd', '#d2f0dc']
};
const mesh = (a, b, c) => `radial-gradient(60vmax 60vmax at 8% 2%,${a},transparent 68%),radial-gradient(56vmax 60vmax at 104% 26%,${b},transparent 68%),radial-gradient(70vmax 62vmax at 34% 108%,${c},transparent 70%)`;
const FONDS = {
  aurore: ['Aurore', (a, b, c) => mesh(a, b, c)],
  uni: ['Uni', () => 'none'],
  bulles: ['Bulles', (a, b, c) => [[14, 12, 130, a], [88, 24, 190, b], [22, 58, 210, c], [84, 76, 150, a], [48, 96, 120, b]].map(([x, y, r, k]) => `radial-gradient(circle ${r}px at ${x}% ${y}%,${k} 0 ${r - 1}px,transparent ${r}px)`).join(',')],
  ondes: ['Ondes', (a, b, c) => ['0', '33%', '66%'].map((p, i) => `radial-gradient(120vw 46vh at ${i % 2 ? 100 : 0}% ${20 + i * 38}%,${[a, b, c][i]} 0 58%,transparent 58.3%)`).join(',')],
  nuages: ['Nuages', (a, b) => svgBg(300, '<g fill="#fff" opacity=".85"><path d="M30 110q4-26 32-24 12-26 40-16 30-6 34 20 24 2 20 20z"/><path d="M180 240q4-20 26-18 10-20 32-12 24-4 26 16 18 2 16 14z"/></g>') + `,linear-gradient(180deg,${a},${b})`],
  etoiles: ['Étoiles', (a, b) => svgBg(170, [[34, 36, 11, '#fff'], [120, 100, 15, '#fff'], [44, 136, 7, '#fff'], [138, 26, 6, '#fff']].map(([x, y, r, c]) => `<path fill="${c}" d="M${x} ${y - r}Q${x + r * .2} ${y - r * .2} ${x + r} ${y}Q${x + r * .2} ${y + r * .2} ${x} ${y + r}Q${x - r * .2} ${y + r * .2} ${x - r} ${y}Q${x - r * .2} ${y - r * .2} ${x} ${y - r}"/>`).join('')) + `,linear-gradient(160deg,${a},${b})`]
};
const svgBg = (n, x) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}">${x}</svg>`)}")`;
K.style = {
  cur: null,
  apply(o) {
    this.cur = o; const t = THEMES[o.t] || THEMES.rose, r = document.documentElement.style, [, bg, ink, mut, line, pri, acc, m1, m2, m3] = t;
    Object.entries({ bg, ink, mut, line, pri, acc, m1, m2, m3, pan: '#ffffff', onpri: ink, onacc: '#ffffff' }).forEach(([k, v]) => r.setProperty('--' + k, v));
    const f = $('#fond'); if (!f) return;
    f.style.backgroundColor = bg; const ph = o.f === 'photo' && o.photo;
    f.style.backgroundImage = ph ? `linear-gradient(${bg}59,${bg}8c),url(${o.photo})` : (FONDS[o.f] || FONDS.aurore)[1](m1, m2, m3); f.style.backgroundSize = ph ? 'cover' : ''; f.style.backgroundPosition = ph ? 'center' : '';
    $$('#style [data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === o.t)); $$('#style [data-f]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.f === o.f); if (b.dataset.f !== 'photo') { b.firstChild.style.backgroundImage = b.dataset.f === 'aurore' ? `linear-gradient(135deg,${m1},${m2},${m3})` : b.dataset.f === 'bulles' ? `radial-gradient(circle at 30% 30%,${m1} 0 30%,transparent 31%),radial-gradient(circle at 75% 70%,${m2} 0 34%,transparent 35%)` : b.dataset.f === 'ondes' ? `linear-gradient(170deg,${m1} 33%,${m2} 33% 66%,${m3} 66%)` : FONDS[b.dataset.f][1](m1, m2, m3); b.firstChild.style.backgroundColor = bg; } });
  },
  start() {
    const t = document.documentElement.dataset.pastel || 'rose';
    document.body.insertAdjacentHTML('beforeend', `<div id="fond" aria-hidden="true"></div><button id="st-go" aria-label="Couleurs et fond d’écran"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5-.8-1.7.5-3 2-3H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><path d="M7.5 12h.01M9.5 7.8h.01M14.5 7.8h.01"/></svg></button><dialog id="style" aria-labelledby="st-t"><div class="dg"><h2 id="st-t">Couleurs et fond d’écran</h2><h3>Couleur</h3><div class="sw">${Object.entries(THEMES).map(([k, v]) => `<button data-t="${k}"><i style="background:linear-gradient(135deg,${v[7]},${v[8]})"></i>${v[0]}</button>`).join('')}</div><h3>Fond</h3><div class="sw">${Object.entries(FONDS).map(([k, v]) => `<button data-f="${k}"><i></i>${v[0]}</button>`).join('')}<button data-f="photo"><i>📷</i>Ma photo</button></div><input type="file" id="st-file" accept="image/*" hidden><div id="st-inv"><h3>Mes données</h3><p class="mut sm" id="st-it">Application partagée : tes données restent sur cet appareil, dans ce navigateur. Copie-les de temps en temps dans tes notes pour ne pas les perdre.</p><button class="b g" id="st-cp">Copier ma sauvegarde</button><label id="st-lb">Remettre une sauvegarde<textarea id="st-tx" rows="2" placeholder="Colle ta sauvegarde ici"></textarea></label><button class="b g" id="st-rs">Remettre</button></div><button class="b" id="st-x">Terminé</button></div></dialog>`);
    const H = document.documentElement.dataset, S = (H.st || '').split(','), sec = $('section[data-view]');
    if (H.ic) {
      sec.classList.add('hasc'); document.body.style.setProperty('--cg', H.cg); document.body.style.setProperty('--ig', H.ig);
      sec.insertAdjacentHTML('afterbegin', `<div class="cover"><div class="stks" aria-hidden="true">${S.map((s, i) => `<span class="s${i}">${s}</span>`).join('')}</div><div class="who"><span class="aic" aria-hidden="true">${H.ic}</span><span><h1>${H.hi}</h1><p>${H.ss}</p></span></div></div>`);
      $$('section[data-view]').slice(1).forEach((x, i) => { const h = $('h1', x); if (h && !/^\p{Extended_Pictographic}/u.test(h.textContent)) h.insertAdjacentHTML('beforeend', ` <span class="hs" aria-hidden="true">${S[i % S.length]}</span>`); });
    }
    let o = { t, f: 'aurore' }; try { o = { ...o, ...JSON.parse(localStorage[SK] || '{}') }; } catch (e) { }
    this.apply(o); const d = $('#style');
    $('#st-go').onclick = () => d.showModal(); $('#st-x').onclick = () => d.close(); const inv = () => { $('#st-it').textContent = K.local ? 'Tes données restent sur cet appareil. Copie-les de temps en temps dans tes notes pour ne pas les perdre.' : 'Tes données sont dans ton compte Claude. Copie-les si tu veux les mettre dans une autre version de cette application.'; $('#st-lb').hidden = $('#st-rs').hidden = !K.local; }; inv(); $('#st-go').addEventListener('click', inv);
    $('#st-cp').onclick = () => navigator.clipboard.writeText(K.sauve()).then(() => K.toast('Sauvegarde copiée. Colle-la dans tes notes.'), () => K.toast('Copie refusée par l’appareil.')); $('#st-rs').onclick = () => { const t = $('#st-tx').value.trim(); if (t && confirm('Remplacer les données de cet appareil par cette sauvegarde ?')) K.rend(t); };
    d.addEventListener('click', e => { const b = e.target.closest('[data-t],[data-f]'); if (!b) return; if (b.dataset.f === 'photo') return $('#st-file').click(); this.save({ ...this.cur, ...(b.dataset.t ? { t: b.dataset.t } : { f: b.dataset.f }) }); });
    $('#st-file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { this.save({ ...this.cur, f: 'photo', photo: await shrink(f, 1100, 150000) }); } catch (x) { K.toast('Cette photo ne s’ouvre pas. Essaie une photo JPEG ou PNG.'); } };
  },
  save(o) { this.apply(o); try { localStorage[SK] = JSON.stringify({ t: o.t, f: o.f === 'photo' ? 'aurore' : o.f }); } catch (e) { } if (this.ok) K.ref('style').doc('theme').set(JSON.parse(JSON.stringify(o))).catch(() => K.toast('Choix non enregistré. Vérifie ta connexion.')); },
  open() { K.ref('style').onSnapshot(s => { const d = s.docs.find(x => x.id === 'theme'); if (d && !(d.metadata?.hasPendingWrites)) this.apply({ t: 'rose', f: 'aurore', ...d.data() }); if (!s.metadata.fromCache) this.ok = true; }, () => { }); }
};
// réduit une image jusqu'à la taille voulue, en texte
async function shrink(file, side, max) {
  const u = URL.createObjectURL(file), i = new Image(); await new Promise((a, b) => { i.onload = a; i.onerror = b; i.src = u; });
  for (let k = 1, q = .8; ; k *= .8, q -= .08) { const s = Math.min(1, side * k / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * s); c.height = Math.round(i.height * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); const d = c.toDataURL('image/jpeg', Math.max(.4, q)); if (d.length < max) { URL.revokeObjectURL(u); return d; } }
}
