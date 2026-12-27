// Accès direct, sans passer par l'interface de Home Assistant : chacun se connecte avec son compte Home Assistant.
// Mon QG ne voit jamais le mot de passe. Il garde un accès renouvelable, revérifié chaque jour, pour qu'un compte supprimé perde l'accès.
import fs from 'node:fs';
import {createHash, randomBytes, timingSafeEqual} from 'node:crypto';
import {Refus} from './article.mjs';

const JOUR = 86400000, INTERNE = process.env.QG_HA_WEB || 'http://homeassistant:8123';
const hache = t => createHash('sha256').update(t).digest('hex');
const cookies = q => Object.fromEntries(String(q.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(c => c.length === 2));

export function connexions({fichier, adresse, log}) {
  let S = {}; try { S = JSON.parse(fs.readFileSync(fichier, 'utf8')) || {}; } catch { /* aucune session */ }
  const garde = () => { fs.writeFileSync(fichier + '.tmp', JSON.stringify(S), {mode: 0o600}); fs.renameSync(fichier + '.tmp', fichier); };
  const externe = String(adresse || '').trim().replace(/\/+$/, '');
  const bases = [INTERNE, ...(/^https?:\/\//.test(externe) ? [externe] : [])];

  // Adresse par laquelle la personne a ouvert la page
  function ici(q) {
    const h = String(q.headers.host || '');
    if (!/^([\w.-]+|\[[0-9a-f:]+\])(:\d{1,5})?$/i.test(h)) throw new Refus(400, 'invalid_request', 'adresse invalide');
    return (q.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http') + '://' + h;
  }
  const maison = q => bases[1] || 'http://' + new URL(ici(q)).hostname + ':8123';

  async function jeton(champs) {
    let panne;
    for (const b of bases) {
      let r; try { r = await fetch(b + '/auth/token', {method: 'POST', body: new URLSearchParams(champs), signal: AbortSignal.timeout(10000)}); } catch (e) { panne = e; continue; }
      if (r.status === 400 || r.status === 403) throw new Refus(401, 'connexion', 'connexion refusée par Home Assistant');
      if (r.ok) return {...await r.json(), base: b};
      panne = Error('HTTP ' + r.status);
    }
    throw new Refus(502, 'unavailable', "Home Assistant n'a pas répondu (" + (panne?.cause?.code || panne?.message || '?') + ')');
  }
  const identite = (base, acces) => new Promise((ok, ko) => {
    const w = new WebSocket(base.replace(/^http/, 'ws') + '/api/websocket'), rate = () => { clearTimeout(t); try { w.close(); } catch { /* déjà fermée */ } ko(new Refus(502, 'unavailable', "Home Assistant n'a pas répondu")); }, t = setTimeout(rate, 10000);
    w.onerror = rate;
    w.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch { return rate(); }
      if (m.type === 'auth_required') w.send(JSON.stringify({type: 'auth', access_token: acces}));
      else if (m.type === 'auth_ok') w.send(JSON.stringify({id: 1, type: 'auth/current_user'}));
      else if (m.type === 'result' && m.success && m.result?.id) { clearTimeout(t); w.close(); ok({id: String(m.result.id), nom: String(m.result.name || ''), admin: !!m.result.is_admin}); }
      else if (m.type === 'auth_invalid') { clearTimeout(t); w.close(); ko(new Refus(401, 'connexion', 'connexion refusée par Home Assistant')); }
      else if (m.type === 'result') rate();
    };
  });

  const enCours = new Map();
  async function lis(q) {
    const c = cookies(q).qg, k = c && hache(c), s = k && Object.hasOwn(S, k) ? S[k] : null;
    if (!s) return null;
    if (Date.now() - s.verif > JOUR) {
      if (!enCours.has(k)) enCours.set(k, (async () => { const j = await jeton({grant_type: 'refresh_token', refresh_token: s.refresh, client_id: s.client}); Object.assign(s, await identite(j.base, j.access_token), {verif: Date.now()}); garde(); })().finally(() => enCours.delete(k)));
      try { await enCours.get(k); }
      catch (e) {
        if (e.code_qg === 'connexion') { delete S[k]; garde(); log('Session fermée : Home Assistant ne reconnaît plus ce compte.'); return null; }
        if (Date.now() - s.verif > 7 * JOUR) return null; // Home Assistant injoignable depuis trop longtemps
      }
    }
    return {id: s.id, nom: s.nom, admin: s.admin};
  }
  const cookie = (n, v, age, sur) => `${n}=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${sur ? '; Secure' : ''}`;
  function part(q, s) {
    const base = ici(q), etat = randomBytes(18).toString('hex'), u = new URL(maison(q) + '/auth/authorize');
    u.search = new URLSearchParams({response_type: 'code', client_id: base + '/', redirect_uri: base + '/connexion/retour', state: etat});
    s.writeHead(302, {Location: u.href, 'Set-Cookie': cookie('qg_etat', etat, 900, base.startsWith('https')), 'Cache-Control': 'no-store'}); s.end();
  }
  async function revient(q, s, u) {
    const base = ici(q), a = Buffer.from(u.searchParams.get('state') || ''), b = Buffer.from(cookies(q).qg_etat || '');
    if (!a.length || a.length !== b.length || !timingSafeEqual(a, b)) throw new Refus(400, 'connexion', 'la demande de connexion a expiré, recommence');
    const j = await jeton({grant_type: 'authorization_code', code: u.searchParams.get('code') || '', client_id: base + '/'}), qui = await identite(j.base, j.access_token);
    const c = randomBytes(32).toString('hex');
    S[hache(c)] = {...qui, refresh: j.refresh_token, client: base + '/', cree: Date.now(), verif: Date.now()}; garde();
    s.writeHead(302, {Location: '/', 'Set-Cookie': [cookie('qg', c, 34560000, base.startsWith('https')), cookie('qg_etat', '', 0)], 'Cache-Control': 'no-store'}); s.end();
  }
  async function quitte(q, s) {
    const c = cookies(q).qg, k = c && hache(c), x = k && Object.hasOwn(S, k) ? S[k] : null;
    if (x) { delete S[k]; garde(); for (const b of bases) try { await fetch(b + '/auth/revoke', {method: 'POST', body: new URLSearchParams({token: x.refresh}), signal: AbortSignal.timeout(5000)}); break; } catch { /* essaie l'adresse suivante */ } }
    s.setHeader('Set-Cookie', cookie('qg', '', 0));
  }
  function page(q, s, erreur) {
    const e = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
    const b = Buffer.from(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Mon QG</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="manifest" href="/app.webmanifest"><link rel="apple-touch-icon" href="/icone-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Mon QG"><meta name="theme-color" content="#000000"><link rel="stylesheet" href="/qg.css"></head><body><main style="min-height:80vh;display:grid;place-content:center;justify-items:center;gap:18px;padding:24px;text-align:center"><img src="/icone-192.png" width="112" height="112" alt=""><h1>Mon QG</h1>${erreur ? `<p role="alert" style="color:var(--err)">${e(erreur)}</p>` : ''}<p style="max-width:34ch">Connecte-toi avec ton compte Home Assistant pour retrouver ton espace.</p><a class="btn pri" href="/connexion/aller">Se connecter</a><p class="mut" style="max-width:40ch">Home Assistant s'ouvrira à l'adresse ${e(maison(q))}. Si elle est fausse, corrige-la dans la configuration de l'application.</p></main></body></html>`);
    s.writeHead(erreur ? 400 : 200, {'Content-Type': 'text/html; charset=utf-8', 'Content-Length': b.length, 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY'}); s.end(b);
  }
  return {lis, part, revient, quitte, page};
}
