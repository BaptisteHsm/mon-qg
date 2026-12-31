// Mon QG : serveur de l'application Home Assistant.
// Chaque compte Home Assistant a ses données, ses photos et son jeton. Il sert la page, garde tout dans /data, passe les demandes à Claude Code et lit les fiches d'articles.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {lance as lanceRappels, rappels as rappelsDe} from './rappels.mjs';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {lireArticle, Refus} from './article.mjs';
import {connexions} from './connexion.mjs';
import {chercheLivre, couvertures} from './livre.mjs';
import {maquette} from './maison3d.mjs';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const WWW = path.join(ICI, 'www');
const DATA = process.env.QG_DATA || '/data';
const PORT = +(process.env.QG_PORT || 8099);
const LOCAL = !!process.env.QG_LOCAL; // essais hors de Home Assistant
const CLAUDE = process.env.QG_CLAUDE || 'claude';
const COMPTES = path.join(DATA, 'comptes'), PRINCIPAL = path.join(DATA, 'principal.json');
const MAISON = path.join(DATA, 'claude'), VIDE = '/tmp/qg-vide';
for (const d of [COMPTES, MAISON, VIDE]) fs.mkdirSync(d, {recursive: true});
const log = (...a) => console.log(new Date().toISOString().slice(0, 19).replace('T', ' '), ...a);

let options = {};
try { options = JSON.parse(fs.readFileSync(path.join(DATA, 'options.json'), 'utf8')); } catch { /* valeurs par défaut */ }
const plat = t => String(t ?? '').normalize('NFC').trim().toLowerCase();
const jetonPrincipal = String(options.jeton_claude || '').trim(), jetons = (Array.isArray(options.autres_comptes) ? options.autres_comptes : []).map(c => ({qui: plat(c?.utilisateur), jeton: String(c?.jeton_claude || '').trim()})).filter(c => c.qui && c.jeton);
const cle = String(options.cle_api || '').trim();
const MODELES = ['haiku', 'sonnet', 'opus'], modele = MODELES.includes(options.modele) ? options.modele : 'sonnet', modeleApi = MODELES.includes(options.modele_api) ? options.modele_api : 'haiku';

// ---------- Comptes : un dossier par utilisateur de Home Assistant
const debut = Date.now() * 1000; // une révision d'avant ce démarrage redemande tout
const comptes = new Map();
const lisFichier = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) || {}; } catch { return {}; } };
const ecrisJson = (f, o) => { fs.writeFileSync(f + '.tmp', JSON.stringify(o)); fs.renameSync(f + '.tmp', f); };
const GENS = path.join(DATA, 'personnes.json'), gens = lisFichier(GENS); // comptes déjà venus : id -> nom affiché
let principal = null;
try { principal = JSON.parse(fs.readFileSync(PRINCIPAL, 'utf8')).id || null; } catch { /* pas encore choisi */ }
function charge(base) {
  for (const f of [base, base + '.bak']) {
    if (!fs.existsSync(f)) continue;
    try { return new Map(Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')))); }
    catch (e) { const c = f + '.illisible-' + Date.now(); fs.renameSync(f, c); log('Fichier de données illisible, mis de côté :', c, e.message); }
  }
  return new Map();
}
const acces = connexions({fichier: path.join(DATA, 'sessions.json'), adresse: options.adresse_ha, log});
const PASSERELLE = process.env.QG_PASSERELLE || '172.30.32.2';
const parHA = q => LOCAL || (q.socket.remoteAddress || '').replace('::ffff:', '') === PASSERELLE;
function compte(q, qui) { // qui : personne connectée en direct, sinon identité donnée par la passerelle
  const lit = h => Buffer.from(String(q.headers[h] || ''), 'latin1').toString('utf8').trim();
  const id = qui ? qui.id : lit('x-remote-user-id') || (LOCAL ? 'essai' : '');
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(id) || id === FOYER) throw new Refus(403, 'invalid_request', "Home Assistant n'a pas indiqué qui est connecté. Mets à jour Home Assistant, puis rouvre la page.");
  const c = ouvreCompte(id);
  if (qui) { c.nom = qui.nom; c.identifiant = c.identifiant || qui.nom; }
  else { c.nom = lit('x-remote-user-display-name') || lit('x-remote-user-name'); c.identifiant = lit('x-remote-user-name'); }
  if (c.nom && gens[id] !== c.nom) { gens[id] = c.nom; ecrisJson(GENS, gens); }
  const g = lit('x-remote-user-groups'); c.admin = qui ? qui.admin : g ? g.split(',').includes('system-admin') : null;
  // Le jeton d'une personne ne sert jamais à une autre
  c.jeton = id === principal ? jetonPrincipal : jetons.find(j => [plat(id), plat(c.identifiant), plat(c.nom)].includes(j.qui))?.jeton || '';
  amorce(c);
  return c;
}
// La maison : livres, cave, jeux et parties, communs à tous les comptes. Chemins et photos commencent par « f- ».
const FOYER = '_foyer', commun = p => typeof p === 'string' && p.startsWith('f-');
const chacun = () => [...new Set([...comptes.keys(), ...Object.keys(gens)])].filter(i => i !== FOYER).map(ouvreCompte);
function ouvreCompte(id) {
  let c = comptes.get(id);
  if (!c) {
    const dossier = path.join(COMPTES, id), photos = path.join(dossier, 'photos'), base = path.join(dossier, 'base.json');
    fs.mkdirSync(photos, {recursive: true});
    const docs = charge(base); if (fs.existsSync(base)) fs.copyFileSync(base, base + '.bak');
    comptes.set(id, c = {id, photos, base, docs, rev: debut, revs: new Map(), partis: new Map()});
  }
  return c;
}
// Têtes préparées avec l'application : posées une seule fois, sur le compte de la personne et nulle part ailleurs
const TETES = path.join(ICI, 'tetes'), depart = (() => { try { return JSON.parse(fs.readFileSync(path.join(TETES, 'depart.json'), 'utf8')); } catch { return []; } })();
function amorce(c) {
  if (c.amorce || !(c.nom || c.identifiant)) return; c.amorce = true;
  if (c.docs.has('reglages/tetes')) return;
  const moi = [c.identifiant, c.nom].map(n => plat(n).split(/[\s._-]+/)[0]), l = depart.filter(t => moi.includes(plat(t.pour))); if (!l.length) return;
  try {
    const liste = l.map(({pour, fichier: f, ...t}) => { const img = 'tete-' + f.replace(/\W/g, '-'); fs.copyFileSync(path.join(TETES, f), path.join(c.photos, img)); return {...t, id: img, img}; });
    modifie(c, {op: 'set', path: 'reglages/tetes', data: {active: liste[0].id, liste}});
  } catch (e) { log('Têtes non posées :', e.message); }
}
// Données de la version 1.0.0, d'avant les comptes : elles attendent leur propriétaire
const ANCIEN = path.join(DATA, 'base.json'), ANCIENNES = path.join(DATA, 'photos');
function reprend(c) {
  if (principal) throw new Refus(409, 'invalid_request', 'un compte principal est déjà choisi');
  if (c.admin === false) throw new Refus(403, 'invalid_request', 'réservé à un administrateur de Home Assistant');
  const v = charge(ANCIEN), suite = new Map([...v, ...c.docs]);
  if (fs.existsSync(ANCIENNES)) for (const f of fs.readdirSync(ANCIENNES)) if (idOk(f) && !fs.existsSync(path.join(c.photos, f))) fs.copyFileSync(path.join(ANCIENNES, f), path.join(c.photos, f));
  ecrire(c.base, suite);
  fs.writeFileSync(PRINCIPAL + '.tmp', JSON.stringify({id: c.id})); fs.renameSync(PRINCIPAL + '.tmp', PRINCIPAL);
  c.rev++; for (const p of v.keys()) if (!c.docs.has(p)) c.revs.set(p, c.rev);
  c.docs = suite; principal = c.id; c.jeton = jetonPrincipal;
  // Les originaux ne partent qu'une fois la copie écrite
  if (fs.existsSync(ANCIEN)) fs.renameSync(ANCIEN, path.join(DATA, 'ancienne-base.json'));
  fs.rmSync(ANCIEN + '.bak', {force: true}); fs.rmSync(ANCIENNES, {recursive: true, force: true});
  log(`Compte principal choisi, ${v.size} fiches reprises.`);
}
const etat = c => ({id: c.id, nom: c.nom, identifiant: c.identifiant || c.nom, claude: c.jeton ? 'abonnement' : cle ? 'api' : null, modele: c.jeton ? modele : modeleApi, depense: cle ? depenses(c.id) : undefined, principal: c.id === principal, aChoisir: !principal && c.admin !== false, anciennes: !principal && fs.existsSync(ANCIEN)});

// ---------- Données : un document JSON par chemin, un fichier par compte écrit d'un bloc
function ecrire(base, m) {
  const t = base + '.tmp', fd = fs.openSync(t, 'w');
  try { fs.writeFileSync(fd, JSON.stringify(Object.fromEntries(m))); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  fs.renameSync(t, base);
}
const estObjet = v => v && typeof v === 'object' && !Array.isArray(v);
const interdit = k => k === '__proto__' || k === 'constructor' || k === 'prototype';
function fusionne(a, b) {
  const r = {...a};
  for (const [k, v] of Object.entries(b)) if (!interdit(k)) r[k] = estObjet(v) && estObjet(r[k]) ? fusionne(r[k], v) : v;
  return r;
}
function chemin(p) {
  const s = typeof p === 'string' ? p.split('/') : [];
  if (!s.length || s.length % 2 || s.length > 16 || s.some(x => !/^[\w.~:@+-]{1,200}$/.test(x) || x === '.' || x === '..' || interdit(x))) throw new Refus(400, 'invalid_argument', 'chemin invalide');
  return p;
}
// ---------- Fiches partagées : une seule fiche, chez son propriétaire. Chacun garde ses cadeaux, sauf en mode « tout ».
const PARTAGES = path.join(DATA, 'partages.json'), partages = lisFichier(PARTAGES); // 'proprio~fiche' -> {compte: 'fiche' | 'tout'}
const MOI = 'data/users/moi/', CADEAUX = ['idees', 'vus', 'bAnniv', 'bNoel'];
const trie = (o, cadeaux) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => k !== 'partage' && CADEAUX.includes(k) === cadeaux));
const cleDe = p => p.startsWith(MOI) && p.includes('~') ? p.slice(MOI.length) : null;
function recue(c, cle) { // fiche d'une autre personne, vue par c
  const mode = partages[cle]?.[c.id], [de, id] = cle.split('~'); if (!mode) return null;
  const chez = ouvreCompte(de), o = chez.docs.get(MOI + id); if (!o) return null;
  return {mode, chez, source: MOI + id, couche: 'cadeaux/' + cle, doc: {...trie(o, false), ...trie(mode === 'tout' ? o : c.docs.get('cadeaux/' + cle), true), partage: {de: gens[de] || 'un autre compte', mode}}};
}
function lis(c, p) {
  if (commun(p)) return ouvreCompte(FOYER).docs.get(p);
  const k = cleDe(p); if (k) return recue(c, k)?.doc;
  const o = c.docs.get(p); if (!o || !p.startsWith(MOI)) return o;
  const avec = partages[c.id + '~' + p.slice(MOI.length)];
  return avec ? {...trie(o, false), ...trie(o, true), partage: {avec}} : o;
}
function toutes(c) {
  const m = {}; for (const p of c.docs.keys()) if (!p.startsWith('cadeaux/')) m[p] = lis(c, p);
  for (const k in partages) { const r = recue(c, k); if (r) m[MOI + k] = r.doc; }
  for (const [p, o] of ouvreCompte(FOYER).docs) m[p] = o;
  return m;
}
function touche(c, p, parti) { c.rev++; if (parti) { c.revs.delete(p); c.partis.set(p, c.rev); } else { c.revs.set(p, c.rev); c.partis.delete(p); } }
function previens(proprio, p) { // la fiche a bougé chez son propriétaire
  const k = proprio.id + '~' + p.slice(MOI.length); if (!p.startsWith(MOI) || !partages[k]) return;
  for (const id in partages[k]) touche(ouvreCompte(id), MOI + k, !proprio.docs.has(p));
  if (!proprio.docs.has(p)) { for (const id in partages[k]) oublie(ouvreCompte(id), k); delete partages[k]; ecrisJson(PARTAGES, partages); }
}
function oublie(c, k) { if (c.docs.has('cadeaux/' + k)) { const s = new Map(c.docs); s.delete('cadeaux/' + k); ecrire(c.base, s); c.docs = s; } }
function partage(c, {fiche, avec}) {
  if (!/^[\w-]{1,100}$/.test(String(fiche)) || !c.docs.has(MOI + fiche) || !estObjet(avec)) throw new Refus(400, 'invalid_argument', 'fiche introuvable');
  const k = c.id + '~' + fiche, avant = partages[k] || {}, suite = {...avant};
  for (const [id, mode] of Object.entries(avec)) {
    if (id === c.id || interdit(id) || !Object.hasOwn(gens, id)) throw new Refus(400, 'invalid_argument', 'compte inconnu');
    if (mode === 'fiche' || mode === 'tout') suite[id] = mode; else delete suite[id];
  }
  if (Object.keys(suite).length) partages[k] = suite; else delete partages[k];
  ecrisJson(PARTAGES, partages); touche(c, MOI + fiche);
  for (const id of new Set([...Object.keys(avant), ...Object.keys(suite)])) if (avant[id] !== suite[id]) touche(ouvreCompte(id), MOI + k, !suite[id]);
}
function modifieRecue(c, k, {op, data, retire}) {
  const r = recue(c, k); if (!r) { if (op === 'delete') return; throw new Refus(404, 'invalid_argument', "cette fiche n'est plus partagée avec toi"); }
  if (op === 'delete') { delete partages[k][c.id]; if (!Object.keys(partages[k]).length) delete partages[k]; ecrisJson(PARTAGES, partages); touche(c, MOI + k, true); touche(r.chez, r.source); return; }
  const neuf = applique(r.doc, op, data, retire), chez = r.chez.docs.get(r.source);
  const fiche = {...trie(neuf, false), ...trie(r.mode === 'tout' ? neuf : chez, true)}, s = new Map(r.chez.docs);
  if (JSON.stringify(fiche) !== JSON.stringify({...trie(chez, false), ...trie(chez, true)})) { s.set(r.source, fiche); ecrire(r.chez.base, s); r.chez.docs = s; touche(r.chez, r.source); previens(r.chez, r.source); }
  if (r.mode === 'fiche') { const m = new Map(c.docs); m.set(r.couche, trie(neuf, true)); ecrire(c.base, m); c.docs = m; touche(c, MOI + k); }
}
function applique(avant, op, data, retire) {
  if (op === 'set') return data;
  if (op === 'update') return fusionne(avant, data);
  const r = {...avant}; for (const [k, v] of Object.entries(data)) if (!interdit(k)) r[k] = v; // « champs » : remplace seulement ce qui a changé
  for (const k of Array.isArray(retire) ? retire : []) delete r[k];
  return r;
}
function modifie(c, {op, path: p, data, retire}) {
  chemin(p);
  if (p.startsWith('cadeaux/')) throw new Refus(400, 'invalid_argument', 'chemin invalide');
  const moi = c; if (commun(p)) c = ouvreCompte(FOYER);
  const {docs} = c;
  const avant = docs.get(p);
  if (op === 'delete') { if (avant === undefined && !cleDe(p)) return; }
  else if (!estObjet(data)) throw new Refus(400, 'invalid_argument', 'document invalide');
  else if ((op === 'update' || op === 'champs') && avant === undefined && !cleDe(p)) throw new Refus(404, 'invalid_argument', "ce document n'existe plus");
  else if (!['set', 'update', 'champs'].includes(op)) throw new Refus(400, 'invalid_argument', 'opération inconnue');
  if (cleDe(p)) return modifieRecue(c, cleDe(p), {op, data, retire});
  const suite = new Map(docs);
  if (op === 'delete') suite.delete(p); else { const o = {...applique(avant, op, data, retire)}; if (p.startsWith(MOI)) delete o.partage; suite.set(p, o); }
  ecrire(c.base, suite); // en mémoire seulement si le disque a suivi
  c.docs = suite;
  if (moi !== c) { for (const x of new Set([moi, ...chacun()])) touche(x, p, op === 'delete'); return; }
  touche(c, p, op === 'delete'); previens(c, p);
}
function depuis(c, r) {
  const {revs, partis, rev} = c;
  if (!(r >= debut && r <= rev)) return {rev, tout: true, docs: toutes(c)};
  return {rev, docs: Object.fromEntries([...revs].filter(([, v]) => v > r).map(([p]) => [p, lis(c, p)]).filter(([, o]) => o)), partis: [...partis].filter(([, v]) => v > r).map(([p]) => p)};
}

// ---------- Photos
const idOk = id => /^[A-Za-z0-9][\w.~-]{0,150}$/.test(id) && !id.includes('..');
const typeImage = b => b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b.subarray(0, 8).toString('latin1') === '\x89PNG\r\n\x1a\n' ? 'image/png' : b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP' ? 'image/webp' : b.subarray(0, 4).toString() === 'GIF8' ? 'image/gif' : null;
function rangePhoto(c, id, b) {
  if (commun(id)) c = ouvreCompte(FOYER);
  if (!idOk(id)) throw new Refus(400, 'invalid_argument', 'identifiant invalide');
  if (!typeImage(b)) throw new Refus(415, 'unsupported_type', "ce fichier n'est pas une image");
  const f = path.join(c.photos, id); fs.writeFileSync(f + '.tmp', b); fs.renameSync(f + '.tmp', f);
  return {id, url: '_blob/' + id, sizeBytes: b.length};
}

// ---------- Dépense estimée par Claude Code, par mois et par compte (clé API seulement)
const COUT = path.join(DATA, 'depenses.json');
let couts = {}; try { couts = JSON.parse(fs.readFileSync(COUT, 'utf8')) || {}; } catch { /* premier usage */ }
const mois = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const depenses = id => { const m = couts[mois()] || {}; return {moi: m[id] || 0, maison: Object.values(m).reduce((a, b) => a + b, 0)}; };
function compteDepense(id, usd) {
  if (!(usd > 0)) return;
  const m = couts[mois()] ??= {}; m[id] = (m[id] || 0) + usd;
  try { fs.writeFileSync(COUT + '.tmp', JSON.stringify(couts)); fs.renameSync(COUT + '.tmp', COUT); } catch (e) { log('Dépense non enregistrée :', e.message); }
}

// ---------- Claude, par Claude Code : le jeton de la personne s'il existe, sinon la clé API. Jamais de passage de l'un à l'autre en cours de route
const taches = new Map(), file = [];
let actifs = 0;
function demande(c, {texte, images = [], web = false, json = false}) {
  if (typeof texte !== 'string' || !texte.trim() || texte.length > 260000) throw new Refus(400, 'invalid_request', 'demande vide ou trop longue');
  if (!Array.isArray(images) || images.length > 10 || images.some(i => !/^image\/(jpeg|png|webp|gif)$/.test(i?.type) || typeof i.data !== 'string')) throw new Refus(400, 'images_unavailable', 'images invalides');
  const id = randomBytes(12).toString('hex'), t = {id, compte: c.id, jeton: c.jeton, acces: c.jeton ? 'abonnement' : 'api', etat: 'attente', vu: Date.now(), texte, images, web: !!web, json: !!json};
  taches.set(id, t);
  if (!c.jeton && !cle) finir(t, {code: 'not_granted', message: "aucun jeton Claude n'est enregistré"});
  else { file.push(t); suivante(); }
  return id;
}
function finir(t, erreur, r) {
  if (t.etat === 'fini') return;
  clearTimeout(t.limite); t.etat = 'fini'; t.erreur = erreur ? {...erreur, acces: t.acces} : undefined; t.resultat = r; t.images = t.texte = t.jeton = null; t.fin = Date.now();
  if (erreur && erreur.code !== 'cancelled') log('Claude :', erreur.code, erreur.message);
}
function suivante() { while (actifs < 2 && file.length) { const t = file.shift(); if (t.etat === 'attente') lance(t); } }
function lance(t) {
  actifs++; t.etat = 'cours'; const api = t.acces === 'api';
  const outils = t.web ? 'WebSearch' : '';
  const args = ['-p', '--input-format', 'stream-json', '--output-format', 'stream-json', '--verbose', '--no-session-persistence', '--strict-mcp-config', '--restricted', '--setting-sources', '', '--tools', outils,
    '--system-prompt', "Tu réponds aux demandes d'une application personnelle. Donne uniquement ce que la demande exige, sans préambule." + (t.json ? ' Ta réponse finale est lue par un programme : elle contient une seule valeur JSON valide et rien d\'autre.' : '') + (t.web ? ' Utilise la recherche web quand la demande porte sur des informations actuelles.' : ''),
    '--model', api ? modeleApi : modele, ...(t.web ? ['--allowedTools', 'WebSearch'] : [])];
  // Seul ce qui est utile est transmis au processus
  const env = {PATH: process.env.PATH, HOME: MAISON, CLAUDE_CONFIG_DIR: MAISON, LANG: 'C.UTF-8', DISABLE_AUTOUPDATER: '1', CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1', ...(api ? {ANTHROPIC_API_KEY: cle} : {CLAUDE_CODE_OAUTH_TOKEN: t.jeton})};
  const p = spawn(CLAUDE, args, {cwd: VIDE, env, stdio: ['pipe', 'pipe', 'pipe']});
  t.stop = () => { p.kill('SIGTERM'); setTimeout(() => p.kill('SIGKILL'), 3000).unref(); };
  t.limite = setTimeout(() => { finir(t, {code: 'upstream_error', message: 'pas de réponse au bout de cinq minutes'}); t.stop(); }, 300000);
  let reste = '', err = '', res = null, auth = false, limite = false;
  const sources = new Map();
  p.stdout.setEncoding('utf8'); p.stderr.setEncoding('utf8');
  const ligne = l => {
    if (!l.trim()) return;
    let e; try { e = JSON.parse(l); } catch { return; }
    if (e.error === 'authentication_failed') auth = true;
    if (e.error === 'rate_limit' || e.error === 'billing_error') limite = true;
    if (e.type === 'user') for (const m of l.matchAll(/\\?"url\\?"\s*:\s*\\?"(https?:\/\/[^"\\\s]+)/g)) sources.set(m[1], {url: m[1], title: ''});
    if (e.type === 'result') res = e;
  };
  p.stdout.on('data', d => { reste += d; const l = reste.split('\n'); reste = l.pop(); l.forEach(ligne); });
  p.stderr.on('data', d => { err = (err + d).slice(-2000); });
  p.stdin.on('error', () => {});
  let clos = false;
  const fin = e => {
    if (clos) return; clos = true; ligne(reste); actifs--;
    if (api) compteDepense(t.compte, res?.total_cost_usd);
    const m = String(res?.result || err || e?.message || '').trim().slice(0, 300);
    if (res && !res.is_error && typeof res.result === 'string' && res.result.trim()) finir(t, null, {text: res.result, truncated: false, sources: [...sources.values()].slice(0, 60)});
    else if (auth || /not logged in|authenticat|invalid api key|oauth/i.test(m)) finir(t, {code: 'not_granted', message: 'jeton refusé : ' + m});
    else if (limite || /usage limit|rate.?limit|limit reached|hit your .*limit|credit balance|\b429\b/i.test(m)) finir(t, {code: 'rate_limited', message: m});
    else finir(t, {code: 'upstream_error', message: m || 'réponse vide'});
    suivante();
  };
  p.on('error', fin); p.on('close', () => fin());
  p.stdin.end(JSON.stringify({type: 'user', message: {role: 'user', content: [{type: 'text', text: t.texte}, ...t.images.map(i => ({type: 'image', source: {type: 'base64', media_type: i.type, data: i.data}}))]}}) + '\n');
}
function annule(t) { if (t.etat === 'fini') return; const c = t.etat === 'cours'; finir(t, {code: 'cancelled', message: 'arrêté'}); if (c) t.stop?.(); }
setInterval(() => { const n = Date.now(); for (const [id, t] of taches) if (t.etat === 'fini' ? n - t.fin > 600000 : n - t.vu > 180000) { annule(t); if (t.etat === 'fini' && n - t.fin > 600000) taches.delete(id); } }, 30000).unref();

// ---------- Vêtements : un calcul à la fois, dans un processus à part
const MODELE_V = process.env.QG_VETEMENTS || path.join(ICI, 'modele', 'vetements.onnx');
let tour = Promise.resolve();
const SILUETA = process.env.QG_SILUETA || path.join(WWW, 'detourage');
const CALCULS = {
  vetement: {cote: 768, rend: 768 * 768, args: mo => [path.join(ICI, 'vetement.mjs'), MODELE_V, String(mo > 2100 ? 768 : 512)]},
  silhouette: {cote: 320, rend: 320 * 320 * 4, args: () => [path.join(ICI, 'silhouette.mjs'), SILUETA]},
};
function calcul(nom, px) {
  const K = CALCULS[nom]; if (px.length !== K.cote * K.cote * 3) throw new Refus(400, 'invalid_argument', 'image invalide');
  // La taille du calcul suit la mémoire libre : 1,5 Go en 768, 0,9 Go en 512. En dernier recours, le système arrête ce calcul avant Home Assistant
  const libre = () => Math.round((+/MemAvailable:\s+(\d+)/.exec((() => { try { return fs.readFileSync('/proc/meminfo', 'utf8'); } catch { return ''; } })())?.[1] || 9e6) / 1024);
  const fait = tour.then(() => new Promise((ok, ko) => {
    const mo = +process.env.QG_MO || libre();
    if (mo < 600) { log('Préparation des photos remise à plus tard (' + nom + ') : mémoire libre', mo, 'Mo'); return ko(new Refus(503, 'memoire', `il reste ${mo} Mo de mémoire libre sur Home Assistant, il en faut au moins 600`)); }
    const l = [], p = spawn('nice', ['-n', '15', process.execPath, '--expose-gc', ...K.args(mo)], {stdio: ['pipe', 'pipe', 'pipe'], env: {PATH: process.env.PATH, HOME: '/tmp'}}), t = setTimeout(() => p.kill('SIGKILL'), 120000); let err = '';
    p.stdout.on('data', d => l.push(d)); p.stderr.on('data', d => { err = (err + d).slice(-500); }); p.stdin.on('error', () => {});
    p.on('error', ko); p.on('close', (c, sig) => { clearTimeout(t); const b = Buffer.concat(l); if (c === 0 && b.length === K.rend) ok(b); else { const tue = sig === 'SIGKILL' || c === 137; log('Préparation des photos : échec (' + nom + ')', c ?? sig, 'mémoire libre au départ', mo, 'Mo', err); ko(tue ? new Refus(503, 'memoire', 'la mémoire de Home Assistant a manqué pendant le calcul') : new Refus(500, 'unavailable', "le calcul de découpe s'est arrêté")); } });
    p.stdin.end(px);
  }));
  tour = fait.catch(() => {}); return fait;
}

// ---------- Calendriers de Home Assistant (lecture seule)
const HA = process.env.QG_HA || 'http://supervisor/core/api', CLE_HA = process.env.SUPERVISOR_TOKEN || '';
async function maison(u) {
  let r; try { r = await fetch(HA + u, {headers: {Authorization: 'Bearer ' + CLE_HA}, signal: AbortSignal.timeout(20000)}); } catch { throw new Refus(502, 'unavailable', "Home Assistant n'a pas répondu"); }
  if (!r.ok) throw new Refus(502, 'unavailable', "Home Assistant a refusé la lecture (" + r.status + ')');
  return r.json();
}
async function demandeHA(m, u, o, base = HA) {
  let r; try { r = await fetch(base + u, {method: m, headers: {Authorization: 'Bearer ' + CLE_HA, 'Content-Type': 'application/json'}, body: o && JSON.stringify(o), signal: AbortSignal.timeout(20000)}); } catch { throw new Refus(502, 'unavailable', "Home Assistant n'a pas répondu"); }
  if (!r.ok) throw new Refus(502, 'unavailable', 'Home Assistant a refusé (' + r.status + ')');
  return r.json().catch(() => ({}));
}
// L'adresse du QG dans Home Assistant, ouverte quand on touche une notification
let pageQG = null;
const page = async () => { if (pageQG === null) try { const x = await demandeHA('GET', '/addons/self/info', null, process.env.QG_SUP || 'http://supervisor'), n = x?.data?.slug; pageQG = /^[a-z0-9_-]+$/i.test(n || '') ? '/' + n : ''; } catch { return ''; } return pageQG; };
const ENVOIS = path.join(DATA, 'rappels.json'), envois = lisFichier(ENVOIS);
const R = lanceRappels({comptes: () => chacun(), docs: toutes, log, page, appelle: demandeHA,
  suffixe: c => c.id === principal || !principal && chacun().length < 2 ? '' : '_' + (plat(gens[c.id] || c.nom || c.id).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 30) || c.id.replace(/\W/g, '').toLowerCase().slice(0, 12)),
  journal: {lis: id => envois[id], ecris: (id, j) => { envois[id] = j; fs.writeFileSync(ENVOIS + '.tmp', JSON.stringify(envois)); fs.renameSync(ENVOIS + '.tmp', ENVOIS); }}});
const telephones = async () => { const l = await maison('/services'), n = (Array.isArray(l) ? l : []).find(x => x?.domain === 'notify')?.services || {}; return Object.entries(n).filter(([k]) => /^mobile_app_[a-z0-9_]+$/.test(k)).map(([id, x]) => ({id, nom: String(x?.name || id).replace(/^Send a notification (via|to|with) (mobile_app_)?/i, '').replace(/^mobile_app_/, '').replace(/_/g, ' ').slice(0, 60)})); };
let essaiT = 0;
// Météo : l'entité choisie dans la configuration, sinon la première qui donne une température
let ciel = null;
async function meteo() {
  if (ciel && Date.now() - ciel.t < 600000) return ciel.v;
  const l = (await maison('/states')).filter(e => /^weather\./.test(e?.entity_id) && Number.isFinite(e.attributes?.temperature)), voulu = String(options.meteo || '').trim();
  const e = l.find(x => x.entity_id === voulu) || (voulu ? null : l.find(x => /^weather\.(forecast_)?(home|maison|domicile)$/.test(x.entity_id)) || l[0]);
  const f = e && /F/.test(e.attributes.temperature_unit || ''), v = e ? {degre: Math.round(f ? (e.attributes.temperature - 32) / 1.8 : e.attributes.temperature), ciel: String(e.state)} : {};
  ciel = {t: Date.now(), v}; return v;
}
const jourDe = d => String(d?.date || d?.dateTime || d || '').slice(0, 10);
async function evenements(id) {
  if (!/^calendar\.[a-z0-9_]{1,200}$/.test(id)) throw new Refus(400, 'invalid_argument', 'calendrier inconnu');
  const t = new Date(), iso = n => new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate() + n)).toISOString();
  const l = await maison(`/calendars/${id}?start=${iso(0)}&end=${iso(366)}`);
  return (Array.isArray(l) ? l : []).slice(0, 2000).map(e => ({titre: String(e?.summary || '').slice(0, 200), note: String(e?.description || '').slice(0, 500), jour: jourDe(e?.start)})).filter(e => e.titre && /^\d{4}-\d\d-\d\d$/.test(e.jour));
}

// ---------- Maquette 3D de la maison
const M3 = maquette({data: DATA, Refus, demandeHA, cleHA: CLE_HA, adresseHA: HA, log});

// ---------- HTTP
const TYPES = {html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', wasm: 'application/wasm', woff2: 'font/woff2', onnx: 'application/octet-stream', svg: 'image/svg+xml', png: 'image/png', webmanifest: 'application/manifest+json'};
const corps = (q, max) => new Promise((ok, ko) => { const l = []; let n = 0; q.on('data', d => { n += d.length; if (n > max) { ko(new Refus(413, 'too_large', 'fichier trop lourd')); q.destroy(); } else l.push(d); }); q.on('end', () => ok(Buffer.concat(l))); q.on('error', ko); });
const lisJson = async (q, max) => { try { return JSON.parse((await corps(q, max)).toString('utf8')); } catch (e) { if (e instanceof Refus) throw e; throw new Refus(400, 'invalid_argument', 'demande illisible'); } };
const rend = (s, code, o) => { const b = Buffer.from(JSON.stringify(o)); s.writeHead(code, {'Content-Type': 'application/json; charset=utf-8', 'Content-Length': b.length, 'Cache-Control': 'no-store'}); s.end(b); };
function fichier(s, f, type, cache) {
  fs.stat(f, (e, i) => {
    if (e || !i.isFile()) return rend(s, 404, {code: 'not_found', message: 'introuvable'});
    s.writeHead(200, {'Content-Type': type, 'Content-Length': i.size, 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN'});
    fs.createReadStream(f).on('error', () => s.destroy()).pipe(s);
  });
}
async function route(q, s) {
  const u = new URL(q.url, 'http://x'), p = decodeURIComponent(u.pathname), m = q.method;
  if (m !== 'GET' && m !== 'HEAD' && q.headers['x-qg'] !== '1') throw new Refus(403, 'invalid_request', 'demande refusée');
  const direct = !parHA(q), donnees = p.startsWith('/_blob/') || p.startsWith('/api/');
  if (direct && m === 'GET' && p.startsWith('/connexion')) {
    if (p === '/connexion') return acces.page(q, s);
    if (p === '/connexion/aller') return acces.part(q, s);
    if (p === '/connexion/retour') { try { return await acces.revient(q, s, u); } catch (e) { log('Connexion :', e.message); return acces.page(q, s, "La connexion n'a pas abouti : " + (e instanceof Refus ? e.message : 'erreur du serveur') + '.'); } }
  }
  const qui = direct && (donnees || p === '/' || p === '/index.html') ? await acces.lis(q) : null;
  if (direct && !qui) {
    if (donnees) throw new Refus(401, 'connexion', 'reconnecte-toi');
    if (p === '/' || p === '/index.html') { s.writeHead(302, {Location: '/connexion', 'Cache-Control': 'no-store'}); return s.end(); }
  }
  const c = donnees ? compte(q, qui) : null;
  if (p === '/api/deconnexion' && m === 'POST') { if (direct) await acces.quitte(q, s); return rend(s, 200, {}); }
  if (p.startsWith('/_blob/')) {
    const id = p.slice(7), f = path.join((commun(id) ? ouvreCompte(FOYER) : c).photos, id);
    if (!idOk(id) || !fs.existsSync(f)) throw new Refus(404, 'not_found', 'photo introuvable');
    const h = Buffer.alloc(16), fd = fs.openSync(f, 'r'); fs.readSync(fd, h, 0, 16, 0); fs.closeSync(fd);
    return fichier(s, f, typeImage(h) || 'application/octet-stream', 'private, max-age=31536000, immutable');
  }
  if (p === '/api/etat') return rend(s, 200, {...etat(c), direct});
  if (p === '/api/principal' && m === 'POST') { reprend(c); return rend(s, 200, etat(c)); }
  if (p === '/api/db') { if (m === 'POST') modifie(c, await lisJson(q, 2e6)); return rend(s, 200, depuis(c, +(u.searchParams.get('rev') || 0))); }
  if (p === '/api/personnes') return rend(s, 200, Object.entries(gens).filter(([id]) => id !== c.id).map(([id, nom]) => ({id, nom})));
  if (p === '/api/partage' && m === 'POST') { partage(c, await lisJson(q, 1e5)); return rend(s, 200, depuis(c, +(u.searchParams.get('rev') || 0))); }
  if ((p === '/api/vetement' || p === '/api/silhouette') && m === 'POST') { const b = await calcul(p.slice(5), await corps(q, 2e6)); s.writeHead(200, {'Content-Type': 'application/octet-stream', 'Content-Length': b.length, 'Cache-Control': 'no-store'}); return s.end(b); }
  if (p.startsWith('/api/maison3d/')) {
    const x = p.slice(14);
    if (m === 'GET') { if (x === 'etat') return rend(s, 200, M3.etat(c, principal)); if (x === 'page') return M3.page(c, principal, s); if (x.startsWith('camera/')) return M3.camera(c, principal, x.slice(7), s); }
    if (m === 'POST') {
      if (x === 'etats') return rend(s, 200, await M3.etats(c, principal, (await lisJson(q, 3e4)).ids)); if (x === 'agir') return rend(s, 200, await M3.agis(c, principal, await lisJson(q, 1e4)));
      if (x === 'importer') return rend(s, 200, M3.importe(c, principal, await corps(q, 6e6))); if (x === 'retirer') return rend(s, 200, M3.retire(c, principal)); if (x === 'comptes') return rend(s, 200, M3.comptes(c, principal, await lisJson(q, 1e4)));
    }
    throw new Refus(404, 'not_found', 'introuvable');
  }
  if (p === '/api/meteo') return rend(s, 200, await meteo());
  if (p === '/api/telephones') return rend(s, 200, await telephones());
  if (p === '/api/rappels/widgets' && m === 'POST') { await R.publie(c); return rend(s, 200, {}); }
  if (p === '/api/rappels/essai' && m === 'POST') {
    if (Date.now() - essaiT < 4000) throw new Refus(429, 'rate_limited', 'attends quelques secondes'); essaiT = Date.now();
    const r = toutes(c)['reglages/rappels'] || {}, l = rappelsDe(toutes(c), r); if (!/^mobile_app_[a-z0-9_]{1,120}$/.test(r.tel || '')) throw new Refus(400, 'invalid_argument', 'choisis un téléphone');
    await R.envoie(r.tel, l.length ? l : ["Les rappels fonctionnent. Rien à signaler aujourd'hui."]); return rend(s, 200, {n: l.length});
  }
  if (p === '/api/calendriers') { const l = await maison('/calendars'); return rend(s, 200, (Array.isArray(l) ? l : []).map(x => ({id: x.entity_id, nom: x.name || x.entity_id}))); }
  if (p.startsWith('/api/calendriers/')) return rend(s, 200, await evenements(p.slice(17)));
  if (p === '/api/photos' && m === 'POST') return rend(s, 200, rangePhoto(c, (u.searchParams.get('foyer') ? 'f-' : '') + randomBytes(16).toString('hex'), await corps(q, 15e6)));
  if (p.startsWith('/api/photos/')) {
    const id = p.slice(12); if (!idOk(id)) throw new Refus(400, 'invalid_argument', 'identifiant invalide');
    if (m === 'PUT') return rend(s, 200, rangePhoto(c, id, await corps(q, 15e6)));
    if (m === 'DELETE') { fs.rmSync(path.join((commun(id) ? ouvreCompte(FOYER) : c).photos, id), {force: true}); return rend(s, 200, {}); }
  }
  if (p === '/api/claude' && m === 'POST') return rend(s, 200, {id: demande(c, await lisJson(q, 40e6))});
  if (p.startsWith('/api/claude/')) {
    const t = taches.get(p.slice(12)); if (!t || t.compte !== c.id) throw new Refus(404, 'upstream_error', "cette demande n'existe plus");
    if (m === 'DELETE') { annule(t); return rend(s, 200, {}); }
    t.vu = Date.now(); return rend(s, 200, t.etat === 'fini' ? {fini: true, erreur: t.erreur, resultat: t.resultat} : {fini: false});
  }
  if (p === '/api/livre' && m === 'POST') return rend(s, 200, await chercheLivre(await lisJson(q, 1e4)));
  if (p === '/api/couverture' && m === 'POST') return rend(s, 200, await couvertures(await lisJson(q, 1e4)));
  if (p === '/api/article' && m === 'POST') return rend(s, 200, await lireArticle((await lisJson(q, 1e4)).url));
  if (m !== 'GET' && m !== 'HEAD') throw new Refus(405, 'invalid_request', 'méthode refusée');
  const f = path.normalize(path.join(WWW, p === '/' ? 'index.html' : p));
  if (!f.startsWith(WWW + path.sep)) throw new Refus(404, 'not_found', 'introuvable');
  fichier(s, f, TYPES[f.split('.').pop()] || 'application/octet-stream', /detourage|[\\/](?:maison|trois)[\\/]|\.woff2$/.test(f) ? 'private, max-age=31536000' : 'no-cache');
}
http.createServer((q, s) => {
  // L'identité transmise par en-tête n'est crue que si elle vient de la passerelle de Home Assistant. Sinon, il faut une session.
  route(q, s).catch(e => { if (!(e instanceof Refus)) log('Erreur', q.method, q.url.split('?')[0], e.message); if (s.headersSent) return s.destroy(); rend(s, e.statut || 500, {code: e.code_qg || 'unavailable', message: e instanceof Refus ? e.message : 'erreur du serveur'}); });
}).listen(PORT, () => log(`Mon QG est prêt. Claude : ${jetonPrincipal ? 'jeton du compte principal' : 'pas de jeton principal'}${jetons.length ? `, ${jetons.length} autre(s) jeton(s)` : ''} (${modele})${cle ? `, clé API pour les autres comptes (${modeleApi})` : ', pas de clé API'}. ${principal ? 'Compte principal choisi.' : 'Compte principal à choisir dans la page.'}`));
for (const x of ['SIGTERM', 'SIGINT']) process.on(x, () => { for (const t of taches.values()) annule(t); process.exit(0); });
