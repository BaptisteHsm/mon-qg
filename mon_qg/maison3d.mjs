// Maquette 3D de la maison : le fichier reste dans les données de l'application, jamais dans le dépôt.
// La page ne parle pas à Home Assistant : elle demande ici des états et des actions, limités à ses propres entités.
import fs from 'node:fs';
import path from 'node:path';

// Actions acceptées, avec le type d'appareil qu'elles visent (null : script sans cible)
const ACTIONS = {
  'light.turn_on': 'light', 'light.turn_off': 'light', 'cover.open_cover': 'cover', 'cover.close_cover': 'cover', 'cover.stop_cover': 'cover',
  'climate.set_temperature': 'climate', 'switch.turn_on': 'switch', 'switch.turn_off': 'switch', 'fan.set_percentage': 'fan', 'fan.turn_off': 'fan',
  'media_player.turn_on': 'media_player', 'media_player.turn_off': 'media_player', 'media_player.volume_set': 'media_player', 'media_player.media_stop': 'media_player',
  'media_player.select_source': 'media_player', 'music_assistant.play_media': 'media_player',
  'script.lancer_la_radio': null, 'script.eteindre_barre_de_son': null, 'script.pellets_reservoir_rempli': null,
};
// Les prises ne se commandent que si la maquette les liste dans <script id="commandes"> ; les autres restent en lecture seule
const CHAMPS = {brightness_pct: 'n', color_temp_kelvin: 'n', temperature: 'n', percentage: 'n', volume_level: 'n', source: 't', media_id: 't', media_type: 't', url: 'u'};
const GARDE = ['brightness', 'color_temp_kelvin', 'current_temperature', 'temperature', 'volume_level', 'percentage', 'media_title'];
const ENTITE = /\b(?:light|cover|climate|switch|fan|media_player|camera|sensor|binary_sensor|weather)\.[a-z0-9_]{1,200}\b/g;

export function maquette({data, Refus, demandeHA, cleHA, adresseHA, log}) {
  const F = path.join(data, 'maison3d.html'), R = path.join(data, 'maison3d.json');
  let reglages = {comptes: []}, connues = null; try { reglages = JSON.parse(fs.readFileSync(R, 'utf8')); } catch { /* pas encore réglé */ }
  const entites = () => connues ??= new Set(fs.existsSync(F) ? fs.readFileSync(F, 'utf8').match(ENTITE) || [] : []);
  let prises = null; const commandables = () => prises ??= (() => { try { return new Set(JSON.parse(/<script[^>]+id="commandes"[^>]*>([^<]*)<\/script>/.exec(fs.readFileSync(F, 'utf8'))[1])); } catch { return new Set(); } })();
  const ecris = (f, b) => { fs.writeFileSync(f + '.tmp', b); fs.renameSync(f + '.tmp', f); };
  const chef = (c, principal) => c.id === principal, permis = (c, principal) => chef(c, principal) || reglages.comptes.includes(c.id);
  const connue = id => { if (typeof id !== 'string' || !entites().has(id)) throw new Refus(400, 'invalid_argument', 'appareil inconnu de la maquette'); return id; };
  let copie = null; // une seule lecture de Home Assistant pour tous les écrans ouverts
  const tousEtats = async () => { if (!copie || Date.now() - copie.t > 1500) { const p = demandeHA('GET', '/states'); copie = {t: Date.now(), p}; p.catch(() => { copie = null; }); } return copie.p; };

  return {
    etat: (c, principal) => ({presente: fs.existsSync(F), permis: permis(c, principal), chef: chef(c, principal), comptes: chef(c, principal) ? reglages.comptes : undefined}),
    importe(c, principal, b) {
      if (!chef(c, principal)) throw new Refus(403, 'forbidden', 'seul le compte principal peut changer la maquette');
      const t = b.toString('utf8'); if (!/^\s*<!doctype html/i.test(t) || !t.includes('MAISON_HA')) throw new Refus(400, 'invalid_argument', "ce fichier n'est pas une maquette de maison");
      ecris(F, b); connues = prises = null; log('Maquette 3D importée,', Math.round(b.length / 1024), 'ko'); return {};
    },
    retire(c, principal) { if (!chef(c, principal)) throw new Refus(403, 'forbidden', 'seul le compte principal peut changer la maquette'); fs.rmSync(F, {force: true}); connues = prises = null; return {}; },
    comptes(c, principal, l) {
      if (!chef(c, principal)) throw new Refus(403, 'forbidden', 'seul le compte principal peut choisir les comptes');
      reglages = {comptes: (Array.isArray(l) ? l : []).filter(x => typeof x === 'string').slice(0, 50)}; ecris(R, JSON.stringify(reglages)); return reglages;
    },
    page(c, principal, s) {
      if (!permis(c, principal)) throw new Refus(403, 'forbidden', "ce compte n'a pas accès à la maquette");
      if (!fs.existsSync(F)) throw new Refus(404, 'not_found', 'aucune maquette');
      const t = fs.readFileSync(F, 'utf8').replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@[\d.]+\/build\/three\.module(?:\.min)?\.js/g, '../../trois/three.module.min.js')
        .replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@[\d.]+\/examples\/jsm\/(?:\w+\/)?(\w+\.js)/g, '../../trois/$1').replace(/<link[^>]+fonts\.googleapis\.com[^>]*>/g, '')
        .replace('<head>', '<head><script src="../../maison3d-pont.js"></script>'), b = Buffer.from(t);
      s.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Content-Length': b.length, 'Cache-Control': 'no-store', 'X-Frame-Options': 'SAMEORIGIN', 'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'self'"}); s.end(b);
    },
    async etats(c, principal, ids) {
      if (!permis(c, principal)) throw new Refus(403, 'forbidden', "ce compte n'a pas accès à la maison");
      if (!Array.isArray(ids) || ids.length > 150) throw new Refus(400, 'invalid_argument', 'liste invalide'); ids.forEach(connue);
      const M = new Map((await tousEtats()).map(e => [e.entity_id, e])), o = {};
      for (const id of ids) { const e = M.get(id), a = {s: e ? String(e.state) : 'unavailable'}; for (const k of GARDE) if (e?.attributes?.[k] != null) a[k] = e.attributes[k]; o[id] = a; }
      return o;
    },
    async agis(c, principal, {action, ids, data} = {}) {
      if (!permis(c, principal)) throw new Refus(403, 'forbidden', "ce compte ne peut pas commander la maison");
      if (!Object.hasOwn(ACTIONS, action)) throw new Refus(400, 'invalid_argument', 'action non prévue');
      const dom = ACTIONS[action], corps = {}; ids = Array.isArray(ids) ? ids : [];
      if (dom ? !ids.length || ids.length > 20 : ids.length) throw new Refus(400, 'invalid_argument', 'appareil manquant');
      for (const id of ids) { connue(id); if (!id.startsWith(dom + '.')) throw new Refus(400, 'invalid_argument', 'cette action ne va pas avec cet appareil'); if (dom === 'switch' && !commandables().has(id)) throw new Refus(403, 'forbidden', 'cette prise est protégée'); }
      for (const [k, v] of Object.entries(data || {})) { const t = CHAMPS[k]; if (!t || (t === 'n' ? !Number.isFinite(v) : typeof v !== 'string' || v.length > 300) || t === 'u' && !/^https:\/\//.test(v)) throw new Refus(400, 'invalid_argument', 'réglage refusé : ' + k.slice(0, 40)); corps[k] = v; }
      if (ids.length) corps.entity_id = ids;
      await demandeHA('POST', '/services/' + action.replace('.', '/'), corps); copie = null; log('Maison :', c.nom || c.id, action, ids.join(', ')); return {};
    },
    async camera(c, principal, id, s) {
      if (!permis(c, principal)) throw new Refus(403, 'forbidden', "ce compte n'a pas accès aux caméras");
      connue(id); if (!id.startsWith('camera.')) throw new Refus(400, 'invalid_argument', "ce n'est pas une caméra");
      let r; try { r = await fetch(`${adresseHA}/camera_proxy/${id}`, {headers: {Authorization: 'Bearer ' + cleHA}, signal: AbortSignal.timeout(20000)}); } catch { throw new Refus(502, 'unavailable', "la caméra n'a pas répondu"); }
      if (!r.ok || !/^image\//.test(r.headers.get('content-type') || '')) throw new Refus(502, 'unavailable', "la caméra n'a pas donné d'image");
      const b = Buffer.from(await r.arrayBuffer()); s.writeHead(200, {'Content-Type': r.headers.get('content-type'), 'Content-Length': b.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}); s.end(b);
    },
  };
}
