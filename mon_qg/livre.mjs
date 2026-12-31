// Fiches de livres : catalogue de la BnF, complété par Open Library. Lecture seule, sans compte ni clé.
import {Refus, va, nature} from './article.mjs';
const BNF = process.env.QG_BNF || 'https://catalogue.bnf.fr', OUVERTE = process.env.QG_OL || 'https://openlibrary.org';
const COUV = process.env.QG_COUV || 'https://openapi.bnf.fr/couverture/image/image/recupererImage', OLC = process.env.QG_OLC || 'https://covers.openlibrary.org';
const lit = async (u, t) => { const r = await fetch(u, {signal: AbortSignal.timeout(30000), headers: {'User-Agent': 'MonQG/1 (application personnelle Home Assistant)', Accept: t === 'json' ? 'application/json' : 'application/xml'}}); if (!r.ok) throw Error('réponse ' + r.status); const x = await r.text(); if (x.length > 3e6) throw Error('réponse trop longue'); return t === 'json' ? JSON.parse(x) : x; };
const net = (t, n = 200) => String(t ?? '').replace(/<[^>]*>/g, ' ').replace(/&#(\d+);/g, (m, c) => String.fromCodePoint(Math.min(+c, 0x10ffff))).replace(/&#x([0-9a-f]+);/gi, (m, c) => String.fromCodePoint(Math.min(parseInt(c, 16), 0x10ffff))).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/[\u0088\u0089\u0098\u009c]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
export const isbnOk = s => { const d = String(s || '').replace(/[^\dXx]/g, '').toUpperCase(); if (/^97[89]\d{10}$/.test(d)) return [...d].reduce((a, c, i) => a + c * (i % 2 ? 3 : 1), 0) % 10 === 0 ? d : null; if (/^\d{9}[\dX]$/.test(d) && [...d].reduce((a, c, i) => a + (c === 'X' ? 10 : +c) * (10 - i), 0) % 11 === 0) { const b = '978' + d.slice(0, 9); return b + (10 - [...b].reduce((a, c, i) => a + c * (i % 2 ? 3 : 1), 0) % 10) % 10; } return null; };
// Hauteur en cm, premier nombre de « 18 cm » ou « 21 x 15 cm »
export const hauteur = t => { const v = +(/(\d{1,2}(?:[.,]\d)?)\s*(?:[x×-]\s*\d{1,2}(?:[.,]\d)?\s*)?cm\b/i.exec(String(t || ''))?.[1] || '0').replace(',', '.'); return v >= 9 && v <= 50 ? v : null; };
const an = t => +(/\b(1[5-9]\d\d|20\d\d)\b/.exec(String(t || ''))?.[1] || 0) || null;
const nomDe = t => { const s = net(t).replace(/\([^)]*\)/g, ' ').replace(/\.\s*(Auteur|Traduct|Illustr|Préfac|Scénar|Dessin|Éditeur|Adaptat|Coloriste|Postfac|Directeur|Compilat)[^,]*$/i, '').replace(/\s+/g, ' ').trim(), [a, b] = s.split(/,\s*/); return (b ? b + ' ' + a : a).trim(); };
export function litBnf(x) {
  return [...x.matchAll(/<oai_dc:dc[\s\S]*?<\/oai_dc:dc>/g)].map(([n]) => {
    const tous = k => [...n.matchAll(new RegExp(`<dc:${k}[^>]*>([\\s\\S]*?)</dc:${k}>`, 'g'))].map(m => net(m[1], 400)), types = tous('type').join(' ');
    if (/sonore|vidéo|partition|musique|image fixe|\bcarte/i.test(types) && !/texte|text\b/i.test(types)) return null;
    const auteurs = tous('creator'), titre = (tous('title')[0] || '').split(' / ')[0].replace(/\s*\[[^\]]*\]/g, '').replace(/\s+:\s+/g, ' : ').trim(), format = tous('format').join(' ');
    return {titre, auteur: [...new Set(auteurs.map(nomDe))].slice(0, 3).join(', '), editeur: (tous('publisher')[0] || '').replace(/\s*\([^)]*\)\s*$/, ''), annee: an(tous('date')[0]), pages: +(/(\d{2,4})\s*(?:-\s*\[?\w+\]?\s*)?p(?:\.|ages?\b)/i.exec(format)?.[1] || 0) || null, cm: hauteur(format), isbn: tous('identifier').map(i => isbnOk(/ISBN\s*([\dXx -]{10,17})/.exec(i)?.[1])).find(Boolean) || null, ark: /ark:\/12148\/cb\d{8}[0-9a-z]/.exec(tous('identifier').join(' '))?.[0] || null, source: 'BnF'};
  }).filter(l => l && l.titre);
}
export const litRecherche = o => (Array.isArray(o?.docs) ? o.docs : []).map(d => ({titre: net(d.title), auteur: (d.author_name || []).slice(0, 2).map(a => net(a, 80)).join(', '), editeur: net(d.publisher?.[0], 80), annee: an(d.first_publish_year), pages: +d.number_of_pages_median || null, isbn: isbnOk((d.isbn || []).find(i => /^97[89]2/.test(i))), source: 'Open Library'})).filter(l => l.titre && l.isbn);
const litOuverte = (o, i) => { const v = o?.['ISBN:' + i]; return v ? [{titre: net(v.title) + (v.subtitle ? ' : ' + net(v.subtitle) : ''), auteur: (v.authors || []).slice(0, 3).map(a => net(a.name, 80)).join(', '), editeur: net(v.publishers?.[0]?.name, 80), annee: an(v.publish_date), pages: +v.number_of_pages || null, isbn: i, source: 'Open Library'}] : []; };
const plat = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const mots = t => plat(t).split(' ').filter(m => m.length > 2).slice(0, 7).join(' ');
export async function chercheLivre({isbn, titre, auteur}) {
  const i = isbn ? isbnOk(isbn) : null; if (isbn && !i) throw new Refus(400, 'invalid_argument', "ce code-barres n'est pas celui d'un livre");
  if (!i && mots(titre).length < 2) throw new Refus(400, 'invalid_argument', 'indique un titre');
  const sru = q => `${BNF}/api/SRU?version=1.2&operation=searchRetrieve&recordSchema=dublincore&maximumRecords=12&query=${encodeURIComponent(q)}`;
  const nom = mots(auteur).split(' ').pop(), l = [], pannes = [];
  const essaie = async f => { try { l.push(...await f()); } catch (e) { pannes.push(e.message); } };
  // Les deux catalogues en même temps : la BnF est complète mais parfois lente
  const bnf = essaie(async () => litBnf(await lit(sru(i ? `bib.isbn adj "${i}"` : `bib.title all "${mots(titre)}"${nom ? ` and bib.author all "${nom}"` : ''} and bib.doctype any "a"`))));
  const autre = essaie(async () => i ? litOuverte(await lit(`${OUVERTE}/api/books?bibkeys=ISBN:${i}&format=json&jscmd=data`, 'json'), i) : litRecherche(await lit(`${OUVERTE}/search.json?limit=6&fields=title,author_name,publisher,first_publish_year,isbn,number_of_pages_median&title=${encodeURIComponent(mots(titre))}${nom ? '&author=' + encodeURIComponent(nom) : ''}`, 'json')));
  await Promise.all([bnf, autre]); l.sort((a, b) => (a.source === 'BnF' ? 0 : 1) - (b.source === 'BnF' ? 0 : 1));
  if (!l.length && pannes.length > 1) throw new Refus(502, 'unavailable', 'les catalogues de livres ne répondent pas');
  if (i) { // une seule fiche, complétée par les autres sources
    if (!l.length) return []; const r = {...l[0], isbn: i}; for (const x of l) for (const k in x) r[k] ||= x[k]; return [r];
  }
  const vus = new Set(); return l.filter(x => { const k = x.isbn || plat(x.titre + x.editeur + x.annee); return !vus.has(k) && vus.add(k); }).sort((a, b) => (b.annee || 0) - (a.annee || 0)).slice(0, 10);
}

// Images d'un livre : face et dos. La BnF d'abord (service Couvertures, réutilisation sous Licence ouverte), puis Open Library.
// Une réponse en erreur veut seulement dire que la notice n'a pas d'image.
let panne = 0, dernier = 0;
// Open Library accepte 100 demandes par ISBN toutes les 5 minutes : une toutes les 3 secondes au plus
const tour = async () => { const t = Math.max(Date.now(), dernier + 3100); dernier = t; await new Promise(r => setTimeout(r, t - Date.now())); };
const image = async u => { try { const r = await va(u, 8e6, 'image/jpeg,image/png,image/webp'), t = nature(r.corps); return t && r.corps.length > 2500 ? `data:${t};base64,${r.corps.toString('base64')}` : null; } catch (e) { if (/pas répondu|n'existe pas/.test(e?.message)) panne++; return null; } };
export async function couvertures({isbn, titre, auteur}) {
  const avant = panne, i = isbn ? isbnOk(isbn) : null, rien = () => { if (panne > avant) throw new Refus(502, 'catalogue', "les catalogues d'images ne répondent pas"); return {}; }, taille = '&taille=originale&largeur=1000&hauteur=1400';
  const cherche = async (cle, code) => {
    const [face, dos] = cle ? await Promise.all([1, 4].map(n => image(`${COUV}?${cle}&couverture=${n}${taille}`))) : [];
    if (face) return {face, dos, source: 'Bibliothèque nationale de France'};
    if (code) await tour();
    const o = code ? await image(`${OLC}/b/isbn/${code}-L.jpg?default=false`) : null; return o ? {face: o, dos, source: 'Open Library'} : null;
  };
  if (i) { const r = await cherche('EAN=' + i, i); if (r) return {...r, sure: true}; }
  // Pas de code-barres, ou édition sans image : les autres éditions du même titre
  if (!mots(titre).length) return rien();
  let l = []; try { l = await chercheLivre({titre, auteur}); } catch { return rien(); }
  const t = plat(titre), proche = l.filter(x => { const y = plat(x.titre); return (x.isbn !== i || !i) && (y.startsWith(t) || t.startsWith(y) && y.length > 3); }).slice(0, 4);
  for (const x of proche) { const r = await cherche(x.ark ? 'idArk=' + x.ark : x.isbn ? 'EAN=' + x.isbn : null, x.isbn); if (r) return {...r, sure: false, edition: [x.editeur, x.annee].filter(Boolean).join(', ')}; }
  return rien();
}
