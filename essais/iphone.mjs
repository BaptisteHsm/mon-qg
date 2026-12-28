// Ouvre l'application dans Safari sur un simulateur d'iPhone, avec des données inventées, et vérifie le défilement
import {spawn, execSync} from 'node:child_process';
import fs from 'node:fs';
const T = '/tmp/qg'; fs.mkdirSync(T + '/comptes/essai', {recursive: true});
fs.writeFileSync(T + '/options.json', '{}'); fs.writeFileSync(T + '/principal.json', '{"id":"essai"}');
const d = {}; ['Alice', 'Bruno', 'Chloé', 'David', 'Emma', 'Farid'].forEach((nom, i) => d['data/users/moi/p' + i] = {nom, jour: 3 + i * 4, mois: i * 2 + 1, annee: 1990, lien: 'Ami(e)', passions: ['Lecture', 'Vélo'], idees: [], vus: []});
[['Pull', 'pull', '#334466'], ['Jean', 'bas', '#335577'], ['Baskets', 'chaussures', '#dddddd'], ['Veste', 'veste', '#556655'], ['Chemise', 'haut', '#eeeecc'], ['Bonnet', 'accessoire', '#883333']].forEach(([nom, cat, teinte], i) => d['pieces/' + cat] = {nom, cat, teinte, photo: '', couleur: 'x', chaleur: 2, notes: '', dispo: true, cree: i + 1});
fs.writeFileSync(T + '/comptes/essai/base.json', JSON.stringify(d));
spawn('node', ['serveur.mjs'], {cwd: 'mon_qg', env: {...process.env, QG_DATA: T, QG_LOCAL: '1', QG_PORT: '8099'}, stdio: 'inherit'});
spawn('safaridriver', ['-p', '4444'], {stdio: 'inherit'}); for (let i = 0; i < 60; i++) { try { await fetch('http://127.0.0.1:4444/status'); break; } catch { await new Promise(r => setTimeout(r, 1000)); } }
const W = async (m, u, b) => { const r = await fetch('http://127.0.0.1:4444' + u, {method: m, body: b ? JSON.stringify(b) : undefined}), j = await r.json(); if (!r.ok) throw Error(JSON.stringify(j.value)); return j.value; };
let s; for (let i = 0; !s; i++) try { s = await W('POST', '/session', {capabilities: {alwaysMatch: {browserName: 'safari', platformName: 'ios', 'safari:useSimulator': true, 'safari:deviceUDID': process.env.UDID}}}); } catch (e) { console.log('Error session', e.message); if (i > 3) process.exit(1); await new Promise(r => setTimeout(r, 8000)); }
const S = '/session/' + s.sessionId;
const js = (script, ...args) => W('POST', S + '/execute/sync', {script, args}), pause = n => new Promise(r => setTimeout(r, n)); let ko = 0;
const photo = n => { execSync(`xcrun simctl io ${process.env.UDID} screenshot --type=png /tmp/${n}.png && sips -Z 700 -s format jpeg -s formatOptions 45 /tmp/${n}.png --out /tmp/${n}.jpg`, {stdio: 'ignore'}); console.log(`IMG ${n} ${fs.readFileSync(`/tmp/${n}.jpg`).toString('base64')}`); };
const verifie = (t, v) => { console.log((v ? 'OK ' : 'KO ') + t); if (!v) ko++; };
await W('POST', S + '/url', {url: 'http://127.0.0.1:8099/'}); await pause(4000);
const etat = () => js(`const e=document.getElementById('ecran'),v=[...document.querySelectorAll('#ecran>main,#ecran>section,#ecran>div')].filter(x=>x.offsetHeight&&x.id!=='etat').at(-1).getBoundingClientRect(),n=document.getElementById('nav').getBoundingClientRect();return{haut:e.scrollTop,max:e.scrollHeight-e.clientHeight,bas:v.bottom,nav:n.top,ecran:innerHeight,page:document.documentElement.scrollHeight,y:scrollY,erreur:document.getElementById('msg').textContent}`);
photo('accueil');
await js(`window.temoin=1`);
for (const v of ['home', 'cadeaux', 'dressing', 'look']) {
  await js(`QG.dressing.vue(arguments[0]);document.querySelectorAll('details').forEach(d=>d.open=true)`, v); await pause(700);
  const c = await js(`const o=document.getElementById('sous').getBoundingClientRect(),t=[...document.querySelectorAll('#ecran h1,#ecran h2')].find(x=>x.offsetHeight).getBoundingClientRect();return[o.height?o.bottom:0,t.top]`); verifie(v + ' : rien ne chevauche le titre ' + c, c[1] >= c[0]); photo('haut-' + v);
  await js(`document.getElementById('ecran').scrollTop=1e6`); await pause(700);
  const e = await etat(); console.log(v, JSON.stringify(e)); verifie(v + ' : le bas du contenu passe au-dessus de la barre', e.bas <= e.nav + 2); verifie(v + ' : la page ne bouge pas', e.y === 0); photo('bas-' + v);
}
await js(`QG.dressing.vue('cadeaux');document.querySelector('.gift').click()`); await pause(700); photo('fiche');
await js(`document.querySelector('[data-a=home]').click();document.querySelector('[data-a=plus]').click()`); await pause(1200); photo('feuille');
const f = await js(`const r=document.getElementById('dplus').getBoundingClientRect();return[r.top,r.bottom,innerHeight,visualViewport.height]`); console.log('feuille', f); verifie('feuille visible', f[0] >= 0 && f[0] < f[2] - 100);
await js(`document.getElementById('dplus').close();QG.dressing.montre({titre:'Essai',ids:['pull','bas','chaussures'],ctx:'Tous les jours',pourquoi:'Un essai.'})`); await pause(900); photo('look');
await pause(1500); verifie('collage : toutes les pièces sont là', await js(`return document.querySelectorAll('.collage .piece canvas').length`) === 3); photo('collage');
verifie('collage : tient à l\'écran', await js(`const r=document.querySelector('.collage').getBoundingClientRect(),n=document.getElementById('nav').getBoundingClientRect();return r.height<=n.top+40`));
await js(`QG.dressing.vue('dressing')`); await pause(2500); photo('magazine');
const mg = await js(`const z=document.getElementById('mag').getBoundingClientRect(),n=document.getElementById('nav').getBoundingClientRect();return[document.querySelectorAll('.page').length,z.bottom,n.top,document.querySelectorAll('.page .mpiece canvas').length]`); console.log('magazine', mg); verifie('magazine : pages et images', mg[0] > 4 && mg[3] > 1); verifie('magazine : la page tient au-dessus de la barre', mg[1] <= mg[2] + 4);
await js(`document.querySelector('.onglets [data-c=pull]').click()`); await pause(1800); photo('rubrique'); verifie('magazine : onglet choisi', await js(`return document.querySelector('.onglets [aria-current]').dataset.c`) === 'pull');
verifie('changer d\'onglet ne recharge pas la page', await js(`return window.temoin`) === 1);
await W('DELETE', S); process.exit(ko ? 1 : 0);
