// Vendre : annonce rédigée par Claude, prix comparé sur le web, à recopier soi-même. Rien n'est publié automatiquement
{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},O=()=>QG.outil,G=()=>QG.garde,url=i=>'_blob/'+encodeURIComponent(i);
const JOUR=864e5,depuis=d=>Math.floor((Date.now()-d)/JOUR),lienOk=u=>/^https:\/\/\S+$/.test(u||''),fr=n=>n==null?'':String(n).replace('.',',');
const OU={vinted:'Vinted',leboncoin:'Leboncoin',deux:'Vinted et Leboncoin'},DEPOT={vinted:'https://www.vinted.fr/items/new',leboncoin:'https://www.leboncoin.fr/deposer-une-annonce'};
let P=null,occupe=false;const dit=t=>$('anm').textContent=t||'';
const ecrit=async v=>{const p=P;await G().pousse(p.id,v);Object.assign(p,v)};
// Dans la fiche : le bouton, et où en est la vente
function fiche(p){const e=p.enligne;$('pvb').textContent=e?'Voir la vente':p.annonce?"Voir l'annonce":"Préparer l'annonce";$('pvi').textContent=e?`En ligne sur ${OU[e.ou]||'internet'} depuis ${depuis(e.date)<1?"aujourd'hui":depuis(e.date)+' jour'+(depuis(e.date)>1?'s':'')}.`:''}
$('pvb').onclick=()=>{const p=O().edit,prix=G().prix($('pvs').value);$('dp').close();ouvre(p,{etat:'vendre',dispo:false,prixv:prix})};
async function ouvre(p,v){
  P=O().get(p.id)||p;if(v)O().run(()=>ecrit(v));const a=P.annonce||{};$('annom').textContent=P.nom;$('anta').value=a.taille||P.taille||'';$('anet').value=a.etat||'';$('ande').value=a.defauts||'';dit('');photos();annonce();ligne();$('dan').showModal();$('dan').scrollTop=0
}
function photos(){
  const l=P.pvente||[];$('anps').hidden=!l.length;
  $('anph').replaceChildren(...l.map((x,i)=>el('div',{},el('img',{src:url(x.id),alt:'Photo de vente '+(i+1)}),el('button',{type:'button',ariaLabel:'Retirer la photo '+(i+1),textContent:'×',onclick:async()=>{try{await ecrit({pvente:l.filter(y=>y.id!==x.id)});O().assets.delete(x.id).catch(()=>{});photos()}catch(e){dit(O().why(e))}}}))))
}
$('anpa').onclick=()=>$('anpf').click();
$('anpf').onchange=async e=>{const f=[...e.target.files].slice(0,12);e.target.value='';if(!f.length)return;const p=P;$('anpa').disabled=true;dit('Envoi…');try{const l=[...(p.pvente||[])];for(const x of f)l.push({id:(await O().envoie(await O().shrink(x))).id});if(P===p){await ecrit({pvente:l});photos()}else await G().pousse(p.id,{pvente:l});dit('')}catch(x){dit(O().why(x))}$('anpa').disabled=false};
$('anps').onclick=async()=>{
  try{const f=await Promise.all((P.pvente||[]).map(async(x,i)=>{const b=await O().getBlob(x.id);return new File([b],`photo-${i+1}.jpg`,{type:b.type||'image/jpeg'})}));if(!navigator.canShare?.({files:f}))throw 0;await navigator.share({files:f})}
  catch(e){if(e?.name!=='AbortError')dit("Garde le doigt appuyé sur chaque photo, puis « Ajouter aux photos ».")}
};
const saisie=()=>({taille:$('anta').value.trim(),etat:$('anet').value,defauts:$('ande').value.trim()});
async function redige(){
  const s=O().sample;if(!s)return dit("Claude n'est pas joignable depuis cette page pour l'instant.");const v=saisie();if(!v.etat){$('anet').focus();return dit("Choisis d'abord l'état.")}
  const p=P,L=t=>{if(P===p)dit(t)};occupe=true;$('ango').disabled=true;$('ango').textContent="J'écris…";L('Je cherche des articles comparables. Ça peut prendre une minute.');
  try{
    const images=[];for(const x of(p.pvente||[]).slice(0,4))images.push(await O().getBlob(x.id));if(!images.length&&p.photo)images.push(await O().getBlob(p.photo));
    const q=`Prépare une petite annonce de seconde main, pour Vinted et Leboncoin, en français. Le vendeur la relit et la publie lui-même.
Article : ${p.nom}. Type : ${p.cat}. Marque : ${p.marque||'non précisée'}.${p.modele?' Modèle : '+p.modele+'.':''} Couleur : ${p.couleur||'non précisée'}.${p.forme?' Coupe : '+p.forme+'.':''} Notes : ${p.notes||'aucune'}.${lienOk(p.lien)?' Page de l\'article neuf : '+p.lien+'.':''}
Taille : ${v.taille||'non précisée'}. État déclaré : ${v.etat}. Défauts déclarés : ${v.defauts||'aucun'}.
${images.length?(p.pvente?.length?'Les photos montrent l\'article réel.':'La photo jointe vient de la fiche, ce n\'est peut-être pas l\'exemplaire vendu.'):''}
Règles pour le texte : n'invente rien (ni matière, ni mesure, ni raison de vente, ni nombre de ports, ni authenticité). Cite chaque défaut déclaré tel quel, sans le minimiser. Titre : marque, type, couleur, taille si elle est connue, 60 caractères au plus. Description : 3 à 6 phrases courtes et naturelles, sans superlatif, sans émoji et sans mot-dièse.
Prix : cherche sur le web des annonces d'occasion comparables (même modèle, sinon même marque et même type) et le prix du neuf. Propose un prix réaliste pour cet état, avec une fourchette. Dans "comparables", mets seulement des pages vraiment trouvées pendant la recherche, avec le prix que tu y as lu. Si tu n'en trouves pas, laisse la liste vide.
Réponds uniquement en JSON : {"titre":"","description":"","prix":0,"bas":0,"haut":0,"pourquoi":"une phrase sur le prix","comparables":[{"nom":"","prix":0,"neuf":false,"url":""}],"manque":["information utile à ajouter, si besoin"]}`;
    const o=await s(q,{images,webSearch:true}),t=o.text||'';let r;try{r=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}catch{throw Error('réponse illisible, réessaie')}
    if(!r?.titre||!r.description)throw Error('réponse incomplète, réessaie');
    // Un comparable n'est gardé que si la page fait partie de celles vraiment trouvées
    const cle=u=>{try{const x=new URL(u);return x.protocol==='https:'?x.hostname.replace(/^www\./,'')+x.pathname.replace(/\/$/,''):''}catch{return''}},vues=new Set((o.sources||[]).map(x=>cle(x.url))),n=x=>+x>0&&+x<1e5?Math.round(+x*100)/100:null;
    const a={...v,titre:String(r.titre).slice(0,100),desc:String(r.description).slice(0,2500),prix:n(r.prix),bas:n(r.bas),haut:n(r.haut),pourquoi:String(r.pourquoi||'').slice(0,300),comp:(Array.isArray(r.comparables)?r.comparables:[]).filter(c=>cle(c?.url)&&vues.has(cle(c.url))).slice(0,6).map(c=>({nom:String(c.nom||'').slice(0,120),prix:n(c.prix),neuf:c.neuf===true,url:c.url})),manque:(Array.isArray(r.manque)?r.manque:[]).map(x=>String(x).slice(0,140)).slice(0,4),le:Date.now()};
    const w={annonce:a,...(p.prixv==null&&a.prix!=null?{prixv:a.prix}:{})};await G().pousse(p.id,w);Object.assign(p,w);L('');if(P===p){annonce();$('anr').scrollIntoView({block:'start',behavior:'smooth'})}
  }catch(e){L(O().why(e))}
  occupe=false;$('ango').disabled=false;bouton()
}
const bouton=()=>$('ango').textContent=P?.annonce?.titre?"Réécrire l'annonce":"Écrire l'annonce";$('ango').onclick=()=>{if(!occupe)redige()};
async function copie(t,b){
  let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const z=el('textarea',{value:t,readOnly:true});z.style.cssText='position:fixed;top:0;opacity:0';$('dan').append(z);z.select();z.setSelectionRange(0,t.length);try{ok=document.execCommand('copy')}catch{}z.remove()}
  const av=b.dataset.t||=b.textContent;b.textContent=ok?'Copié':'Copie impossible';setTimeout(()=>{b.textContent=av},1600)
}
function annonce(){
  const a=P.annonce,z=$('anr');if(!occupe)bouton();z.hidden=!a?.titre;if(z.hidden)return z.replaceChildren();
  const garde=async(k,v)=>{try{await ecrit(k==='prixv'?{prixv:v}:{annonce:{...P.annonce,[k]:v}})}catch(e){dit(O().why(e))}};
  const champ=(t,v,o={})=>{const i=el(o.long?'textarea':'input',{value:v??'',readOnly:!o.k,...(o.long?{rows:7}:{}),...(o.k==='prixv'?{inputMode:'decimal'}:{})});if(o.k)i.onchange=()=>garde(o.k,o.k==='prixv'?G().prix(i.value):i.value.trim());const b=el('button',{type:'button',textContent:'Copier',ariaLabel:'Copier : '+t});b.onclick=()=>copie(i.value,b);return el('div',{className:'copie'},el('label',{},t,i),b)};
  z.replaceChildren(el('h3',{textContent:'À recopier, dans l\'ordre du formulaire'}),champ('Titre',a.titre,{k:'titre'}),champ('Description',a.desc,{k:'desc',long:true}),
    ...[['Marque',P.marque],['Taille',a.taille],['État',a.etat],['Couleur',P.couleur]].filter(x=>x[1]).map(x=>champ(...x)),champ('Prix (€)',fr(P.prixv??a.prix),{k:'prixv'}),
    ...(a.prix?[el('p',{},`Prix conseillé : ${G().euros(a.prix)}`+(a.bas&&a.haut?`, entre ${G().euros(a.bas)} et ${G().euros(a.haut)}`:'')+'. '+(a.pourquoi||''))]:[]),
    ...(a.comp?.length?[el('ul',{className:'comp'},...a.comp.map(c=>el('li',{},el('a',{href:c.url,target:'_blank',rel:'noopener noreferrer',textContent:c.nom||new URL(c.url).hostname}),el('span',{textContent:[c.prix!=null&&G().euros(c.prix),c.neuf?'neuf':'occasion'].filter(Boolean).join(', ')}))))]:[el('p',{className:'soft',textContent:"Je n'ai trouvé aucune annonce comparable vérifiable : ce prix est une estimation, regarde les annonces proches avant de publier."})]),
    ...(a.manque?.length?[el('p',{className:'soft',textContent:'À compléter si tu peux : '+a.manque.join(' ; ')+'.'})]:[]),
    el('div',{className:'row'},...Object.entries(DEPOT).map(([k,u])=>el('a',{className:'btn'+(k==='vinted'?' pri':''),href:u,target:'_blank',rel:'noopener noreferrer',textContent:'Ouvrir '+OU[k]}))))
}
// Une fois publiée : où, quand, et le rappel au bout de 30 jours
function ligne(){
  const e=P.enligne,z=$('anl');
  if(e){const b=el('button',{type:'button',className:'lien',textContent:'Retirer de la vente en ligne'});b.onclick=()=>O().twice(b,async()=>{await ecrit({enligne:null});ligne()});
    return z.replaceChildren(el('h3',{textContent:'En ligne'}),el('p',{textContent:`Sur ${OU[e.ou]||'internet'} depuis le ${new Date(e.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}.`}),el('div',{className:'row'},...(lienOk(e.lien)?[el('a',{className:'btn',href:e.lien,target:'_blank',rel:'noopener noreferrer',textContent:"Voir l'annonce"})]:[]),el('button',{type:'button',textContent:'Baisser le prix',onclick:()=>baisse(P)}),el('button',{type:'button',textContent:"C'est vendu",onclick:()=>{const p=P;$('dan').close();O().ouvre(O().get(p.id)||p);$('pd').value='vendu';$('pd').onchange()}}),b))}
  const s=el('select',{},...Object.entries(OU).map(([value,textContent])=>el('option',{value,textContent}))),i=el('input',{type:'url',placeholder:'https://…',maxLength:500,autocomplete:'off'}),b=el('button',{type:'button',textContent:"C'est en ligne"});
  b.onclick=async()=>{const u=i.value.trim();if(u&&!lienOk(u))return dit('Ce lien n\'est pas complet. Il commence par https://');b.disabled=true;try{await ecrit({enligne:{ou:s.value,lien:u,date:Date.now(),rappel:Date.now()+30*JOUR}});dit('');ligne();QG.maj()}catch(e){dit(O().why(e));b.disabled=false}};
  z.replaceChildren(el('h3',{textContent:'Une fois publiée'}),el('div',{className:'two'},el('label',{},'Où',s),el('label',{},'Lien (facultatif)',i)),el('div',{className:'row'},b),el('p',{className:'soft',textContent:'Je te préviens au bout de 30 jours si rien ne se passe.'}))
}
let B=null;function baisse(p){B=p;$('bap').textContent=`${p.nom}${p.prixv!=null?', '+G().euros(p.prixv)+' en ce moment':''}. Pense à le changer aussi sur ${OU[p.enligne?.ou]||'le site'}.`;$('bai').value=p.prixv?fr(Math.max(1,Math.round(p.prixv*.9))):'';$('bam').textContent='';$('dba').showModal()}
$('fba').onsubmit=async e=>{e.preventDefault();const n=G().prix($('bai').value),p=B;if(n==null)return $('bam').textContent='Écris un prix, par exemple 18.';try{const v={prixv:n,enligne:{...p.enligne,rappel:Date.now()+30*JOUR}};await G().pousse(p.id,v);Object.assign(p,v);$('dba').close();if($('dan').open)ouvreSuite(p);QG.maj()}catch(x){$('bam').textContent=O().why(x)}};
const ouvreSuite=p=>{if(P?.id===p.id){Object.assign(P,p);annonce();ligne()}};
function rappels(){
  const z=$('rappels');if(!z||!O())return;const l=O().pieces.filter(p=>p.etat==='vendre'&&p.enligne&&Date.now()>=(p.enligne.rappel||p.enligne.date+30*JOUR));z.hidden=!l.length;
  z.replaceChildren(...l.map(p=>{const m=el('p',{role:'alert',className:'soft'}),fait=v=>async()=>{try{await G().pousse(p.id,v);QG.maj()}catch(e){m.textContent=O().why(e)}},ret=el('button',{type:'button',className:'lien',textContent:'Retirer'});ret.onclick=()=>O().twice(ret,fait({enligne:null}));
    return el('div',{className:'rappel'},O().pic(p),el('div',{},el('b',{textContent:p.nom}),el('span',{textContent:`En ligne depuis ${depuis(p.enligne.date)} jours${p.prixv!=null?', '+G().euros(p.prixv):''}`}),el('div',{className:'row'},el('button',{type:'button',textContent:'Baisser le prix',onclick:()=>baisse(p)}),el('button',{type:'button',className:'lien',textContent:'Plus tard',onclick:fait({enligne:{...p.enligne,rappel:Date.now()+14*JOUR}})}),ret),m))}))
}
for(const i of['anta','anet','ande'])$(i).addEventListener('change',()=>{const p=P,v={annonce:{...(p.annonce||{}),...saisie()}};G().pousse(p.id,v).then(()=>{Object.assign(p,v);if(P===p&&p.annonce.titre)annonce()}).catch(e=>dit(O().why(e)))});
QG.vente={fiche,ouvre,rappels};
}
