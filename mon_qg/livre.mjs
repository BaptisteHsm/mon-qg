// Fiches de livres : catalogue de la BnF, puis Google Livres, puis Open Library. Lecture seule, sans compte ni clé.
import {Refus} from './article.mjs';
const BNF = process.env.QG_BNF || 'https://catalogue.bnf.fr', GOOGLE = process.env.QG_GOOGLE || 'https://www.googleapis.com', OUVERTE = process.env.QG_OL || 'https://openlibrary.org';
const lit = async (u, t) => { const r = await fetch(u, {signal: AbortSignal.timeout(12000), headers: {'User-Agent': 'MonQG/1 (application personnelle Home Assistant)', Accept: t === 'json' ? 'application/json' : 'application/xml'}}); if (!r.ok) throw Error('réponse ' + r.status); const x = await r.text(); if (x.length > 3e6) throw Error('réponse trop longue'); return t === 'json' ? JSON.parse(x) : x; };
const net = (t, n = 200) => String(t ?? '').replace(/<[^>]*>/g, ' ').replace(/&#(\d+);/g, (m, c) => String.fromCodePoint(Math.min(+c, 0x10ffff))).replace(/&#x([0-9a-f]+);/gi, (m, c) => String.fromCodePoint(Math.min(parseInt(c, 16), 0x10ffff))).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/[\u0088\u0089\u0098\u009c]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
export const isbnOk = s => { const d = String(s || '').replace(/[^\dXx]/g, '').toUpperCase(); if (/^97[89]\d{10}$/.test(d)) return [...d].reduce((a, c, i) => a + c * (i % 2 ? 3 : 1), 0) % 10 === 0 ? d : null; if (/^\d{9}[\dX]$/.test(d) && [...d].reduce((a, c, i) => a + (c === 'X' ? 10 : +c) * (10 - i), 0) % 11 === 0) { const b = '978' + d.slice(0, 9); return b + (10 - [...b].reduce((a, c, i) => a + c * (i % 2 ? 3 : 1), 0) % 10) % 10; } return null; };
const an = t => +(/\b(1[5-9]\d\d|20\d\d)\b/.exec(String(t || ''))?.[1] || 0) || null;
const nomDe = t => { const s = net(t).replace(/\([^)]*\)/g, ' ').replace(/\.\s*(Auteur|Traduct|Illustr|Préfac|Scénar|Dessin|Éditeur|Adaptat|Coloriste|Postfac|Directeur|Compilat)[^,]*$/i, '').replace(/\s+/g, ' ').trim(), [a, b] = s.split(/,\s*/); return (b ? b + ' ' + a : a).trim(); };
export function litBnf(x) {
  return [...x.matchAll(/<oai_dc:dc[\s\S]*?<\/oai_dc:dc>/g)].map(([n]) => {
    const tous = k => [...n.matchAll(new RegExp(`<dc:${k}[^>]*>([\\s\\S]*?)</dc:${k}>`, 'g'))].map(m => net(m[1], 400)), types = tous('type').join(' ');
    if (/sonore|vidéo|partition|musique|image fixe|\bcarte/i.test(types) && !/texte|text\b/i.test(types)) return null;
    const auteurs = tous('creator'), titre = (tous('title')[0] || '').split(' / ')[0].replace(/\s*\[[^\]]*\]/g, '').replace(/\s+:\s+/g, ' : ').trim(), format = tous('format').join(' ');
    return {titre, auteur: [...new Set(auteurs.map(nomDe))].slice(0, 3).join(', '), editeur: (tous('publisher')[0] || '').replace(/\s*\([^)]*\)\s*$/, ''), annee: an(tous('date')[0]), pages: +(/(\d{2,4})\s*(?:-\s*\[?\w+\]?\s*)?p(?:\.|ages?\b)/i.exec(format)?.[1] || 0) || null, isbn: tous('identifier').map(i => isbnOk(/ISBN\s*([\dXx -]{10,17})/.exec(i)?.[1])).find(Boolean) || null, source: 'BnF'};
  }).filter(l => l && l.titre);
}
export const litGoogle = o => (Array.isArray(o?.items) ? o.items : []).map(({volumeInfo: v = {}}) => ({titre: net(v.title) + (v.subtitle ? ' : ' + net(v.subtitle) : ''), auteur: (v.authors || []).slice(0, 3).map(a => net(a, 80)).join(', '), editeur: net(v.publisher, 80), annee: an(v.publishedDate), pages: +v.pageCount || null, isbn: isbnOk((v.industryIdentifiers || []).find(i => i.type === 'ISBN_13')?.identifier || (v.industryIdentifiers || [])[0]?.identifier), source: 'Google Livres'})).filter(l => l.titre);
const litOuverte = (o, i) => { const v = o?.['ISBN:' + i]; return v ? [{titre: net(v.title) + (v.subtitle ? ' : ' + net(v.subtitle) : ''), auteur: (v.authors || []).slice(0, 3).map(a => net(a.name, 80)).join(', '), editeur: net(v.publishers?.[0]?.name, 80), annee: an(v.publish_date), pages: +v.number_of_pages || null, isbn: i, source: 'Open Library'}] : []; };
const plat = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const mots = t => plat(t).split(' ').filter(m => m.length > 2).slice(0, 7).join(' ');
export async function chercheLivre({isbn, titre, auteur}) {
  const i = isbn ? isbnOk(isbn) : null; if (isbn && !i) throw new Refus(400, 'invalid_argument', "ce code-barres n'est pas celui d'un livre");
  if (!i && mots(titre).length < 2) throw new Refus(400, 'invalid_argument', 'indique un titre');
  const sru = q => `${BNF}/api/SRU?version=1.2&operation=searchRetrieve&recordSchema=dublincore&maximumRecords=12&query=${encodeURIComponent(q)}`;
  const nom = mots(auteur).split(' ').pop(), l = [], pannes = [];
  const essaie = async f => { try { l.push(...await f()); } catch (e) { pannes.push(e.message); } };
  await essaie(async () => litBnf(await lit(sru(i ? `bib.isbn adj "${i}"` : `bib.title all "${mots(titre)}"${nom ? ` and bib.author all "${nom}"` : ''} and bib.doctype any "a"`))));
  if (i ? !l[0]?.pages : l.length < 3) await essaie(async () => litGoogle(await lit(`${GOOGLE}/books/v1/volumes?country=FR&maxResults=8&q=${encodeURIComponent(i ? 'isbn:' + i : `intitle:${mots(titre)}${nom ? ' inauthor:' + nom : ''}`)}`, 'json')));
  if (i && !l.length) await essaie(async () => litOuverte(await lit(`${OUVERTE}/api/books?bibkeys=ISBN:${i}&format=json&jscmd=data`, 'json'), i));
  if (!l.length && pannes.length > (i ? 2 : 1)) throw new Refus(502, 'unavailable', 'les catalogues de livres ne répondent pas');
  if (i) { // une seule fiche, complétée par les autres sources
    if (!l.length) return []; const r = {...l[0], isbn: i}; for (const x of l) for (const k in x) r[k] ||= x[k]; return [r];
  }
  const vus = new Set(); return l.filter(x => { const k = x.isbn || plat(x.titre + x.editeur + x.annee); return !vus.has(k) && vus.add(k); }).sort((a, b) => (b.annee || 0) - (a.annee || 0)).slice(0, 10);
}
