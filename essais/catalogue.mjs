const g = async (n, u) => { const t = Date.now(); try { const r = await fetch(u, {signal: AbortSignal.timeout(25000)}); const x = await r.text(); console.log('##', n, r.status, Date.now() - t + 'ms', x.length, x.replace(/\s+/g, ' ').slice(0, 2600)); } catch (e) { console.log('##', n, 'ERR', e.message, Date.now() - t + 'ms'); } };
const s = (q, m = 3) => 'https://catalogue.bnf.fr/api/SRU?version=1.2&operation=searchRetrieve&recordSchema=dublincore&maximumRecords=' + m + '&query=' + encodeURIComponent(q);
await g('isbn', s('bib.isbn adj "9782266350747"'));
await g('titre', s('bib.title all "lever soleil sur moisson" and bib.author all "collins" and bib.doctype any "a"'));
await g('titre sans sur', s('bib.title all "lever soleil moisson" and bib.author all "collins"'));
await g('anywhere', s('bib.anywhere all "lever soleil moisson collins"'));
await g('google', 'https://www.googleapis.com/books/v1/volumes?country=FR&maxResults=2&q=intitle:germinal');
await g('ol', 'https://openlibrary.org/search.json?title=lever+soleil+moisson&author=collins&limit=3&fields=title,author_name,first_publish_year,isbn');
