// Rappels sur le téléphone et valeurs pour les widgets, par l'application Home Assistant.
// Rien ne part tant que la personne ne l'a pas activé (reglages/rappels). Jamais d'idée de cadeau dans un message : l'écran verrouillé se lit par-dessus l'épaule.
const JOUR = 864e5, arr = v => Array.isArray(v) ? v : [], MOI = 'data/users/moi/';
const minuit = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()), ecart = (a, b) => Math.round((minuit(b) - minuit(a)) / JOUR);
const dateDe = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m && new Date(+m[1], m[2] - 1, +m[3]); };
export const cleJour = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dans = n => n === 0 ? "aujourd'hui" : n === 1 ? 'demain' : `dans ${n} jours`, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
const court = (s, n = 60) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);
const liste = l => l.length < 2 ? l[0] || '' : l.slice(0, -1).join(', ') + ' et ' + l.at(-1);
function prochain(p, auj) { // prochaine date de fête, et âge s'il est sûr
  const j = +p.jour, m = +p.mois; if (!(j >= 1 && j <= 31 && m >= 1 && m <= 12)) return null;
  let d = new Date(auj.getFullYear(), m - 1, j); if (ecart(auj, d) < 0) d = new Date(auj.getFullYear() + 1, m - 1, j);
  const an = +p.annee; return {n: ecart(auj, d), d, age: an > 1900 && !p.ageApprox && !p.membres ? d.getFullYear() - an : 0};
}
const garde = (p, occ) => arr(p.idees).some(i => i?.etat === 'garde' && i.occ === occ);

// Tout ce que le QG sait d'utile pour aujourd'hui, à partir des documents d'un compte
export function bilan(docs, auj = new Date()) {
  const gens = Object.entries(docs).filter(([k, p]) => k.startsWith(MOI) && p?.nom).map(([k, p]) => ({id: k.slice(MOI.length), p})), P = new Map(gens.map(g => [g.id, g.p]));
  const fetes = gens.map(g => ({...g, ...prochain(g.p, auj)})).filter(g => g.d).sort((a, b) => a.n - b.n || a.p.nom.localeCompare(b.p.nom, 'fr'));
  const nomsDe = (f, r) => liste([...new Set([P.get(f)?.nom, ...arr(r.avec).map(a => P.get(a?.id)?.nom || court(a?.nom))])].concat(court(r.autres)).filter(Boolean));
  const allergies = (f, r) => { const vus = new Set(), l = []; for (const i of [f, ...arr(r.avec).map(a => a?.id)]) for (const x of [i, ...arr(P.get(i)?.membres).map(m => m.id)]) if (x && !vus.has(x)) { vus.add(x); const a = arr(P.get(x)?.allergies); if (a.length) l.push(`${P.get(x).nom} : ${a.join(', ')}`); } return l.join('. '); };
  const diners = gens.flatMap(({id, p}) => arr(p.repas).map(r => ({f: id, r, d: dateDe(r?.date)}))).filter(x => x.d && ecart(auj, x.d) >= 0).map(x => ({...x, n: ecart(auj, x.d), noms: nomsDe(x.f, x.r)})).sort((a, b) => a.n - b.n);
  const prets = Object.entries(docs).filter(([k, o]) => /^f-(livres|jeux)\//.test(k) && o?.prete?.a && dateDe(o.prete.le)).map(([, o]) => ({quoi: court(o.titre || o.nom), a: court(o.prete.a, 40), n: ecart(dateDe(o.prete.le), auj)}));
  const noel = new Date(auj.getFullYear(), 11, 25), jn = ecart(auj, noel), saison = jn >= 0 && jn <= 54, sansNoel = saison ? gens.filter(g => +g.p.bNoel > 0 && !garde(g.p, 'noel')) : [];
  return {fetes, diners, prets, jn, sansNoel, aTrouver: fetes.filter(g => g.n <= 30 && !garde(g.p, 'anniv')).length + sansNoel.length, allergies};
}
const fete = g => g.p.membres ? `C'est la date de ${g.p.nom}` : `C'est l'anniversaire de ${g.p.nom}`;
// Les rappels du jour. choix : anniv, diner, pret
export function rappels(docs, choix = {}, auj = new Date()) {
  const b = bilan(docs, auj), L = [], oui = k => choix[k] !== false;
  if (oui('anniv')) {
    for (const g of b.fetes) {
      const an = g.age ? `, ${pl(g.age, 'an')}` : '', vide = !garde(g.p, 'anniv');
      if (g.n === 0) L.push(`${fete(g)} aujourd'hui${an}.`);
      else if (g.n === 1) L.push(`${fete(g)} demain${an}.${vide ? " Aucun cadeau retenu." : ''}`);
      else if ((g.n === 14 || g.n === 7) && vide) L.push(`${g.p.nom} : ${g.p.membres ? 'leur date' : 'anniversaire'} ${dans(g.n)}, pas encore de cadeau retenu.`);
      else if (g.n === 7) L.push(`${g.p.nom} : ${g.p.membres ? 'leur date' : 'anniversaire'} ${dans(7)}.`);
    }
    if ([24, 14, 7, 3].includes(b.jn) && b.sansNoel.length) L.push(`Noël ${dans(b.jn)} : ${pl(b.sansNoel.length, 'personne')} sans cadeau retenu.`);
  }
  if (oui('diner')) for (const x of b.diners) if (x.n === 1) { const a = b.allergies(x.f, x.r); L.push(`Dîner demain avec ${x.noms}${x.r.lieu ? ', ' + court(x.r.lieu, 30).toLowerCase() : ''}.${a ? ` Allergies et régimes : ${a}.` : ''}`); }
  if (oui('pret')) for (const x of b.prets) if (x.n >= 60 && x.n % 30 === 0) L.push(`« ${x.quoi} » est chez ${x.a} depuis ${Math.round(x.n / 30)} mois.`);
  return L;
}
export function valeurs(docs, auj = new Date()) {
  const b = bilan(docs, auj), f = b.fetes[0], d = b.diners[0], r = rappels(docs, {}, auj), c = s => String(s).slice(0, 250);
  return {
    anniversaire: {state: f ? c(`${f.p.nom}, ${dans(f.n)}`) : 'Aucune date', attributes: {friendly_name: 'Prochain anniversaire', icon: 'mdi:cake-variant', ...(f ? {nom: f.p.nom, jours: f.n, date: cleJour(f.d), suivants: b.fetes.slice(1, 4).map(g => `${g.p.nom}, ${dans(g.n)}`)} : {})}},
    diner: {state: d ? c(`${d.noms}, ${dans(d.n)}`) : 'Rien de prévu', attributes: {friendly_name: 'Prochain dîner', icon: 'mdi:silverware-fork-knife', ...(d ? {jours: d.n, date: cleJour(d.d)} : {})}},
    cadeaux: {state: String(b.aTrouver), attributes: {friendly_name: 'Cadeaux à trouver', icon: 'mdi:gift-outline', state_class: 'measurement'}},
    rappel: {state: c(r[0] || 'Rien de spécial'), attributes: {friendly_name: 'Mon QG', icon: 'mdi:radar', tous: r}},
  };
}

// appelle(methode, chemin, corps) parle à Home Assistant ; lis/ecris gardent la date du dernier envoi
export function lance({comptes, docs, suffixe, appelle, page, journal, log}) {
  const montres = new Map(), pause = new Map();
  const envoie = async (tel, lignes, titre = 'Mon QG') => {
    if (!/^mobile_app_[a-z0-9_]{1,120}$/.test(tel || '')) throw Object.assign(Error('choisis un téléphone'), {code: 'tel'});
    const url = await page(), data = {group: 'mon-qg', tag: 'mon-qg-rappels', ...(url ? {url, clickAction: url} : {})};
    await appelle('POST', '/services/notify/' + tel, {title: titre, message: lignes.join('\n').slice(0, 900), data});
  };
  const publie = async c => {
    const r = docs(c)['reglages/rappels'] || {}, s = suffixe(c), avant = montres.get(c.id) || new Map(), v = r.widgets ? valeurs(docs(c)) : {}, faits = new Map();
    for (const [k, o] of Object.entries(v)) { const id = `sensor.mon_qg_${k}${s}`; await appelle('POST', '/states/' + id, o); faits.set(id, 1); }
    for (const id of avant.keys()) if (!faits.has(id)) await appelle('DELETE', '/states/' + id).catch(() => {});
    montres.set(c.id, faits);
  };
  const passe = async () => {
    const t = new Date(), jour = cleJour(t);
    for (const c of comptes()) {
      const D = docs(c), r = D['reglages/rappels']; if (!r) continue;
      const h = Number.isInteger(+r.heure) ? +r.heure : 9;
      // À l'heure choisie, ou jusqu'à trois heures après si Home Assistant était arrêté. Jamais deux fois le même jour
      if (r.actif && t.getHours() >= h && t.getHours() < h + 3 && journal.lis(c.id) !== jour && !(pause.get(c.id) > Date.now())) {
        const l = rappels(D, r, t);
        try { if (l.length) await envoie(r.tel, l); journal.ecris(c.id, jour); } catch (e) { pause.set(c.id, Date.now() + 900000); log('Rappels non envoyés, nouvel essai dans 15 minutes :', e.message); }
      }
    }
  };
  let tour = false; const fois = async () => { if (tour) return; tour = true; try { await passe(); } catch (e) { log('Rappels :', e.message); } tour = false; };
  const affiche = async () => { for (const c of comptes()) { const r = docs(c)['reglages/rappels']; if (r?.widgets || montres.has(c.id)) await publie(c).catch(e => log('Widgets :', e.message)); } };
  setInterval(fois, 60000).unref(); setInterval(affiche, 600000).unref(); setTimeout(() => { fois(); affiche(); }, 15000).unref();
  return {envoie, publie, fois};
}
