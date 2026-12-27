// Foyer : créer des proches depuis un calendrier de Home Assistant, et partager des fiches entre comptes
{
const $=i=>document.getElementById(i),E=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const plat=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const rate=e=>"Ça n'a pas marché : "+(e?.message||'erreur inconnue')+'.';
let gens=[];const majGens=()=>QG.personnes().then(l=>{gens=l;QG.cadeaux?.rendre()});majGens().catch(()=>{});
// « Anniversaire de Paul (34 ans) », « 🎂 Paul 1990 », « Paul's birthday », « Anniv. Paul »…
function lit(e){
  const[an,mois,jour]=e.jour.split('-').map(Number),tout=e.titre+' '+e.note;let annee=null,m;
  if(m=/\b(\d{1,3})\s*(?:ans?|years?|yo)\b/i.exec(tout))annee=an-m[1];else if(m=/\b(19\d\d|20\d\d)\b/.exec(e.titre)||/(?:(?<!\p{L})n[ée]e?(?!\p{L})|naissance|born|birth)[^\d]{0,20}(?:\d{1,2}[\/. -](?:\d{1,2}|\p{L}+)[\/. -])?(19\d\d|20\d\d)/iu.exec(e.note))annee=+m[1];
  if(!(annee>=1900&&annee<=new Date().getFullYear()))annee=null;
  const nom=e.titre.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,' ').replace(/\([^)]*\)/g,' ').replace(/\b\d{1,3}\s*(?:ans?|years?|yo)\b/giu,' ').replace(/\b(?:19|20)\d\d\b/g,' ').replace(/(?<!\p{L})(?:f[êe]te|a|aura)\s+(?:ses|son)?\s*(?:anniversaire)?\s*$/iu,' ')
    .replace(/(^|[^\p{L}])(?:joyeux\s+)?(?:anniversaires?|anniv|birthday|bday|f[êe]te|naissance)(?![\p{L}])\.?(?:\s*(?:de\s+la|de\s+l['’]|du|de|d['’]|of)(?=[\s\p{L}]))?/giu,'$1 ').replace(/['’]s(?=\s|$)/gi,' ').replace(/^\s*(?:de\s+|d['’])/i,'').replace(/\s+(?:a|has|turns|f[êe]te(?:\s+ses)?)\s*$/iu,'').replace(/\s+/g,' ').replace(/^[\s:,.\-–—|]+|[\s:,.\-–—|]+$/g,'').slice(0,60);
  return{nom,jour,mois,annee}
}
// Recherche dans le calendrier : rien ne s'affiche avant le prénom, et chaque personne s'importe d'une touche
let L=null,tour=0,toutVoir=false,faits=new Set();
const MOIS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const cherche=q=>{const m=plat(q).split(' ').filter(Boolean),rang=x=>{const n=plat(x.nom);return n.startsWith(m[0])?0:1};
  return L.filter(x=>{const n=plat(x.nom).split(' ');return m.every(w=>n.some(y=>y.startsWith(w)))||m.length&&plat(x.nom).includes(m.join(' '))&&m.join('').length>2}).sort((a,b)=>rang(a)-rang(b)||a.nom.localeCompare(b.nom,'fr'))};
function dejaLa(x){const P=[...QG.cadeaux.P],n=plat(x.nom),d=P.find(([,p])=>plat(p.nom)===n)||P.find(([,p])=>p.jour==x.jour&&p.mois==x.mois&&plat(p.nom).split(' ')[0]===n.split(' ')[0]);return d&&{id:d[0],date:!!(d[1].jour&&d[1].mois)}}
function dessine(){
  const q=$('calq').value.trim();$('pl1').textContent=q?`Créer la fiche « ${q} »`:'Créer une fiche';
  if(!L)return;const l=q?cherche(q):toutVoir?[...L].sort((a,b)=>a.nom.localeCompare(b.nom,'fr')):[],max=toutVoir&&!q?400:30;
  $('calt').hidden=!!q||toutVoir||!L.length;$('calt').textContent=`Tout afficher (${L.length})`;
  $('calm').textContent=!L.length?'Aucun événement dans les 12 prochains mois de ce calendrier.':q?l.length?l.length>max?`${l.length} résultats. Ajoute quelques lettres pour préciser.`:'':'Personne à ce nom dans le calendrier. Tu peux créer la fiche ci-dessous.':'';
  $('call').replaceChildren(...l.slice(0,max).map(x=>{
    const d=dejaLa(x),b=E('button',{type:'button'}),fait=faits.has(x);b.textContent=fait?'Ajouté':d?.date?'Déjà là':d?'Ajouter la date':'Importer';b.disabled=fait||!!d?.date;b.setAttribute('aria-label',b.textContent+' : '+x.nom);
    b.onclick=()=>{if(!QG.cadeaux.ajoute([{...x,id:d?.id}])){$('calm').textContent='Synchronisation en cours, réessaie dans un instant.';return}faits.add(x);dessine();$('calq').focus({preventScroll:true})};
    return E('div',{className:'trouve'},E('div',{},E('b',{textContent:x.nom}),E('small',{textContent:x.jour+' '+MOIS[x.mois-1]+(x.annee?' '+x.annee:'')})),b)}))
}
async function charge(){
  const id=$('cals').value,t=++tour;L=null;toutVoir=false;faits=new Set();$('call').replaceChildren();$('calt').hidden=true;$('calm').textContent='Lecture du calendrier…';
  try{const ev=await QG.evenements(id);if(t!==tour)return;const vus=new Set();L=[];for(const e of ev){const x=lit(e);if(!x.nom)continue;const c=plat(x.nom)+x.jour+'/'+x.mois;if(!vus.has(c)){vus.add(c);L.push(x)}}dessine()}
  catch(e){if(t===tour)$('calm').textContent=rate(e)}
}
async function calendrier(){
  $('calq').value='';L=null;$('call').replaceChildren();$('calt').hidden=true;$('calm').textContent='Lecture du calendrier…';dessine();$('dplus').showModal();$('dplus').scrollTop=0;$('calq').focus({preventScroll:true});
  try{const l=await QG.calendriers();$('calc').hidden=l.length<2;$('calz').hidden=!l.length;if(!l.length){$('calm').textContent='Aucun calendrier dans Home Assistant.';return}
    const v=$('cals').value;$('cals').replaceChildren(...l.map(c=>E('option',{value:c.id,textContent:c.nom})));$('cals').value=l.find(c=>c.id===v)?.id||l.find(c=>/anniv|birth/i.test(c.nom+c.id))?.id||l[0].id;await charge()
  }catch(e){$('calm').textContent=rate(e)}
}
$('cals').onchange=charge;$('calq').oninput=dessine;$('calt').onclick=()=>{toutVoir=true;dessine()};$('dplus').querySelector('form').onsubmit=e=>{e.preventDefault();$('calq').blur()};
// ---- Partage
const CHOIX=[['','Pas partagé'],['fiche','La fiche'],['tout','Fiche et cadeaux']];
function lignes(seul){
  const qui=$('pars').value,g=gens.find(x=>x.id===qui),P=[...QG.cadeaux.P].filter(([id,p])=>!p.partage?.de&&(!seul||id===seul)).sort((a,b)=>String(a[1].nom).localeCompare(b[1].nom,'fr'));
  $('parl').replaceChildren(...(P.length?P.map(([id,p])=>{
    const s=E('select',{ariaLabel:'Partage de '+p.nom},...CHOIX.map(([v,t])=>E('option',{value:v,textContent:t})));s.value=p.partage?.avec?.[qui]||'';let av=s.value;
    const meme=g&&plat(p.nom).split(' ')[0]===plat(g.nom).split(' ')[0];
    s.onchange=async()=>{s.disabled=true;$('parm').textContent='';try{await QG.partage(id,{[qui]:s.value||null});av=s.value;$('parm').textContent=!s.value?`${p.nom} n'est plus partagé avec ${g.nom}.`:meme?`Attention, ${g.nom} verra ${s.value==='tout'?'les cadeaux prévus pour':'la fiche de'} ${p.nom}. Est-ce la même personne ?`:`${p.nom} est partagé avec ${g.nom}.`}catch(e){s.value=av;$('parm').textContent=rate(e)}s.disabled=false};
    return E('div',{className:'fo'},E('span',{textContent:p.nom}),s)}):[E('p',{className:'soft',textContent:"Tu n'as pas encore de proche à partager."})]))
}
let un=null;
async function partage(id){
  un=id;$('part').textContent=id?'Partager '+(QG.cadeaux.P.get(id)?.nom||''):'Partager des proches';$('parm').textContent='';$('parl').replaceChildren();$('dpar').showModal();
  try{await majGens()}catch(e){$('parm').textContent=rate(e);return}
  $('parq').hidden=!gens.length;if(!gens.length){$('parm').textContent="Aucun autre compte n'a encore ouvert Mon QG. La personne doit l'ouvrir une première fois avec son compte.";return}
  const v=$('pars').value;$('pars').replaceChildren(...gens.map(g=>E('option',{value:g.id,textContent:g.nom})));if(gens.some(g=>g.id===v))$('pars').value=v;lignes(id)
}
$('pars').onchange=()=>{$('parm').textContent='';lignes(un)};$('dpar').querySelector('form').onsubmit=e=>e.preventDefault();
QG.foyer={calendrier,partage,noms:a=>Object.keys(a||{}).map(i=>gens.find(g=>g.id===i)?.nom).filter(Boolean).join(', '),lit};
}
