// Lit la fiche d'un article à partir de son lien : nom, marque, couleur, prix et photos.
// Une seule visite par lien, à la demande. Si la boutique refuse, on n'insiste pas.
import dns from 'node:dns/promises';
import net from 'node:net';

export class Refus extends Error { constructor(statut, code, message) { super(message); this.statut = statut; this.code_qg = code; } }

// Jamais d'adresse du réseau de la maison
const bloc = new net.BlockList();
for (const [a, n] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]]) bloc.addSubnet(a, n, 'ipv4');
for (const [a, n] of [['::', 127], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8], ['64:ff9b::', 96], ['2002::', 16]]) bloc.addSubnet(a, n, 'ipv6');
export function prive(ip) { const m = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip); if (m) ip = m[1]; const v = net.isIP(ip); return !v || bloc.check(ip, v === 4 ? 'ipv4' : 'ipv6') || (v === 6 && /^::ffff:/i.test(ip)); }
const essai = process.env.QG_ESSAI_HOTE || ''; // hôte local autorisé pendant les tests
async function sur(u) {
  if (!/^https?:$/.test(u.protocol) || u.username || u.password) throw new Refus(400, 'lien', "ce lien n'est pas valide");
  if (essai && u.host === essai) return;
  if (u.port && !['80', '443'].includes(u.port)) throw new Refus(400, 'lien', "ce lien n'est pas valide");
  const h = u.hostname.replace(/^\[|\]$/g, '');
  let l; try { l = net.isIP(h) ? [{address: h}] : await dns.lookup(h, {all: true}); } catch { throw new Refus(502, 'boutique', "cette adresse n'existe pas"); }
  if (!l.length || l.some(x => prive(x.address))) throw new Refus(400, 'lien', "ce lien n'est pas valide");
}
export async function va(adresse, max, accept, referer) {
  let u = new URL(adresse);
  for (let i = 0; i < 6; i++) {
    await sur(u);
    let r;
    try { r = await fetch(u, {redirect: 'manual', signal: AbortSignal.timeout(15000), headers: {'User-Agent': 'Mozilla/5.0 (compatible; MonQG/1.0; apercu de lien personnel)', Accept: accept, 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.5', ...(referer ? {Referer: referer} : {})}}); }
    catch { throw new Refus(502, 'boutique', "la boutique n'a pas répondu"); }
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { await r.body?.cancel(); u = new URL(r.headers.get('location'), u); continue; }
    if (!r.ok) { await r.body?.cancel(); throw new Refus(502, 'boutique', [401, 403, 429, 503].includes(r.status) ? 'la boutique bloque la lecture automatique' : "la page de l'article est introuvable"); }
    const l = []; let n = 0;
    try { for await (const d of r.body) { n += d.length; if (n > max) throw new Refus(502, 'boutique', 'la page est trop lourde'); l.push(d); } } catch (e) { if (e instanceof Refus) throw e; throw new Refus(502, 'boutique', "la boutique n'a pas répondu"); }
    return {url: u, type: (r.headers.get('content-type') || '').toLowerCase(), corps: Buffer.concat(l)};
  }
  throw new Refus(502, 'boutique', 'trop de redirections');
}
const ENT = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', eacute: 'é', egrave: 'è', agrave: 'à', ecirc: 'ê', ccedil: 'ç', ocirc: 'ô', euro: '€', rsquo: '’'};
const cp = n => { try { return String.fromCodePoint(n); } catch { return ''; } };
const clair = s => String(s ?? '').replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (m, h, d, n) => h ? cp(parseInt(h, 16)) : d ? cp(+d) : ENT[n.toLowerCase()] ?? m).replace(/\s+/g, ' ').trim();
const texte = v => Array.isArray(v) ? texte(v[0]) : v && typeof v === 'object' ? texte(v.name ?? v['@value']) : v == null ? '' : clair(v);
const prix = v => { let t = String(v ?? '').replace(/[^\d.,]/g, ''); if (/,\d{1,2}$/.test(t)) t = t.replace(/\./g, '').replace(',', '.'); else t = t.replace(/,/g, ''); const n = parseFloat(t); return n > 0 && n < 1e6 ? Math.round(n * 100) / 100 : null; };
const estProduit = o => [].concat(o?.['@type'] || []).some(t => /(^|\/)Product(Group)?$/.test(String(t)));
function produits(o, l = [], n = 0) {
  if (n > 8 || !o || typeof o !== 'object') return l;
  if (Array.isArray(o)) { o.forEach(x => produits(x, l, n + 1)); return l; }
  if (estProduit(o)) l.push(o);
  for (const k of ['@graph', 'mainEntity', 'hasVariant', 'itemListElement', 'item']) if (o[k]) produits(o[k], l, n + 1);
  return l;
}
const images = v => [].concat(v || []).flatMap(x => typeof x === 'string' ? [x] : x && typeof x === 'object' ? images(x.contentUrl || x.url) : []);
// Une même photo en plusieurs tailles ne compte qu'une fois
const cleVue = u => /\.(jpe?g|png|webp|avif|gif)$/i.test(u.pathname) ? (u.host + u.pathname).toLowerCase().replace(/[_-]\d{2,4}x(\d{2,4})?(?=[._-])/g, '').replace(/\/(?:[a-z]_[\w.:]+,?)+\//g, '/') : u.href;
const mots = t => new Set(clair(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(m => m.length > 2));
const refs = t => (String(t).match(/\d{5,}/g) || []);
// Galerie de la page : images dont la description reprend le nom de l'article, ou dont l'adresse porte la même référence
function galerie(html, nom, connues, base) {
  const n = [...mots(nom)], r = new Set([...connues.flatMap(refs), ...refs(new URL(base).pathname)]), l = [];
  for (const [b] of html.matchAll(/<(?:img|source)\b[^>]*>/gi)) {
    const a = {}; for (const m of b.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) a[m[1].toLowerCase()] = m[2] ?? m[3];
    const jeu = (a['data-srcset'] || a.srcset || '').split(/,\s+/).map(x => x.trim().split(/\s+/)).filter(x => x[0]).sort((x, y) => parseFloat(y[1] || 0) - parseFloat(x[1] || 0))[0]?.[0];
    const u = a['data-zoom-image'] || a['data-large_image'] || a['data-zoom'] || jeu || a['data-src'] || a.src; if (!u || /^data:|\.svg/i.test(u)) continue;
    const m = mots(a.alt || ''), commun = n.filter(x => m.has(x)).length;
    if ((n.length > 1 && commun >= 2 && commun >= n.length * .6) || refs(u).some(x => r.has(x))) l.push(u);
  }
  return l;
}
export function analyse(html, base) {
  const meta = {};
  for (const [b] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const a = {}; for (const m of b.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) a[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4];
    const k = (a.property || a.name || a.itemprop || '').toLowerCase(); if (k && a.content) (meta[k] ??= []).push(clair(a.content));
  }
  const l = [];
  for (const [, j] of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) { try { produits(JSON.parse(j.replace(/^\s*<!--|-->\s*$/g, '')), l); } catch { /* bloc illisible */ } }
  const p = l[0] || {}, un = k => meta[k]?.[0] || '', de = f => { for (const x of l) { const v = f(x); if (v) return v; } return null; };
  const offre = x => { const o = [].concat(x.offers || [])[0] || {}, s = [].concat(o.priceSpecification || [])[0] || {}, d = o.priceCurrency || s.priceCurrency; return d && d !== 'EUR' ? null : prix(o.price ?? o.lowPrice ?? s.price ?? [].concat(o.offers || [])[0]?.price); };
  const devise = un('product:price:currency') || un('og:price:currency');
  const vues = new Map(), nom = (de(x => texte(x.name)) || un('og:title') || clair((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html) || [])[1])).slice(0, 200);
  const ajoute = x => { try { const u = new URL(clair(x), base); if (/^https?:$/.test(u.protocol) && !vues.has(cleVue(u))) vues.set(cleVue(u), u.href); } catch { /* adresse illisible */ } };
  for (const x of [...images(p.image), ...(meta['og:image:secure_url'] || []), ...(meta['og:image'] || []), ...(meta['twitter:image'] || []), ...l.slice(1, 3).flatMap(y => images(y.image))]) ajoute(x);
  for (const x of galerie(html, nom, [...vues.values()], base)) ajoute(x);
  return {nom, marque: (de(x => texte(x.brand)) || un('product:brand') || un('og:brand')).slice(0, 60), couleur: (de(x => texte(x.color)) || un('product:color')).slice(0, 60), prix: de(offre) ?? (!devise || devise === 'EUR' ? prix(un('product:price:amount') || un('og:price:amount')) : null), vues: [...vues.values()]};
}
export const nature = b => b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b.subarray(1, 4).toString() === 'PNG' ? 'image/png' : b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP' ? 'image/webp' : b.subarray(4, 12).toString().startsWith('ftypavi') ? 'image/avif' : b.subarray(0, 4).toString() === 'GIF8' ? 'image/gif' : null;
export async function lireArticle(url) {
  let u; try { u = new URL(String(url)); } catch { throw new Refus(400, 'lien', "ce lien n'est pas valide"); }
  const r = await va(u, 6e6, 'text/html,application/xhtml+xml');
  if (!/html/.test(r.type)) throw new Refus(502, 'boutique', "ce lien n'est pas la page d'un article");
  const jeu = /charset=["']?([\w-]+)/i.exec(r.type)?.[1] || /<meta[^>]+charset=["']?([\w-]+)/i.exec(r.corps.subarray(0, 3000).toString('latin1'))?.[1] || 'utf-8';
  let html; try { html = new TextDecoder(jeu).decode(r.corps); } catch { html = r.corps.toString('utf8'); }
  const a = analyse(html, r.url), lues = [], reste = a.vues.slice(0, 14).map((v, i) => [v, i]); let poids = 0;
  // Trois photos à la fois, dix au plus
  await Promise.all([0, 1, 2].map(async () => { while (reste.length && lues.filter(Boolean).length < 10 && poids < 4e7) { const [v, i] = reste.shift(); try { const o = await va(v, 12e6, 'image/webp,image/jpeg,image/png,image/*;q=0.8', r.url.origin + '/'), t = nature(o.corps); if (t && o.corps.length > 3000) { poids += o.corps.length; lues[i] = `data:${t};base64,${o.corps.toString('base64')}`; } } catch { /* photo suivante */ } } }));
  delete a.vues;
  return {...a, photos: [...new Set(lues.filter(Boolean))].slice(0, 10)};
}
