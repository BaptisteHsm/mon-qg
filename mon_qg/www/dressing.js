// Module dressing
{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const CATS={haut:'T-shirt ou chemise',pull:'Pull ou sweat',veste:'Veste ou manteau',bas:'Bas ou jupe',robe:'Robe ou combinaison',chaussures:'Chaussures',accessoire:'Accessoire',bijou:'Bijou ou montre'};
const OCC=['Tous les jours','Travail','Sortie','Classe','Sport'],TEMP=['Froid','Frais','Doux','Chaud'],LIEU=['Dehors','Les deux','Dedans'];
const STYLE0='';
let genre='';let db,assets,sample,pieces=[],looks=[],style=STYLE0,cur=null,edit=null,from=[],refused=[],busy=false,avis=[],doutes=[],note=0;
const cutout=p=>!p.photo||(p.coupe&&!p.fond),src=p=>p.photo?'_blob/'+encodeURIComponent(cutout(p)?p.coupe:p.photo):sketch(p),pic=(p,alt='')=>el('img',{src:src(p),alt,className:cutout(p)?'':'raw'}),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const jour=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const today=()=>jour(Date.now());
const nice=s=>new Date(s+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
const say=t=>$('msg').textContent=t||'';
const GH=['M60 8 40 14 6 36l14 26 16-8v96h88V54l16 8 14-26-34-22-20-6q-20 14-40 0z','M40 6h80l8 146H92L80 50 68 152H32z'];
const BAG='M20 60h120l10 90H10zM50 60q0-46 30-46t30 46h-12q0-32-18-32T62 60z',SHAPE={haut:GH[0],pull:'M60 8 40 14 22 26 2 130l20 6 18-66v82h80V70l18 66 20-6-20-104-18-12-20-6q-20 14-40 0z',bas:GH[1],robe:'M58 6 50 8 46 50 20 146h120L114 50 110 8l-8-2q-22 22-44 0z',accessoire:BAG,bijou:'M34 8q0 62 40 80a14 14 0 1 0 12 0q40-18 40-80h-7q0 57-39 74q-39-17-39-74z',chaussures:'M8 14q18 10 40-6l44 26q14 6 40 8 22 4 20 20H8z'};
// Dessin d'un vêtement sans photo, dans sa couleur
const sketch=p=>{const ok=/^#[0-9a-f]{6}$/i.test(p.teinte||''),c=ok?p.teinte:'none',k=p.cat=='veste'?'pull':SHAPE[p.cat]?p.cat:'haut';
  const [x,y,w,h]={haut:[3,5,154,148],pull:[0,5,160,150],bas:[29,3,102,152],robe:[17,3,126,146],chaussures:[5,4,151,61],accessoire:[7,11,146,142],bijou:[26,4,108,116]}[k];
  return'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w*3}" height="${h*3}"><path fill="${c}" stroke="#6b5648" stroke-width="2.5"${ok?'':' stroke-dasharray="7 6"'} stroke-linejoin="round" d="${SHAPE[k]}"/></svg>`)};
const chips=(id,list)=>{const z=el('div',{className:'bulles'});$(id).append(z);list.forEach((v,i)=>{const r=el('input',{type:'radio',name:id,value:v,id:id+i,checked:i==(id=='occ'?0:1)});z.append(el('label',{},r,v))})};
chips('occ',OCC);chips('gocc',OCC);chips('temp',TEMP);chips('lieu',LIEU);
const val=n=>document.querySelector(`input[name=${n}]:checked`).value;
for(const [k,v] of Object.entries(CATS))$('pc').append(el('option',{value:k,textContent:v}));
$('cat').append(el('option',{value:'',textContent:'Tous les styles'}),...OCC.map(v=>el('option',{value:v,textContent:v})));
// Styles d'un vêtement : les occasions pour lesquelles il peut être proposé ; sans tag, il va partout
const va=(p,o)=>!Array.isArray(p.occ)||p.occ.includes(o),occOk=l=>{const o=OCC.filter(x=>Array.isArray(l)&&l.includes(x));return o.length?o:null};
const TABS={haut:'T-shirts et chemises',pull:'Pulls et sweats',veste:'Vestes',bas:'Bas',robe:'Robes',chaussures:'Chaussures',accessoire:'Accessoires',bijou:'Bijoux'};let tab='';
const get=id=>pieces.find(p=>p.id===id);

// Photo d'une seule chaussure : on la double, la seconde un peu en retrait, comme sur les photos de paires
const paire=i=>{const d=i.cloneNode();d.alt='';i.className=d.className='';return el('div',{className:'chaussures paire'},d,i)};
// Un look, en petit : un collage de papier découpé (papier.js)
const outfit=x=>QG.papier.vignette(Array.isArray(x)?{ids:x}:x);
// Avis : un seul par tenue, gardé dans reglages/avis
const same=(a,b)=>a.length==b.length&&a.every(x=>b.includes(x)),avisOf=ids=>avis.find(a=>same(a.ids,ids));
const RAIS={1:['Les couleurs','La coupe','Les chaussures','L\'ensemble'],'-1':['Les couleurs','La coupe','Les chaussures','Trop habillé','Trop simple','Pas adapté au temps','Pas mon style']};
function setNote(n,old){
  note=n;$('fd').hidden=true;$('dou').setAttribute('aria-pressed',false);$('oui').setAttribute('aria-pressed',n==1);$('non').setAttribute('aria-pressed',n==-1);$('fa').hidden=!n;$('ok').textContent='';if(!n)return;
  $('rl').textContent=n==1?"Qu'est-ce qui te plaît ?":"Qu'est-ce qui ne va pas ?";$('as').textContent=n==1?'Envoyer':'Envoyer et voir un autre look';
  $('rais').replaceChildren($('rl'),...RAIS[n].map((v,i)=>el('label',{},el('input',{type:'checkbox',value:v,id:'r'+i,checked:!!old?.raisons.includes(v)}),v)));
  $('at').value=old?.texte||'';
}
// Doutes : question au styliste sur la tenue affichée, réponse franche et échange possible
function openDoute(){const on=$('fd').hidden;setNote(0);$('fd').hidden=!on;$('dou').setAttribute('aria-pressed',on);if(on)$('dt').focus()}
function drawChat(){
  const c=cur?.chat||[];
  $('chat').replaceChildren(...c.flatMap((m,i)=>{
    const l=[el('p',{className:'q',textContent:'Toi : '+m.q}),el('p',{textContent:({raison:'Tu as raison. ',bien:'Le look tient bien. ',nuance:'Ça se discute. '}[m.verdict]||'')+m.r})];
    if(i==c.length-1&&m.ids?.every(get)&&!same(m.ids,cur.ids)){
      const neuf=m.ids.filter(x=>!cur.ids.includes(x)).map(x=>get(x).nom),b=el('button',{type:'button',textContent:neuf.length?'Essayer avec : '+neuf.join(', '):'Essayer sans : '+cur.ids.filter(x=>!m.ids.includes(x)).map(x=>get(x)?.nom).join(', ')});
      b.onclick=()=>{refused.push(m.ids);cur={titre:cur.titre,ids:m.ids,pourquoi:m.r,astuce:'',ctx:cur.ctx,chat:c};drawLook();QG.haut(0)};l.push(el('div',{},b))}
    return l}));
  $('dl0').textContent=c.length?'Une autre question ?':"Qu'est-ce qui te fait douter ?";
}
const avecCoupe=p=>[p.forme&&'coupe '+p.forme.toLowerCase(),p.notes].filter(Boolean).join(', ');
async function askDoute(){
  const c=cur,q=$('dt').value.trim(),b=$('ds1');if(!c||!q)return;
  if(!sample)return $('ok').textContent="Claude n'est pas joignable depuis cette page pour l'instant.";
  b.disabled=true;b.textContent='Le styliste regarde…';$('ok').textContent='';
  const done=await run(async()=>{
    const oc=(c.ctx||'').split(', ')[0],ok=pieces.filter(p=>p.cat&&((p.dispo!==false&&!QG.garde.hors(p)&&(!OCC.includes(oc)||va(p,oc)))||c.ids.includes(p.id))),num=id=>ok.findIndex(p=>p.id==id)+1,ps=c.ids.map(get).filter(Boolean),opts={cache:false};
    if((await sample.limits?.())?.images){const im=await Promise.all(ps.filter(p=>p.photo).slice(0,5).map(p=>fetch('_blob/'+encodeURIComponent(p.photo)).then(r=>r.ok?r.blob():null).catch(()=>null)));if(im.every(Boolean)&&im.length)opts.images=im}
    const r=await sample.json(`Tu es son styliste. Il a un doute sur la tenue que tu lui as proposée. Donne un avis franc : ne le flatte pas et ne défends pas ton look par principe. S'il a raison, dis-le clairement. Sinon, explique concrètement pourquoi ça marche (couleurs, volumes, matières, occasion). Ses goûts comptent : ce qui marche en théorie peut ne pas lui plaire.
Garde-robe (numéro | catégorie | nom | couleur | notes) :
${ok.map((p,i)=>[i+1,p.cat,p.nom,p.couleur,avecCoupe(p)].join(' | ')).join('\n')}
Tenue : ${c.ids.map(num).filter(Boolean).join(' + ')} (« ${c.titre} »${c.ctx?', '+c.ctx:''}). Ton explication : ${c.pourquoi||'aucune'}${opts.images?' Les photos jointes montrent les pièces de la tenue : '+ps.filter(p=>p.photo).slice(0,5).map(p=>p.nom).join(', ')+'.':''}
Son style : ${style||'pas encore précisé'}
${avis.length?'Ses avis passés : '+avis.slice(0,10).map(a=>(a.note>0?'aime ':"n'aime pas ")+a.noms.join(' + ')+(a.texte?' ('+a.texte+')':'')).join(' ; ')+'.':''}
${(c.chat||[]).length?'Échange jusqu\'ici :\n'+c.chat.slice(-6).map(m=>'Lui : '+m.q+'\nToi : '+m.r).join('\n'):''}
Son doute : ${q}
Si un changement avec les pièces de sa garde-robe règle vraiment le problème, donne la tenue complète modifiée dans "pieces" (une seule pièce par catégorie, deux accessoires et trois bijoux au plus, pas de haut sous un pull) et dis ce que tu changes. Sinon mets "pieces":[]. S'il faudrait une pièce qu'il n'a pas, dis-le simplement. Tutoie-le, en français.
Réponds uniquement en JSON : {"verdict":"raison|bien|nuance","reponse":"2 à 4 phrases concrètes, sans répéter le verdict","pieces":[numéros]}`,opts);
    if(!r?.reponse)throw Error('réponse incomplète, réessaie');
    const l=[...new Set((r.pieces||[]).map(n=>ok[n-1]?.id).filter(Boolean))].map(get),ids=regle(l).map(p=>p.id),bon=ids.length==l.length&&(l.some(p=>p.cat=='robe')||l.some(p=>p.cat=='bas')&&l.some(p=>p.cat=='haut'||p.cat=='pull'))&&!(avisOf(ids)?.note<0);
    const m={q,r:String(r.reponse),verdict:['raison','bien','nuance'].includes(r.verdict)?r.verdict:'nuance',ids:bon?ids:null};
    c.chat=[...(c.chat||[]),m];
    if(db)await saveDoutes([{titre:c.titre,noms:ps.map(p=>p.nom),q,verdict:m.verdict,cree:Date.now()},...doutes]).catch(()=>{});
    return true});
  b.disabled=false;b.textContent='Demander au styliste';
  if(cur!==c)return;if(!done)return $('ok').textContent=$('msg').textContent;
  $('dt').value='';drawChat();
}
async function saveDoutes(l){l=l.slice(0,20);await db.doc('reglages/doutes').set({liste:l});doutes=l;drawAvis()}
// Une pièce par catégorie, deux accessoires et trois bijoux au plus, pas de haut sous un pull
function regle(all){
  const nb={};let l=all.filter(p=>(nb[p.cat]=(nb[p.cat]||0)+1)<=(p.cat=='bijou'?3:p.cat=='accessoire'?2:1));
  if(l.some(p=>p.cat=='robe')){const f=from.some(id=>['haut','bas'].includes(get(id)?.cat))&&!from.some(id=>get(id)?.cat=='robe');l=l.filter(p=>f?p.cat!='robe':p.cat!='haut'&&p.cat!='bas')}
  if(l.some(p=>p.cat=='pull')&&l.some(p=>p.cat=='haut'))l=l.filter(p=>p.cat!=(from.some(id=>get(id)?.cat=='haut')?'pull':'haut'));
  return l
}
function drawAvis(){
  $('avl').hidden=!avis.length&&!doutes.length;
  $('lav').replaceChildren(...avis.map(a=>{const b=el('button',{type:'button',textContent:'Retirer'});b.onclick=()=>twice(b,()=>saveAvis(avis.filter(x=>x!==a)));
    return el('li',{},el('span',{},(a.note>0?"J'aime":"J'aime pas")+' : '+a.titre,el('small',{className:'soft',style:'display:block',textContent:[...a.raisons,a.texte].filter(Boolean).join(', ')})),b)}),
    ...doutes.map(a=>{const b=el('button',{type:'button',textContent:'Retirer'});b.onclick=()=>twice(b,()=>saveDoutes(doutes.filter(x=>x!==a)));return el('li',{},el('span',{},'Doute : '+a.titre,el('small',{className:'soft',style:'display:block',textContent:a.q})),b)}));
}
async function saveAvis(l){l=l.slice(0,40);await db.doc('reglages/avis').set({liste:l});avis=l;drawAvis()}
async function sendAvis(){
  if(!cur||!note)return;const c=cur,n=note,b=$('as');b.disabled=true;
  const a={ids:c.ids,noms:c.ids.map(i=>get(i)?.nom).filter(Boolean),titre:c.titre,note:n,raisons:[...$('rais').querySelectorAll(':checked')].map(i=>i.value),texte:$('at').value.trim(),ctx:c.ctx||'',cree:Date.now()};
  const ok=await run(async()=>{if(!db)throw Error('stockage indisponible');await saveAvis([a,...avis.filter(x=>!same(x.ids,c.ids))]);return true});
  b.disabled=false;if(!ok)return $('ok').textContent=$('msg').textContent;
  setNote(0);if(n>0)$('ok').textContent="Merci, j'en tiendrai compte dans les prochains looks.";
  else{$('ok').textContent="C'est noté, je cherche mieux…";await propose();if(cur===c)$('ok').textContent=$('msg').textContent||"C'est noté."}
}
function drawLook(soft){
  const on=!!cur;$('lookact').hidden=$('avis').hidden=!on;$('ask').hidden=on;if(!soft){setNote(0);$('dt').value='';drawChat();const a=on&&avisOf(cur.ids);if(a)setNote(a.note,a)}$('stage').classList.toggle('on',on);$('styleb').hidden=$('teteb').hidden=on;
  if(!on){QG.papier.vide($('fit'));$('names').replaceChildren();$('title').textContent="On met quoi aujourd'hui ?";$('why').textContent=conf||(charge&&!pieces.length?'Commence par ajouter quelques vêtements dans « Vêtements ».':'');$('tip').textContent='';return}
  conf='';
  QG.papier.monte($('fit'),cur,soft);$('names').replaceChildren(...cur.ids.map(get).filter(Boolean).sort((a,b)=>Object.keys(CATS).indexOf(a.cat)-Object.keys(CATS).indexOf(b.cat)).map(p=>el('li',{},pic(p),p.nom)));
  $('title').textContent=cur.titre;$('why').textContent=cur.pourquoi||'';$('tip').textContent=cur.astuce||'';
  if(!soft)$('keep').disabled=$('worn').disabled=$('later').disabled=false;
  $('later').hidden=!!looks.find(k=>k.test&&same(k.ids,cur.ids));
}
// retour = position dans « Mes looks » quand le look a été ouvert de là ; null s'il vient du générateur
let retour=null,ici='',mot='';const effMot=()=>{if(mot&&$('prog').textContent==mot)$('prog').textContent='';mot=''};
function shut(t){
  if(retour!=null){if(t)retour=0;vue('looks');if(t){$('prog').textContent=mot=t;setTimeout(()=>{if(mot==t)effMot()},7000)}return}
  cur=null;conf=t||'';drawLook();QG.haut(0)}
// Trois pages : look, dressing, looks
let conf='',charge=false,filtre=false;
let dernier='look';
function vue(n){
  if(!['home','cadeaux','dons','livres','cave','jeux','look','dressing','looks'].includes(n))n='home';
  if((n=='dons'||n=='cadeaux')&&!QG.cadeaux?.page?.(n)&&QG.cadeaux)return;
  let y=0;if(n=='looks'&&retour!=null){y=retour;retour=null;cur=null;drawLook()}const change=ici!=n;ici=n;document.body.dataset.vue=n;effMot();const onglet=n=='look'&&retour!=null?'looks':n;
  for(const v of['home','cadeaux','livres','cave','jeux','look','dressing','looks'])$('v-'+v).hidden=v!=(n=='dons'?'cadeaux':n);
  const groupe=['look','dressing','looks'].includes(n);if(groupe)dernier=onglet;$('sous').hidden=!groupe;
  for(const b of document.querySelectorAll('#nav button,#sous button'))(b.id=='ngr'?groupe:b.dataset.v==onglet)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
  try{sessionStorage.setItem('qg-vue',n)}catch{}
  if(n=='dressing')QG.papier.magazine();if(change||n!='cadeaux'&&n!='dons')QG.haut(y);if(n=='home')QG.maj();QG.maison2?.vue(n)
}
// Recos du jour (reglages/idees) : pour chaque style, des articles à acheter qui vont avec ses vêtements. Souhaits : reglages/souhaits
let idees=[],idee=0,majIdees='',souhaits=[],voeu=null;
const euros=n=>Number(n).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}),lienOk=u=>/^https:\/\//.test(u||'');
const art=a=>({...a,photo:a.img,coupe:a.brut?null:a.img}),avec=i=>(i.avec||[]).map(get).filter(Boolean);
function drawVitrine(){
  const o=val('occ'),k=idees.findIndex(i=>i.style==o),i=idees[k],v=$('vitrine');v.hidden=!i;if(!i)return;if(!$('di').open)idee=k;const n=i.articles.length;
  v.replaceChildren(el('span',{className:'txt'},'Reco du jour',el('b',{textContent:i.titre}),`${n} article${n>1?'s':''}, ${euros(i.articles.reduce((t,a)=>t+a.prix,0))}`),
    el('span',{className:'art'},...i.articles.map(art).map(a=>{const m=pic(a);m.classList.add(a.cat);return a.seule?paire(m):m})))
}
function drawIdee(){
  const i=idees[idee];if(!i)return;const mes=avec(i);
  $('it').textContent=i.titre;$('ip').replaceChildren(outfit([...i.articles.map(art),...mes]));$('iw').textContent=i.pourquoi;$('ia').textContent=i.astuce||'';
  $('iar').replaceChildren(...i.articles.map(a=>{const l=el('a',{target:'_blank',rel:'noopener noreferrer'},pic(art(a)),el('span',{},a.nom,el('small',{textContent:a.detail||''}),el('b',{textContent:euros(a.prix)}),el('u',{textContent:"Voir l'article"})));if(lienOk(a.lien))l.href=a.lien;
    const c=el('button',{type:'button',className:'coeur'}),on=()=>souhaits.some(s=>s.lien==a.lien),d=()=>{c.textContent=on()?'♥':'♡';c.setAttribute('aria-pressed',on());c.setAttribute('aria-label',(on()?'Retirer des souhaits : ':'Ajouter aux souhaits : ')+a.nom)};d();
    c.onclick=async()=>{const av=on();c.disabled=true;try{await saveSouhaits(av?souhaits.filter(s=>s.lien!=a.lien):[{...a,style:i.style,cree:Date.now()},...souhaits]);$('is').textContent=av?'Retiré de tes souhaits.':'Ajouté à tes souhaits. Tu les retrouves dans Vêtements.'}catch(x){$('is').textContent=why(x)}c.disabled=false;d()};
    return el('div',{},l,c)}));$('is').textContent='';
  $('ih').hidden=!mes.length;$('iav').replaceChildren(...mes.map(p=>el('li',{},pic(p),p.nom)));
  $('im').textContent=(majIdees?'Prix vus le '+nice(majIdees)+'. ':'')+'Vérifie le prix et ta taille sur le site.';$('ib').hidden=idees.length<2;$('ib').textContent='Voir la reco '+idees[(idee+1)%idees.length].style.toLowerCase();$('di').scrollTop=0
}
const cleV=s=>s.cle||s.lien||s.nom,prixV=a=>a.prix?euros(a.prix):'';
async function saveSouhaits(l){if(!db)throw Error('stockage indisponible');l=l.slice(0,100);await db.doc('reglages/souhaits').set({liste:l});souhaits=l;drawGrid()}
function openVoeu(a){
  voeu=a;$('wt').textContent=a.nom;$('wi').src=src(art(a));$('wd').textContent=[a.detail,prixV(a)].filter(Boolean).join(', ');$('wm').textContent='';
  $('wl').textContent=lienOk(a.lien)?'Voir sur '+a.site:'Voir les prix';$('wl').href=lienOk(a.lien)?a.lien:QG.envies.prixDe(a.cherche||a.nom);$('wa').disabled=$('wr').disabled=false;$('dw').showModal()
}
async function finVoeu(achete){
  const a=voeu;$('wa').disabled=$('wr').disabled=true;
  try{
    if(achete)await db.doc('pieces/'+uid()).set({nom:a.nom,cat:CATS[a.cat]?a.cat:'haut',couleur:a.couleur||'',chaleur:a.chaleur||2,notes:a.detail||'',dispo:true,lien:a.lien||'',teinte:a.teinte||'',photo:a.img||'',...(a.brut?{}:{coupe:a.img||''}),marque:a.marque||'',seule:!!a.seule,cree:Date.now()});
    await saveSouhaits(souhaits.filter(s=>cleV(s)!=cleV(a)));$('dw').close()
  }catch(x){$('wm').textContent=why(x);$('wa').disabled=$('wr').disabled=false}
}
const glisse=()=>{};
function drawGrid(){
  drawVitrine();
  const G=QG.garde,vis=pieces.filter(p=>!G.vente(p)),SP={souhaits:['Souhaits',souhaits],vendre:['À vendre',pieces.filter(p=>p.etat=='vendre')],vendu:['Vendus',pieces.filter(p=>p.etat=='vendu').sort((a,b)=>String(b.vendu?.date).localeCompare(String(a.vendu?.date)))]};
  const q=$('q').value.toLowerCase(),c=$('cat').value,nb=k=>vis.filter(p=>p.cat==k).length;
  if(SP[tab]?!SP[tab][1].length:tab&&tab!='bijou'&&!nb(tab))tab='';
  const sp=Object.entries(SP).filter(([,v])=>v[1].length);G.barre();
  $('tabs').hidden=!pieces.length&&!souhaits.length;$('tabs').replaceChildren(...[['','Tout'],...Object.entries(TABS).filter(([k])=>nb(k)||k=='bijou'),...sp.map(([k,v])=>[k,v[0]])].map(([k,v])=>{const b=el('button',{type:'button',textContent:v+' '+(SP[k]?SP[k][1].length:k?nb(k):vis.length)});b.setAttribute('aria-pressed',tab==k);b.onclick=()=>{tab=k;drawGrid();$('tabs').querySelector('[aria-pressed=true]').focus()};return b}));
  const l=(SP[tab]&&tab!='souhaits'?SP[tab][1]:vis.filter(p=>!tab||p.cat==tab)).filter(p=>(!c||va(p,c))&&[p.nom,p.couleur,p.notes,p.forme,p.taille].filter(Boolean).join(' ').toLowerCase().includes(q));if(!SP[tab])l.sort((a,b)=>G.hors(a)-G.hors(b));
  $('n').textContent=vis.length||'';$('tools').hidden=!pieces.length||!filtre;$('filt').hidden=!pieces.length;$('empty').hidden=!!pieces.length;$('bilanv').textContent=tab=='vendu'?G.ventes():'';
  if(tab=='souhaits')$('grid').replaceChildren(...souhaits.map(a=>{const b=el('button',{type:'button'},pic(art(a)),a.nom,el('small',{textContent:prixV(a)}));b.onclick=()=>openVoeu(a);return b}));else if(!l.length&&pieces.length)$('grid').replaceChildren(el('p',{className:'soft',style:'grid-column:1/-1',textContent:tab=='bijou'&&!nb('bijou')?'Pas encore de bijou. Touche + pour ajouter une bague, une chaîne, un bracelet ou une montre.':'Aucun vêtement ici avec ces filtres.'}));else $('grid').replaceChildren(...l.map(p=>{const v=G.vente(p),b=el('button',{type:'button',ariaLabel:p.nom,className:!v&&G.hors(p)?'loin':''},pic(p),el('span',{className:p.photo&&!v?'nom':'',textContent:p.nom}),el('small',{textContent:v?G.etiquette(p):[!CATS[p.cat]&&'à compléter',G.marque(p),p.etat=='pret'?'prêté'+(p.pret?' à '+p.pret:''):p.dispo===false&&'au lavage',p.occ&&!OCC.some(o=>va(p,o))&&'aucun style',!p.photo&&!p.couleur?'couleur à préciser':p.verif&&'à vérifier'].filter(Boolean).join(', ')}));b.onclick=()=>openP(p);return b}));
  QG.papier.magazine();
  const t=pieces.filter(p=>!p.cat).length;$('retry').hidden=!t||busy||!sample;$('retry').textContent=`Reconnaître ${t} photo${t>1?'s':''}`;
}
function drawTri(){
  const o=val('gocc'),ord=Object.keys(CATS);
  $('gg').replaceChildren(...pieces.filter(p=>!QG.garde.vente(p)).sort((a,b)=>ord.indexOf(a.cat)-ord.indexOf(b.cat)).map(p=>{const b=el('button',{type:'button'},pic(p),p.nom);b.setAttribute('aria-pressed',va(p,o));
    b.onclick=async()=>{const on=!va(p,o),av=p.occ??null;p.occ=OCC.filter(x=>x==o?on:va(p,x));b.setAttribute('aria-pressed',on);$('gm').textContent='';
      try{await db.doc('pieces/'+p.id).update({occ:p.occ})}catch(e){p.occ=av;b.setAttribute('aria-pressed',!on);$('gm').textContent=why(e)}};return b}));
}
let vuLooks='';
function drawSaved(){
  const test=looks.filter(k=>k.test),garde=looks.filter(k=>!k.test).sort((a,b)=>!!b.fav-!!a.fav);$('nl').textContent=test.length||'';$('nl').title=test.length?test.length+' à tester':'';
  $('vide').hidden=!!looks.length;$('todo').hidden=!test.length;$('nt').textContent=test.length||'';$('hist').hidden=!garde.length;
  QG.maj();const s=JSON.stringify([test,garde,avis,pieces.map(p=>[p.id,p.coupe,p.photo,p.fond,p.mes?.r]),QG.garde.tete()]);if(s===vuLooks)return;vuLooks=s;$('tests').replaceChildren(...test.map(card));$('saved').replaceChildren(...garde.slice(0,60).map(card));
}
// « Je l'ai testé » : demande l'avis, puis range le look dans « Mes looks »
let T=null;
function openTest(k){T={k,n:0};$('jp').replaceChildren(outfit(k));$('jn').textContent=k.titre;$('ja').value='';$('jm').textContent='';noteTest(0);$('dj').showModal()}
function noteTest(n){
  T.n=n;$('jo').setAttribute('aria-pressed',n==1);$('jx').setAttribute('aria-pressed',n==-1);$('jd').hidden=!n;$('js').disabled=!n;if(!n)return;
  $('jl').textContent=n==1?"Qu'est-ce qui t'a plu ?":"Qu'est-ce qui n'allait pas ?";$('jr').replaceChildren($('jl'),...RAIS[n].map((v,i)=>el('label',{},el('input',{type:'checkbox',value:v,id:'j'+i}),v)))
}
async function sendTest(){
  const{k,n}=T;if(!n)return;$('js').disabled=true;$('jm').textContent='';
  try{
    const a={ids:k.ids,noms:k.ids.map(i=>get(i)?.nom).filter(Boolean),titre:k.titre,note:n,raisons:[...$('jr').querySelectorAll(':checked')].map(i=>i.value),texte:$('ja').value.trim(),ctx:'porté pour de vrai',cree:Date.now()};
    await saveAvis([a,...avis.filter(x=>!same(x.ids,k.ids))]);await db.doc('looks/'+k.id).update({test:false,teste:today()});$('dj').close();drawSaved()
  }catch(e){$('jm').textContent=why(e);$('js').disabled=false}
}
function card(k){
  const bt=(t,fn)=>{const b=el('button',{type:'button',textContent:t});b.onclick=()=>fn(b);return b},voir=()=>{retour=document.getElementById('ecran').scrollTop;cur={...k};drawLook();vue('look')};
  const del=bt('Retirer',b=>twice(b,()=>db.doc('looks/'+k.id).delete())),ok=bt("Je l'ai testé",()=>openTest(k));del.className='lien';
  const pics=bt('',voir);pics.className='pics';pics.setAttribute('aria-label','Revoir « '+k.titre+' »');pics.append(outfit(k));
  const fav=bt(k.fav?'★':'☆',()=>run(()=>db.doc('looks/'+k.id).update({fav:!k.fav})));fav.className='fav';fav.setAttribute('aria-pressed',!!k.fav);fav.setAttribute('aria-label','Favori : '+k.titre);
  const etat=k.test?'Depuis le '+nice(jour(k.cree)):k.porte?'Porté le '+nice(k.porte):k.teste?'Testé le '+nice(k.teste):'Gardé',n=k.test?0:avisOf(k.ids)?.note;
  return el('div',{},pics,...(k.test?[]:[fav]),el('b',{textContent:k.titre}),el('p',{className:'soft',textContent:etat+(n>0?", j'aime":n<0?", j'aime pas":'')}),el('div',{className:'row',style:'margin-top:4px;gap:4px'},...(k.test?[ok]:[]),del))
}
function twice(b,fn){if(b.dataset.ok){delete b.dataset.ok;run(fn)}else{const t=b.textContent;b.dataset.ok=1;b.textContent='Confirmer ?';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent=t}},4000)}}
async function run(fn){try{say();return await fn()}catch(e){say(why(e))}}
const why=e=>e?.code=='not_granted'?"Claude n'est pas relié. Vérifie le jeton ou la clé dans la configuration de l'application.":e?.code=='rate_limited'?QG.limite(e):"Ça n'a pas marché ("+(e?.message||'erreur inconnue')+').';

async function shrink(f){
  const u=URL.createObjectURL(f);
  try{const im=new Image();im.src=u;await im.decode();
    const k=Math.min(1,1000/Math.max(im.naturalWidth,im.naturalHeight)),c=el('canvas',{width:Math.round(im.naturalWidth*k),height:Math.round(im.naturalHeight*k)}),x=c.getContext('2d');
    x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
    return await new Promise((y,n)=>c.toBlob(b=>b?y(b):n(Error('image illisible')),'image/jpeg',.82))
  }catch{throw Error(f.name+' : format de photo illisible, essaie en JPEG')}finally{URL.revokeObjectURL(u)}
}
// Détourage dans le navigateur (modèle Silueta, 44 Mo en deux morceaux, chargé seulement s'il y a une photo à détourer) : la photo ne part nulle part
let model=null,cutting=false;const failed=new Set(),here=f=>new URL('detourage/'+f,document.baseURI).href;
const loadModel=()=>model??=(async()=>{
  if(!window.ort)await new Promise((y,n)=>document.head.append(el('script',{src:here('ort.js'),onload:y,onerror:()=>n(Error('outil de détourage introuvable'))})));
  const bin=async f=>{const r=await fetch(here(f));if(!r.ok)throw Error('outil de détourage introuvable');return r.arrayBuffer()};
  const [wasm,...parts]=await Promise.all(['ort.wasm','silueta-1.onnx','silueta-2.onnx'].map(bin)),net=await new Blob(parts).arrayBuffer();
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=wasm;ort.env.wasm.wasmPaths={mjs:here('ort-wasm.js')};
  return ort.InferenceSession.create(new Uint8Array(net),{executionProviders:['wasm']})
})().catch(e=>{model=null;throw e});
const cv=(a,b)=>{const c=el('canvas',{width:a,height:b});return[c,c.getContext('2d',{willReadFrequently:true})]};
// Renvoie la photo et son masque (même taille), ou null si rien de net n'est trouvé
// Réseau du téléphone : deux nouveaux essais avant d'abandonner
const insiste=async f=>{for(let i=0;;i++)try{return await f()}catch(e){if(i==2||['not_granted','rate_limited','invalid_argument','memoire'].includes(e?.code))throw e;await new Promise(r=>setTimeout(r,1200*(i+1)))}};
// Le calcul se fait sur Home Assistant. Le téléphone ne le fait lui-même que si le serveur ne peut pas
async function silhouette(px,S){
  const N=S*S;let refus=null;
  if(QG.silhouette)try{const b=new Uint8Array(N*3);for(let i=0;i<N;i++)for(let k=0;k<3;k++)b[i*3+k]=px[i*4+k];const m=await insiste(()=>QG.silhouette(b));if(m.length===N)return m;refus=Error('réponse incomplète')}catch(e){refus=e}
  try{
    const net=await loadModel(),t=new Float32Array(3*N),M=[.485,.456,.406],D=[.229,.224,.225];let top=1;for(let i=0;i<N;i++)for(let k=0;k<3;k++)top=Math.max(top,px[i*4+k]);
    for(let i=0;i<N;i++)for(let k=0;k<3;k++)t[k*N+i]=(px[i*4+k]/top-M[k])/D[k];
    return(await net.run({[net.inputNames[0]]:new ort.Tensor('float32',t,[1,3,S,S])}))[net.outputNames[0]].data
  }catch(e){throw refus||e}
}
async function mask(blob,cat){
  const S=320,N=S*S,im=await createImageBitmap(blob).catch(()=>{throw Error('photo illisible, remplace-la dans la fiche')}),w=im.width,h=im.height;
  const [sc,sx]=cv(S,S);sx.imageSmoothingQuality='high';sx.drawImage(im,0,0,S,S);
  const d=sx.getImageData(0,0,S,S),m0=await silhouette(d.data,S);
  let lo=1,hi=0;for(let i=0;i<N;i++){lo=Math.min(lo,m0[i]);hi=Math.max(hi,m0[i])}
  if(hi-lo<.3)return null;
  const m=cat=='bas'?m0:claires(d.data,m0,lo,hi,S,cat);
  // Ne garde que les grandes zones : enlève les bouts d'image voisins
  const z=new Int32Array(N),size=[0];
  for(let i=0;i<N;i++)if(!z[i]&&(m[i]-lo)/(hi-lo)>.2){const id=size.length,q=[i];z[i]=id;let c=0;
    while(q.length){const j=q.pop(),x=j%S;c++;for(const n of[x?j-1:-1,x<S-1?j+1:-1,j-S,j+S])if(n>=0&&n<N&&!z[n]&&(m[n]-lo)/(hi-lo)>.2){z[n]=id;q.push(n)}}size.push(c)}
  const seul=cat!='chaussures'&&cat!='accessoire'&&cat!='bijou',bordure=new Set(),cx=size.map(()=>0),cy=size.map(()=>0);for(let i=0;i<N;i++)if(z[i]){const x=i%S,y=i/S|0;cx[z[i]]+=x;cy[z[i]]+=y;if(!x||!y||x==S-1||y==S-1)bordure.add(z[i])}
  const note=size.map((n,k)=>k?n*(1.2-Math.hypot(cx[k]/n-S/2,cy[k]/n-S/2)/S)*(bordure.has(k)?.6:1):0),big=seul?size[note.indexOf(Math.max(...note))]:Math.max(...size),garde=k=>!seul?size[k]>big*.12:size[k]==big||(!bordure.has(k)&&size[k]>big*.12&&size[k]<big),P=plein(d.data,Uint8Array.from(z,k=>k&&garde(k)?1:0),i=>(m[i]-lo)/(hi-lo),S,seul);if(cat=='bijou')boucle(d.data,P,S);let kept=0;
  for(let i=0;i<N;i++){const a=P[i]==2?1:P[i]?(m[i]-lo)/(hi-lo):0;if(a>.5)kept++;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=0;d.data[i*4+3]=a*255}
  if(kept<N*(cat=='bijou'?.004:.02)||kept>N*.97)return null;
  sx.putImageData(d,0,0);
  const [ac,ax]=cv(w,h);ax.imageSmoothingQuality='high';ax.drawImage(sc,0,0,w,h);const A=ax.getImageData(0,0,w,h).data;
  const [mc,mx]=cv(w,h),o=mx.createImageData(w,h);
  for(let i=0;i<w*h;i++)o.data[i*4+3]=255*Math.min(1,Math.max(0,(A[i*4+3]/255-.45)/.4));
  mx.putImageData(o,0,0);return{im,mc}
}
// Enlève l'intérieur d'une chaîne ou d'un bracelet : grande zone de la même couleur que le fond de la photo
function boucle(px,P,S){
  const N=S*S,H=new Uint32Array(4096),c=i=>(px[i*4]>>4)<<8|(px[i*4+1]>>4)<<4|px[i*4+2]>>4;let n=0;
  for(let i=0;i<N;i++)if(!P[i]){H[c(i)]++;n++}if(n<N*.1)return;
  let F=Uint8Array.from({length:N},(_,i)=>P[i]&&H[c(i)]>n*.002?1:0);
  // Ouverture : les petits reflets du métal ne comptent pas
  const passe=(A,v)=>A.map((x,i)=>{const X=i%S,Y=i/S|0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const u=X+a,w=Y+b;if((u<0||w<0||u>=S||w>=S?0:A[w*S+u])==v)return v}return 1-v});
  F=passe(passe(F,0),1);const vu=new Uint8Array(N);
  for(let i=0;i<N;i++)if(F[i]&&!vu[i]){const l=[i];vu[i]=1;for(let q=0;q<l.length;q++){const j=l[q],x=j%S;for(const k of[x?j-1:-1,x<S-1?j+1:-1,j-S,j+S])if(k>=0&&k<N&&F[k]&&!vu[k]){vu[k]=1;l.push(k)}}if(l.length>250)for(const j of l)P[j]=0}
  // Miettes de fond restées au milieu
  vu.fill(0);for(let i=0;i<N;i++)if(P[i]&&!vu[i]){const l=[i];vu[i]=1;for(let q=0;q<l.length;q++){const j=l[q],x=j%S;for(const k of[x?j-1:-1,x<S-1?j+1:-1,j-S,j+S])if(k>=0&&k<N&&P[k]&&!vu[k]){vu[k]=1;l.push(k)}}if(l.length<40)for(const j of l)P[j]=0}
}
// Bouche les trous de la même couleur que le vêtement (tissu noir, ombre portée) ; un jour entre manche et corps a la couleur du fond, il reste ouvert. 2 = plein
function plein(px,P,n,S,seul){
  const N=S*S;if(!seul)return P;
  const sur=[];for(let i=0;i<N;i++)if(P[i]&&n(i)>.8)sur.push(i);if(sur.length<200)return P;
  const mil=[0,1,2].map(k=>sur.map(i=>px[i*4+k]).sort((a,b)=>a-b)[sur.length>>1]),pres=i=>mil.every((c,k)=>Math.abs(px[i*4+k]-c)<34);
  const vu=new Uint8Array(N),q=[];const va=i=>{if(!P[i]&&!vu[i]){vu[i]=1;q.push(i)}};
  for(let i=0;i<S;i++){va(i);va(N-1-i);va(i*S);va(i*S+S-1)}
  while(q.length){const j=q.pop(),x=j%S;if(x)va(j-1);if(x<S-1)va(j+1);if(j>=S)va(j-S);if(j<N-S)va(j+S)}
  const Q=P.map((v,i)=>v||(!vu[i]&&pres(i))?1:0),R=Q.slice();
  for(let i=0;i<N;i++){const x=i%S,y=i/S|0;if(!Q[i]||x<4||y<4||x>S-5||y>S-5)continue;
    if(!P[i]){R[i]=2;continue}if(!pres(i))continue;let ok=true;for(let a=1;a<5&&ok;a++)ok=!!(Q[i-a]&&Q[i+a]&&Q[i-a*S]&&Q[i+a*S]);if(ok)R[i]=2}
  return R
}
// Sur fond uni, rattrape les parties claires oubliées par le modèle : elles diffèrent du fond et comblent un creux de la silhouette
function claires(px,m0,lo,hi,S,cat){
  const N=S*S,bord=[];for(let i=0;i<S;i+=2)bord.push(i,N-1-i,i*S,i*S+S-1);
  const fond=[0,1,2].map(k=>bord.map(i=>px[i*4+k]).sort((a,b)=>a-b)[bord.length>>1]),ecart=i=>Math.max(...fond.map((f,k)=>Math.abs(px[i*4+k]-f)));
  if(bord.filter(i=>ecart(i)<10).length<bord.length*.7)return m0;
  const n=i=>(m0[i]-lo)/(hi-lo),coul=Float32Array.from({length:N},(_,i)=>Math.min(1,Math.max(0,(ecart(i)-7)/7)));
  const pts=[];for(let y=0;y<S;y++){let a=-1,b=-1;for(let x=0;x<S;x++)if(n(y*S+x)>.5){if(a<0)a=x;b=x}if(a>=0)pts.push([a,y],[b,y])}
  if(pts.length<6)return m0;
  // Sous des chaussures, ce qui diffère du fond est une ombre
  const y0=pts[0][1],bas=cat=='chaussures'?y0+(pts.at(-1)[1]-y0)*.66:S;
  pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const demi=l=>{const h=[];for(const p of l){while(h.length>1){const[a,b]=h.slice(-2);if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])>0)break;h.pop()}h.push(p)}return h.slice(0,-1)};
  const [,hx]=cv(S,S);hx.lineWidth=8;hx.lineJoin='round';hx.beginPath();[...demi(pts),...demi([...pts].reverse())].forEach(p=>hx.lineTo(...p));hx.closePath();hx.fill();hx.stroke();
  const H=hx.getImageData(0,0,S,S).data;
  // Ouverture : retire les liserés fins, puis élargit un peu les zones gardées
  const boite=(src,R,plein)=>{let a=src;for(const pas of[1,S]){const b=new Uint8Array(N);
    for(let i=0;i<N;i++){const c=pas==1?i%S:i/S|0;let v=plein;for(let k=-R;k<=R;k++){const x=c+k<0||c+k>=S?0:a[i+k*pas];if(x!=plein){v=x;break}}b[i]=v}a=b}return a};
  const zone=boite(boite(Uint8Array.from({length:N},(_,i)=>i/S<bas&&H[i*4+3]>127&&coul[i]>.5&&n(i)<.6?1:0),3,1),6,0).map((v,i)=>v&&coul[i]>.5&&n(i)<.6?1:0);
  // Une petite zone est une ombre entre la manche et le corps, pas un morceau de vêtement
  const vu=new Uint8Array(N);
  for(let i=0;i<N;i++)if(zone[i]&&!vu[i]){const l=[i];vu[i]=1;for(let q=0;q<l.length;q++){const j=l[q],x=j%S;for(const k of[x?j-1:-1,x<S-1?j+1:-1,j-S,j+S])if(k>=0&&k<N&&zone[k]&&!vu[k]){vu[k]=1;l.push(k)}}if(l.length<450)for(const j of l)zone[j]=0}
  return m0.map((v,i)=>zone[i]?Math.max(v,lo+coul[i]*(hi-lo)):v)
}
// Applique le masque et recadre ; boite = position du recadrage dans la photo
async function compose({im,mc}){
  const w=mc.width,h=mc.height,A=mc.getContext('2d').getImageData(0,0,w,h).data;let x0=w,y0=h,x1=0,y1=0;
  for(let i=0;i<w*h;i++)if(A[i*4+3]>25){const x=i%w,y=i/w|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  if(x1<=x0||y1<=y0)return null;
  const [rc,rx]=cv(x1-x0+1,y1-y0+1);rx.drawImage(im,-x0,-y0);rx.globalCompositeOperation='destination-in';rx.drawImage(mc,-x0,-y0);
  return{boite:[x0,y0],blob:await new Promise((y,n)=>rc.toBlob(b=>b?y(b):n(Error('détourage impossible')),'image/webp',.9))}
}
const envoie=b=>insiste(()=>assets.upload(b));
const getBlob=id=>insiste(async()=>{const r=await fetch('_blob/'+encodeURIComponent(id));if(!r.ok)throw Error('photo introuvable');return r.blob()});

// Retouche au pinceau
let R=null;
async function openRet(){
  const p=edit,b=$('pr');b.disabled=true;b.textContent='Je prépare…';
  await run(async()=>{
    const im=await createImageBitmap(await getBlob(p.photo));let mc;
    if(p.coupe&&p.boite){const c=await createImageBitmap(await getBlob(p.coupe));let x;[mc,x]=cv(im.width,im.height);x.drawImage(c,...p.boite)}
    else{const m=await mask(await getBlob(p.photo),p.cat);mc=m?.mc;if(m&&QG.coupe.habit(p)&&QG.vetement)mc=(await QG.coupe.isole(m,p.cat).catch(()=>null))?.mc||mc}
    if(!mc){const[c,x]=cv(im.width,im.height);x.fillRect(0,0,c.width,c.height);mc=c}
    R={p,im,mc,tmp:cv(im.width,im.height),undo:[],add:true};$('rc').width=im.width;$('rc').height=im.height;mode(true);drawRet();$('dp').close();$('dr').showModal();LR.zero()
  });
  b.disabled=false;b.textContent='Retoucher le détourage';if($('msg').textContent)$('dp').close();
}
function mode(a){R.add=a;$('ra').setAttribute('aria-pressed',a);$('re').setAttribute('aria-pressed',!a)}
function drawRet(){
  const{im,mc,tmp:[tc,t]}=R,x=$('rc').getContext('2d'),w=im.width,h=im.height;
  t.globalCompositeOperation='copy';t.drawImage(im,0,0);t.globalCompositeOperation='destination-in';t.drawImage(mc,0,0);
  x.fillStyle='#cdb397';x.fillRect(0,0,w,h);x.globalAlpha=.3;x.drawImage(im,0,0);x.globalAlpha=1;x.drawImage(tc,0,0);$('ru').disabled=!R.undo.length
}
function paint(e){
  const c=$('rc'),b=c.getBoundingClientRect(),k=c.width/b.width,x=(e.clientX-b.left)*k,y=(e.clientY-b.top)*k,m=R.mc.getContext('2d'),l=R.last||[x,y];
  m.save();m.globalCompositeOperation=R.add?'source-over':'destination-out';m.lineCap=m.lineJoin='round';m.strokeStyle='#000';m.lineWidth=$('rs').value*k;m.beginPath();m.moveTo(...l);m.lineTo(x+.01,y);m.stroke();m.restore();R.last=[x,y];drawRet()
}
async function saveRet(){
  const{p,mc,im}=R,b=$('rk');b.disabled=true;$('rm').textContent='';
  try{const c=await compose({im,mc});if(!c)throw Error('il ne reste rien du vêtement');
    const a=await envoie(c.blob),old=get(p.id)?.coupe;const mes=QG.coupe.habit(p)?await QG.coupe.mesure(c.blob,p.cat):null;await db.doc('pieces/'+p.id).update({coupe:a.id,boite:c.boite,fond:false,mes});
    if(old)assets.delete(old).catch(()=>{});$('dr').close()
  }catch(e){$('rm').textContent=why(e)}
  b.disabled=false
}
// Fiche ouverte pendant le détourage : l'image se met à jour toute seule
function frais(id,v,k,val){if($('dp').open&&edit?.id==id&&edit[k]==val){Object.assign(edit,v);showBg(edit)}}
// Le vêtement seul : sans mannequin, sans mains, sans l'autre vêtement. Si le tri ne marche pas, le détourage simple reste
let bilanPhotos='';
async function decoupe(b,p,strict){
  const m=await mask(b,p.cat);if(!m)return null;let porte=false,rate=false;
  if(QG.coupe.habit(p)&&QG.vetement)try{const v=await QG.coupe.isole(m,p.cat);if(v?.mc){m.mc=v.mc;porte=true}}catch(e){if(strict)throw e;rate=true}
  const c=await compose(m);m.im.close?.();if(!c)return null;return{...c,porte,mes:QG.coupe.habit(p)&&!rate?await QG.coupe.mesure(c.blob,p.cat):null}
}
async function cutAll(){
  if(cutting||busy||!db||!assets)return;cutting=true;
  // Un vêtement interrompu ou trop long passe en dernier la fois suivante
  const lents=(()=>{try{return JSON.parse(localStorage.getItem('qg-lents'))||{}}catch{return{}}})(),marque=(i,v)=>{if(v)lents[i]=v;else delete lents[i];try{localStorage.setItem('qg-lents',JSON.stringify(lents))}catch{}},limite=f=>{let t;return Promise.race([f,new Promise((_,ko)=>{t=setTimeout(()=>ko(Error('trop long, je le reprendrai en dernier')),QG.delai||150000)})]).finally(()=>clearTimeout(t))};
  const aFaire=p=>p.photo&&p.coupe==null&&!failed.has(p.photo),durs=[]; // un échec n'arrête plus les suivants
  try{for(let p;!busy&&durs.length<5&&(p=pieces.filter(aFaire).sort((a,b)=>(lents[a.photo]||0)-(lents[b.photo]||0))[0]);)try{
    failed.add(p.photo);$('prog').textContent='Je détoure : '+p.nom+'…';marque(p.photo,(lents[p.photo]||0)+1);
    const c=await limite(getBlob(p.photo).then(b=>decoupe(b,p))),id=c?(await envoie(c.blob)).id:'';
    if(get(p.id)?.photo==p.photo)await db.doc('pieces/'+p.id).update({coupe:id,boite:c?.boite||null,mes:c?.mes||null});else if(id)await assets.delete(id);frais(p.id,{coupe:id,boite:c?.boite||null},'photo',p.photo);marque(p.photo,0)
  }catch(e){durs.push([p.nom,e])}
  // Vêtements ajoutés avant la charte : on enlève le mannequin s'il y en a un, puis on mesure
  const vieux=p=>p.photo&&p.coupe&&!p.fond&&QG.coupe.habit(p)&&p.mes?.v!=3&&!failed.has('m'+p.coupe);
  const rates=[];const attend=()=>pieces.some(p=>p.photo&&p.coupe==null&&!failed.has(p.photo));
  for(let p;!busy&&!attend()&&(p=pieces.find(vieux));){
    failed.add('m'+p.coupe);const n=pieces.filter(vieux).length;$('prog').textContent=`Je mets tes vêtements à la bonne taille : ${p.nom}${n?`, encore ${n}`:''}…`;
    let c;const old=p.coupe;try{c=await decoupe(await getBlob(p.photo),p,true)}catch(e){rates.push([p.nom,e]);if(e?.code==='memoire'||rates.length>4)break;continue}
    const now=get(p.id);if(now?.coupe!=old)continue;
    if(!c?.porte){await db.doc('pieces/'+p.id).update({mes:await QG.coupe.mesure(await getBlob(old),p.cat)});continue}
    const id=(await envoie(c.blob)).id;await db.doc('pieces/'+p.id).update({coupe:id,boite:c.boite,mes:c.mes});frais(p.id,{coupe:id,boite:c.boite,mes:c.mes},'photo',p.photo);setTimeout(()=>assets.delete(old).catch(()=>{}),4000)
  }
  if(rates.length){const[n,e]=rates.at(-1);bilanPhotos=(e?.code==='memoire'?`Photos en pause : ${e.message}.`:`${rates.length>1?rates.length+' vêtements n\'ont pas pu être découpés':'« '+n+' » n\'a pas pu être découpé'} (${e?.message||'connexion coupée'}).`)+' Les anciennes images restent. Je réessaie à la prochaine ouverture.'}else bilanPhotos='';
  if(durs.length){const e=durs.at(-1)[1];bilanPhotos=`Pas encore détouré : ${durs.map(d=>d[0]).join(', ')}. Raison : ${String(e?.message||e?.code||'connexion coupée').replace(/\.+$/,'')}. `+bilanPhotos}
  for(let p;!busy&&(p=pieces.find(p=>p.dos&&p.dosc==null&&!failed.has(p.dos)));){
    failed.add(p.dos);$('prog').textContent='Je détoure le dos : '+p.nom+'…';
    const m=await mask(await getBlob(p.dos),p.cat),c=m&&await compose(m),id=c?(await envoie(c.blob)).id:'';
    if(get(p.id)?.dos==p.dos)await db.doc('pieces/'+p.id).update({dosc:id});else if(id)await assets.delete(id);frais(p.id,{dosc:id},'dos',p.dos)
  }}catch(e){bilanPhotos=`Je n'ai pas pu finir de préparer tes vêtements (${e?.message||e?.code||'connexion coupée'}). `}
  cutting=false;if(!busy){$('prog').textContent=bilanPhotos;if(bilanPhotos)$('prog').append(' ',el('button',{type:'button',className:'lien',textContent:'Réessayer',onclick:()=>{failed.clear();bilanPhotos='';cutAll()}}));if(durs.length<5&&pieces.some(p=>p.photo&&p.coupe==null&&!failed.has(p.photo)))cutAll()}
}
const propre=t=>String(t||'').replace(/[\s"<>{}]+/g,' ').trim().slice(0,40);
async function tag(vues,url,marque,coul){
  const images=[].concat(vues).filter(Boolean);
  const lim=marque?await sample.limits?.():null,web=!!lim?.webSearch;
  const q=`Voici la photo d'un vêtement, d'une paire de chaussures, d'un accessoire ou d'un bijou. Décris la pièce principale, en français.${images.length>1?" La première photo montre le devant, la seconde le dos de la même pièce : sers-toi des logos, textes et dessins des deux, et dis dans les notes ce qu'il y a dans le dos.":""}${coul?` Sa couleur, donnée par son propriétaire : "${coul}". Elle est sûre, même si la photo est sombre ou trompeuse : reprends-la telle quelle.`:""}${url?" Elle vient de cet article : "+url+". Sers-toi du lien pour la marque et le modèle, mais lis la couleur sur la photo.":""}${marque?` La marque, donnée par son propriétaire : "${marque}". ${web?"Cherche sur le web quel modèle de cette marque c'est, à partir de ce que tu vois (coupe, logo, motif, coutures, texte, couleur). Privilégie le site de la marque ou une boutique connue.":"Dis quel modèle c'est si tu le reconnais."} N'invente jamais un modèle : si tu hésites, décris simplement la pièce, avec "modele":"" et "sur":false. Lis la couleur sur la photo.`:""} Réponds uniquement en JSON : {"nom":"${marque?"marque et modèle courts, 2 à 6 mots":"nom court et précis, 2 à 5 mots"}","cat":"haut|pull|veste|bas|robe|chaussures|accessoire|bijou","couleur":"couleur principale","chaleur":1,"notes":"matière, motif en quelques mots","forme":"coupe en un ou deux mots : ajustée, slim, droite, ample, oversize, évasée… Vide si elle ne se voit pas ou si ça n'a pas de sens","seule":false,"occasions":["occasions qui lui vont vraiment, parmi : ${OCC.join(', ')}"]${marque?',"modele":"nom exact du modèle, ou vide","url":"adresse de la page de cet article trouvée pendant la recherche, ou vide","sur":true':''}}. "seule" = true uniquement si la photo montre une seule chaussure et non la paire. "haut" = t-shirt, polo, chemise, blouse. "bas" = pantalon, short, jupe. "robe" = robe, combinaison, salopette. "pull" = pull, sweat, hoodie. "veste" = gilet, veste, blouson, manteau. "bijou" = bague, chaîne, collier, bracelet, montre, boucle d'oreille, piercing (dans ce cas, dis dans les notes le métal et la matière). "accessoire" = casquette, bonnet, sac, ceinture, lunettes, écharpe. chaleur : 1 léger, 2 mi-saison, 3 chaud. "Classe" = tenue habillée, soirée ou événement.`;
  let r,src=[];
  if(marque){const o=await sample(q,{images,...(web?{webSearch:true}:{})}),t=o.text||'';src=o.sources||[];try{r=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}catch{r=await sample.json(q,{images})}}
  else r=await sample.json(q,{images});
  const v={nom:String(r.nom||'Vêtement').slice(0,80),cat:CATS[r.cat]?r.cat:'haut',couleur:coul||String(r.couleur||'').slice(0,60),chaleur:[1,2,3].includes(+r.chaleur)?+r.chaleur:2,notes:String(r.notes||'').slice(0,160),...(typeof r.forme==='string'&&r.forme.trim()?{forme:r.forme.trim().slice(0,40)}:{}),seule:r.cat=='chaussures'&&r.seule===true,occ:occOk(r.occasions)};
  if(marque){
    // Un lien n'est gardé que s'il fait partie des pages vraiment trouvées
    const cle=u=>{try{const x=new URL(u);return x.protocol=='https:'?x.hostname.replace(/^www\./,'')+x.pathname.replace(/\/$/,''):''}catch{return''}},k=cle(r.url),ok=r.sur===true&&!!r.modele;
    v.marque=marque;v.modele=ok?String(r.modele).slice(0,80):'';v.verif=!ok;const l=ok&&k&&src.find(x=>cle(x.url)==k);if(l&&!url)v.lien=l.url
  }
  return v
}
// Après le choix des photos : une marque par photo, facultative
let lot=[],dosPour=null;
const marques=()=>$('mq').replaceChildren(...[...new Set(pieces.map(p=>p.marque).filter(Boolean))].sort().map(value=>el('option',{value})));
function finLot(){lot.forEach(x=>{URL.revokeObjectURL(x.u);if(x.du)URL.revokeObjectURL(x.du)});lot=[];$('ml').replaceChildren()}
function openLot(files){
  finLot();marques();lot=files.map(f=>({f,u:URL.createObjectURL(f)}));const n=lot.length;
  $('mt').textContent=n>1?'Quelles marques ?':'Quelle marque ?';$('ms').textContent=(n>1?'Écris la marque à côté de chaque photo':'Écris la marque')+", je cherche le modèle exact sur internet. Laisse vide si tu ne sais pas. Une photo du dos aide s'il y a un logo ou un dessin.";
  $('ml').replaceChildren(...lot.map((x,i)=>{x.i=el('input',{maxLength:40,placeholder:'Par exemple Nike',autocomplete:'off'});x.i.setAttribute('list','mq');x.c=el('input',{maxLength:60,placeholder:'Si elle se voit mal',autocomplete:'off'});const b=el('button',{type:'button',textContent:'+ Photo du dos'});b.setAttribute('aria-label','Ajouter une photo du dos'+(n>1?', photo '+(i+1):''));
    b.onclick=()=>{dosPour=f=>{if(x.du)URL.revokeObjectURL(x.du);x.d=f;x.du=URL.createObjectURL(f);b.replaceChildren(el('img',{src:x.du,alt:''}),'Dos ajouté');b.setAttribute('aria-label','Changer la photo du dos'+(n>1?', photo '+(i+1):''))};$('bfile').click()};
    return el('div',{},el('img',{src:x.u,alt:''}),el('div',{},el('label',{},n>1?'Marque, photo '+(i+1):'Marque',x.i),el('label',{},'Couleur',x.c),b))}));
  $('dm').showModal();$('dm').scrollTop=0
}
// Photo du dos : champ dos (et dosc détouré), jamais utilisée dans les looks
let verso=false;
async function setDos(f){
  const p=edit;if(!assets)return say("Le stockage des photos n'est pas disponible.");const b=$('pdb');b.disabled=true;b.textContent='Envoi…';
  await run(async()=>{const a=await envoie(await shrink(f)),old=[p.dos,p.dosc],v={dos:a.id,dosc:null,ados:true};await db.doc('pieces/'+p.id).update(v);Object.assign(p,v);old.forEach(o=>o&&assets.delete(o).catch(()=>{}));if(edit===p){verso=true;showPh(p)}});
  b.disabled=false;if(edit===p)showPh(p);if($('msg').textContent)$('dp').close();cutAll()
}
const cherche=new Set(),etatPs=()=>{const c=cherche.has(edit?.id);$('ps').disabled=c;$('ps').textContent=c?'Je cherche…':"Retrouver l'article";return c};
async function retrouver(){
  const p=edit,m=propre($('pm').value),L=t=>{if(edit?.id==p.id)$('pmm').textContent=t};if(!m){L('Écris d\'abord la marque.');return $('pm').focus()}
  if(!sample)return L("Claude n'est pas joignable depuis cette page pour l'instant.");if(!p.photo)return L("Il me faut une photo de ce vêtement.");
  cherche.add(p.id);etatPs();L('Ça peut prendre une minute. Tu peux fermer et en lancer une autre.');
  try{const t=await tag([await getBlob(p.photo),p.dos&&await getBlob(p.dos)],p.lien,m,propre($('pk').value));
    if(t.modele){const v={nom:t.nom,marque:m,modele:t.modele,notes:t.notes||p.notes||'',verif:false,aphoto:true,...(t.lien?{lien:t.lien}:{})};await db.doc('pieces/'+p.id).update(v);Object.assign(p,v);if(edit?.id==p.id){$('pn').value=v.nom;$('pt').value=v.notes;Object.assign(edit,v);showPh(edit)}L('Trouvé : '+t.modele+'.')}
    else{await db.doc('pieces/'+p.id).update({marque:m});p.marque=m;L("Je n'ai pas trouvé le modèle exact. La marque est enregistrée.")}
  }catch(e){L(why(e))}
  cherche.delete(p.id);etatPs()
}
let taches=0,actifs=0,total=0,faits=0,stopIA=false,bilan=[];const attente=[],liensEnCours=new Set();
const occupe=d=>{taches+=d;busy=taches>0};
const dit=()=>{$('prog').textContent=(total>1?`Je cherche ${total} vêtements : ${faits} sur ${total}.`:'Je cherche ton vêtement.')+" Tu peux en ajouter d'autres pendant ce temps."};
function lance(jobs){
  if(!jobs.length)return;if(!actifs){say();stopIA=false}attente.push(...jobs);total+=jobs.length;dit();
  while(actifs<2&&actifs<total-faits){actifs++;occupe(1);ouvrier()}
  drawGrid()
}
async function ouvrier(){
  while(attente.length){const j=attente.shift();try{await j()}catch(e){bilan.push(why(e))}faits++;dit()}
  actifs--;occupe(-1);
  if(!actifs){const b=[...new Set(bilan)].join(' ');bilan=[];total=faits=0;$('prog').textContent='';if(b)say(b);drawGrid();cutAll()}
}
function addFiles(files,mq=[],ds=[],cs=[]){
  if(!db||!assets)return say("Le stockage n'est pas disponible : ouvre la page depuis ton compte Claude.");
  lance(files.map((f,i)=>async()=>{
    const m=propre(mq[i]),fd=ds[i],co=propre(cs[i]),b=await shrink(f),a=await envoie(b),id=uid();
    const p={photo:a.id,nom:'Nouveau vêtement',cat:'',couleur:'',chaleur:2,notes:'',dispo:true,cree:Date.now(),...(co?{couleur:co}:{}),aphoto:true,...(m?{marque:m}:{})};let bd=null;if(fd)try{bd=await shrink(fd);p.dos=(await envoie(bd)).id;p.ados=true}catch(e){bilan.push('La photo du dos n\'est pas passée : ajoute-la depuis la fiche.')}
    await db.doc('pieces/'+id).set(p);
    if(sample&&!stopIA)try{await db.doc('pieces/'+id).update(await tag([b,bd],'',m,co))}catch(e){if(e?.code=='not_granted'||e?.code=='rate_limited')stopIA=true;bilan.push(why(e))}
  }))
}
const links=t=>[...new Set((t.match(/(?:https?:\/\/|www\.)[^\s<>"]+/gi)||[]).map(u=>{
  try{const x=new URL(/^http/i.test(u)?u:'https://'+u);[...x.searchParams.keys()].forEach(k=>/^(utm_|gclid|fbclid|gad_|gbraid|wbraid|srsltid|msclkid)/i.test(k)&&x.searchParams.delete(k));return x.href}catch{return''}}).filter(Boolean))];
async function tagLink(url){
  const web=(await sample.limits?.())?.webSearch;
  const r=await sample.json(`Voici le lien d'un article de mode en vente : ${url}
Identifie cet article précis${web?" en cherchant sur le web avec la marque, le nom et la référence lisibles dans le lien":" d'après la marque, le nom et la référence lisibles dans le lien"}. N'invente rien : si le lien ne permet pas de savoir de quel vêtement, de quelle paire de chaussures de quel accessoire ou de quel bijou il s'agit, réponds {"trouve":false}.
Sinon réponds uniquement en JSON, en français : {"trouve":true,"sur":true,"nom":"marque et nom court, 2 à 6 mots","cat":"haut|pull|veste|bas|robe|chaussures|accessoire|bijou","couleur":"couleur principale","teinte":"#rrggbb proche de cette couleur","chaleur":1,"notes":"coupe, matière, motif en quelques mots","occasions":["occasions qui lui vont vraiment, parmi : ${OCC.join(', ')}"]}. Ne devine jamais la couleur : si le lien ou la recherche ne disent pas de quel coloris il s'agit, mets "couleur":"" et "teinte":"". N'écris aucune explication dans les champs. "sur" = false si un détail est supposé. "haut" = t-shirt, polo, chemise, blouse. "bas" = pantalon, short, jupe. "robe" = robe, combinaison, salopette. "pull" = pull, sweat, hoodie. "veste" = gilet, veste, blouson, manteau. "bijou" = bague, chaîne, collier, bracelet, montre, boucle d'oreille, piercing (dans ce cas, dis dans les notes le métal et la matière). "accessoire" = casquette, bonnet, sac, ceinture, lunettes, écharpe. chaleur : 1 léger, 2 mi-saison, 3 chaud. "Classe" = tenue habillée, soirée ou événement.`,web?{webSearch:true}:{});
  if(!r?.trouve||!r.nom||!CATS[r.cat])return null;
  return{nom:String(r.nom).slice(0,80),cat:r.cat,couleur:String(r.couleur||'').slice(0,60),teinte:/^#[0-9a-f]{6}$/i.test(r.teinte)?r.teinte:'',chaleur:[1,2,3].includes(+r.chaleur)?+r.chaleur:2,notes:String(r.notes||'').slice(0,160),occ:occOk(r.occasions),verif:r.sur!==true}
}
let shot=null,shotUrl='';
function setShot(f){if(shotUrl)URL.revokeObjectURL(shotUrl);shot=f;shotUrl=f?URL.createObjectURL(f):'';$('li').hidden=$('lx').hidden=!f;f?$('li').src=shotUrl:$('li').removeAttribute('src');$('lb').textContent=f?'Changer la photo':'Choisir une photo'}
async function addShot(url,L){
  if(!assets)return L("Le stockage des photos n'est pas disponible.");
  if(url&&pieces.some(p=>p.lien==url))return L('Ce lien est déjà dans ton dressing : ouvre sa fiche pour y coller la photo.');
  occupe(1);const b=$('fl').querySelector('.main');b.disabled=true;b.textContent='Je regarde la photo…';
  try{const f=await shrink(shot),t=await tag(f,url),a=await envoie(f);
    await db.doc('pieces/'+uid()).set({photo:a.id,lien:url||'',dispo:true,cree:Date.now(),...t});
    setShot(null);$('lk').value='';$('dl').close();$('prog').textContent=t.nom+' ajouté.'
  }catch(e){L(why(e))}
  occupe(-1);b.disabled=false;b.textContent='Ajouter';if(actifs)dit();drawGrid();cutAll();
}
async function addLinks(){
  const L=t=>$('lmsg').textContent=t||'',all=links($('lk').value);L();
  if(!all.length&&!shot)return L("Colle au moins un lien complet, par exemple https://…");
  if(!db)return L("Le stockage n'est pas disponible : ouvre la page depuis ton compte Claude.");
  if(!sample)return L("Claude n'est pas joignable depuis cette page pour l'instant.");
  if(shot)return all.length>1?L('Avec une photo, garde un seul lien.'):addShot(all[0],L);
  const list=all.filter(u=>!liensEnCours.has(u)&&!pieces.some(p=>p.lien==u)),dup=all.length-list.length;
  $('dl').close();$('lk').value='';const left=[],bad=[];let reste=list.length;
  if(dup)bad.push(dup>1?dup+' liens étaient déjà dans ton dressing.':'Un lien était déjà dans ton dressing.');
  const fin=()=>{if(!bad.length)return;$('lk').value=[...left,$('lk').value].filter(Boolean).join('\n');L([...new Set(bad)].join(' '));if(!document.querySelector('dialog[open]'))$('dl').showModal();else if(!$('dl').open)bilan.push(...bad)};
  if(!reste)return fin();
  list.forEach(u=>liensEnCours.add(u));
  lance(list.map(u=>async()=>{
    try{if(stopIA)left.push(u);else if(QG.article&&assets&&await QG.garde.article(u)){}else{const t=await tagLink(u);
      if(t)await db.doc('pieces/'+uid()).set({photo:'',lien:u,dispo:true,cree:Date.now(),...t});
      else{left.push(u);bad.push("Article non reconnu : "+new URL(u).hostname+". Ajoute-le plutôt en photo.")}}
    }catch(e){left.push(u);bad.push(why(e));if(e?.code=='not_granted'||e?.code=='rate_limited')stopIA=true}
    liensEnCours.delete(u);if(!--reste)fin()
  }))
}
async function setPhoto(f){
  const p=edit;if(!assets)return say("Le stockage des photos n'est pas disponible.");
  $('pi').disabled=true;$('pi').textContent='Envoi…';
  await run(async()=>{const b=await shrink(f),a=await envoie(b),old=p.photo,oldc=p.coupe;await db.doc('pieces/'+p.id).update({photo:a.id,coupe:null,boite:null,mes:null,fond:false,seule:false,...QG.garde.remplace(p,old,a.id)});Object.assign(p,QG.garde.remplace(p,old,a.id));p.photo=a.id;p.coupe=null;p.fond=p.seule=false;if(oldc)assets.delete(oldc).catch(()=>{});
    if((!old||p.cat=='chaussures')&&sample){if(edit===p)showPh(p);$('pi').textContent='Je regarde la photo…';
      const t=await tag(b,p.lien).catch(()=>null);
      if(t){const v=old?{seule:t.seule}:{couleur:t.couleur,verif:false,seule:p.cat=='chaussures'&&t.seule};await db.doc('pieces/'+p.id).update(v);if(edit===p&&v.couleur&&$('pk').value==p.couleur)$('pk').value=v.couleur;Object.assign(p,v)}}
    if(edit===p){showPh(p);QG.garde.fiche(p)}if(old)await assets.delete(old).catch(()=>{});drawLook()});
  $('pi').disabled=false;$('pi').textContent=edit.photo?'Changer la photo':'Ajouter la photo';if($('msg').textContent)$('dp').close();cutAll();
}
function showBg(p){const d=verso&&p.dos;$('ph').src=d?'_blob/'+encodeURIComponent(p.dosc||p.dos):src(p);$('ph').alt=p.dos?(d?'Dos':'Devant'):'';$('pv').hidden=!p.dos;$('pv').textContent=d?'Voir le devant':'Voir le dos';$('pb').hidden=!p.photo||!p.coupe;$('pr').hidden=$('pto').hidden=!p.photo;$('pb').textContent=p.fond?'Enlever le fond':'Remettre le fond'}
function showPh(p){showBg(p);$('pdb').hidden=!p.photo;$('pdb').textContent=p.dos?'Changer le dos':'Ajouter le dos';$('ph0').hidden=!!p.photo;$('pi').textContent=p.photo?'Changer la photo':'Ajouter la photo';const ok=/^https?:\/\//.test(p.lien||'');$('pl').hidden=!ok;ok?$('pl').href=p.lien:$('pl').removeAttribute('href')}
// Tourner la photo : l'aperçu suit chaque appui, l'enregistrement part après le dernier
let tour=null;
async function quart(b,n,plein){
  const im=await createImageBitmap(b),[c,x]=cv(n%2?im.height:im.width,n%2?im.width:im.height);x.translate(c.width/2,c.height/2);x.rotate(n*Math.PI/2);x.drawImage(im,-im.width/2,-im.height/2);
  return{w:im.width,h:im.height,blob:await new Promise((y,k)=>c.toBlob(b=>b?y(b):k(Error('photo impossible à tourner')),plein&&b.type=='image/jpeg'?b.type:'image/webp',.92))}
}
async function tourne(){
  const p=edit,v=verso&&p.dos?'dos':'photo';if(!p[v]||tour?.fin)return;
  if(tour&&(tour.p!==p||tour.v!=v))return finTour();
  const t=tour||={p,v,n:0,vu:v=='dos'?p.dosc||p.dos:p.fond||!p.coupe?p.photo:p.coupe};
  clearTimeout(t.h);const n=t.n=(t.n+1)%4;t.h=setTimeout(finTour,900);
  try{const q=await quart(await(t.b||=getBlob(t.vu)),n,t.vu==p[v]);if(tour===t&&t.n==n&&edit===p&&$('dp').open){if(t.u)URL.revokeObjectURL(t.u);$('ph').src=t.u=URL.createObjectURL(q.blob)}}catch{}
}
async function finTour(){
  const t=tour;if(!t||t.fin)return;clearTimeout(t.h);t.fin=true;const{p,v,n}=t,c=v=='dos'?'dosc':'coupe',b=$('pto');b.disabled=true;b.textContent="J'enregistre…";
  if(n)await run(async()=>{
    const old=[p[v],p[c]],q=await quart(await getBlob(old[0]),n,true),up={[v]:(await envoie(q.blob)).id};
    if(old[1]){up[c]=(await envoie((await quart(await getBlob(old[1]),n)).blob)).id}else if(old[1]===undefined)up[c]=null;
    if(v=='photo'){
      let bo=null;
      if(old[1]&&p.boite){const k=await createImageBitmap(await getBlob(old[1]));let[x,y]=p.boite,w=k.width,h=k.height,H=q.h,W=q.w;for(let i=0;i<n;i++){[x,y]=[H-y-h,x];[w,h]=[h,w];[W,H]=[H,W]}bo=[x,y]}
      up.boite=bo;Object.assign(up,QG.garde.remplace(p,old[0],up.photo))}
    if(get(p.id)?.[v]!=old[0]){for(const k of[v,c])if(up[k])assets.delete(up[k]).catch(()=>{});throw Error('la photo a changé entre-temps')}
    await db.doc('pieces/'+p.id).update(up);Object.assign(p,up);old.forEach(o=>o&&assets.delete(o).catch(()=>{}));drawLook()
  });
  tour=null;b.disabled=false;b.textContent='Tourner';if(edit===p)showBg(p);if(t.u)setTimeout(()=>URL.revokeObjectURL(t.u),3e3);if($('msg').textContent)$('dp').close();cutAll()
}
async function retry(){
  occupe(1);drawGrid();const t=pieces.filter(p=>!p.cat);let i=0;
  await run(async()=>{for(const p of t){$('prog').textContent=`Photo ${++i} sur ${t.length}…`;const b=await(await fetch('_blob/'+encodeURIComponent(p.photo))).blob();await db.doc('pieces/'+p.id).update(await tag([b,p.dos&&await getBlob(p.dos).catch(()=>null)],p.lien,p.marque,p.couleur))}});
  occupe(-1);$('prog').textContent='';if(actifs)dit();drawGrid();cutAll();
}
async function propose(){
  const o=val('occ'),ou=val('lieu'),dedans=ou=='Dedans',ok=pieces.filter(p=>p.cat&&((p.dispo!==false&&!QG.garde.hors(p)&&va(p,o)&&!(dedans&&p.cat=='veste'))||from.includes(p.id)));
  if(!sample)return say("Claude n'est pas joignable depuis cette page pour l'instant.");
const aBas=ok.some(p=>p.cat=='bas'),aHaut=ok.some(p=>p.cat=='haut'||p.cat=='pull');
  if((!aBas||!aHaut)&&!ok.some(p=>p.cat=='robe'))return say(`Il manque ${[!aHaut&&'un haut',!aBas&&'un bas'].filter(Boolean).join(' et ')} disponible pour « ${o} ». Regarde ce qui est au lavage ou rangé hors saison, ajoute-en un, ou coche ce style sur un vêtement avec « Ranger par style ».`);
  const go=[$('go'),$('again')];go.forEach(b=>{b.disabled=true;(b.querySelector('span')||b).textContent='Je compose…'});
  await run(async()=>{
    const num=id=>ok.findIndex(p=>p.id==id)+1,ids=a=>a.map(num).filter(Boolean).join('+');
    const froid=!dedans&&['Froid','Frais'].includes(val('temp'));let r,list,trop='';
    for(let essai=0;essai<2;essai++){
    r=await sample.json(`Tu es styliste. Compose UNE tenue${genre?' pour '+(genre=='femme'?'une femme':'un homme'):''}, uniquement avec les pièces de cette garde-robe.
Garde-robe (numéro | catégorie | nom | couleur | chaleur 1 à 3 | notes) :
${ok.map((p,i)=>[i+1,p.cat,p.nom,p.couleur,p.chaleur,avecCoupe(p)].join(' | ')).join('\n')}
Occasion : ${o}${o=='Classe'?' (tenue habillée, soirée ou événement : vise le plus élégant possible)':''}. ${dedans?'Il reste en intérieur chauffé : ni veste ni pièce trop chaude, et ne parle pas du temps dehors.':`Temps dehors : ${val('temp')}${QG.garde.meteoTexte()}. ${ou=='Dehors'?'Il sera surtout dehors : la tenue doit suffire pour ce temps.':'Il sera dehors et dedans : si tu mets une veste, la tenue doit rester bien une fois la veste enlevée.'}`} Envie : ${$('wish').value||'aucune'}.
Son style : ${style||'pas encore précisé'}
${from.length?(from.length>1?`Pièces obligatoires, toutes dans la tenue : ${from.map(num).join(' et ')}. Il les a choisies lui-même : elles passent avant toutes les règles qui suivent, même la météo.`:`Pièce obligatoire : ${num(from[0])}. Elle passe avant les règles qui suivent.`)+' Compose le reste autour, sans ajouter une autre pièce de la même catégorie'+(from.some(id=>get(id)?.cat=='haut')?', ni de pull':'')+'.'+(from.length>1?" Si elles vont mal ensemble, trouve la meilleure solution et dis-le franchement dans \"astuce\".":''):''}
${avis.length?`Ses avis sur des looks passés, du plus récent au plus ancien :
${avis.slice(0,25).map(a=>`- ${a.note>0?'AIME':"N'AIME PAS"} : ${a.noms.join(' + ')}${a.ctx?' ('+a.ctx+')':''}${a.raisons.length?'. '+(a.note>0?'Ce qui plaît : ':'Ce qui ne va pas : ')+a.raisons.join(', ').toLowerCase():''}${a.texte?'. Il précise : '+a.texte:''}`).join('\n')}
Tiens-en vraiment compte : rapproche-toi de ce qu'il aime, évite ce qu'il reproche, même avec d'autres pièces, et ne repropose jamais à l'identique un look qu'il n'aime pas. Un reproche sur un look ne condamne pas chaque pièce.`:''}
${doutes.length?`Doutes qu'il a exprimés, avec la conclusion : ${doutes.slice(0,10).map(d=>`« ${d.q} » sur ${d.noms.join(' + ')} (${{raison:'il avait raison, à éviter',bien:'le look tenait',nuance:'à nuancer'}[d.verdict]})`).join(' ; ')}.`:''}
Portés récemment, à ne pas répéter : ${looks.filter(k=>k.porte).slice(0,7).map(k=>ids(k.ids)).join(' ; ')||'aucun'}.
Déjà proposés ou mis de côté, à ne pas reproposer : ${[...looks.filter(k=>k.test).slice(0,12).map(k=>k.ids),...refused.slice(-8)].map(ids).join(' ; ')||'aucun'}.
Règles : jamais deux pièces de la même catégorie, sauf les accessoires (deux au plus) et les bijoux (catégorie bijou, trois au plus). Les bijoux sont facultatifs : ajoutes-en seulement s'ils apportent quelque chose à la tenue et à l'occasion, avec des métaux qui vont ensemble. Donc un seul pull ou sweat, jamais l'un sur l'autre. Un bas, ou bien une robe (catégorie robe) qui remplace le haut et le bas et peut se porter avec un pull ou une veste. Une paire de chaussures s'il y en a, et une veste si le temps le demande et qu'il y en a une.
${dedans?"Il est en intérieur : sauf avec une robe, choisis un haut ou un pull, pas les deux, et ne parle pas de ce qui se porte dessous.":froid?"Il fait froid ou frais : choisis de préférence un pull. Avec un pull, ne mets aucun haut et ne parle pas de ce qui se porte dessous ni d'un haut manquant.":"Il fait doux ou chaud : sauf avec une robe, choisis un haut ou un pull, pas les deux."}
Si toutes les combinaisons ont déjà été proposées, reprends la meilleure. Accorde les couleurs et les volumes. Si une pièce manque vraiment pour cette occasion ou ce temps, dis-le franchement dans "astuce". Tutoie, reste concret.
Réponds uniquement en JSON : {"titre":"2 à 5 mots","pieces":[numéros],"pourquoi":"une ou deux phrases","astuce":"une phrase sur la façon de le porter"}${trop}`,{cache:false});
    const all=[...new Set([...from,...(r.pieces||[]).map(n=>ok[n-1]?.id)].filter(Boolean))].map(get).filter(Boolean),l=regle(all);
    list=l.map(p=>p.id);const deja=avisOf(list)?.note<0;if(l.length==all.length&&!deja)break;
    trop=deja?"\nAttention : ta réponse précédente était un look qu'il n'aime pas. Change au moins une pièce.":"\nAttention : ta réponse précédente superposait des pièces incompatibles. Respecte strictement les règles.";
    }
    if(!list.some(id=>get(id).cat=='robe')&&(!list.some(id=>get(id).cat=='bas')||!list.some(id=>['haut','pull'].includes(get(id).cat))))throw Error('réponse incomplète, réessaie');
    refused.push(list);cur={titre:String(r.titre||'Look du jour'),ids:list,pourquoi:String(r.pourquoi||''),astuce:String(r.astuce||''),ctx:o+', '+(dedans?'en intérieur':val('temp')+(ou=='Dehors'?', surtout dehors':''))};
    if(avisOf(list)?.note<0)cur.astuce="Tu n'avais pas aimé ce look, mais je n'ai pas trouvé d'autre combinaison avec les pièces disponibles. Ajoute un haut ou un bas pour avoir plus de choix.";
    drawLook();vue('look');
  });
  go.forEach(b=>b.disabled=false);$('go').textContent='Propose-moi un look';$('again').querySelector('span').textContent='Un autre';
}
const save=(porte,test=false)=>run(async()=>{
  const c=cur,bs=['keep','worn','later'].map($),vu=looks.find(k=>k.id==c.id)||looks.find(k=>same(k.ids,c.ids));
  c.id??=vu?.id??uid();const{titre,ids,pourquoi,astuce,id}=c;bs.forEach(b=>b.disabled=true);
  try{await db.doc('looks/'+id).set({titre,ids,pourquoi,astuce,ctx:c.ctx||vu?.ctx||'',decor:c.decor||vu?.decor||'',pose:c.pose||(c.pose===null?null:vu?.pose||null),porte:porte||vu?.porte||'',teste:porte?porte:vu?.teste||'',fav:!!vu?.fav,test,cree:test&&!vu?.test?Date.now():vu?.cree??Date.now()})}catch(e){bs.forEach(b=>b.disabled=false);throw e}
  shut(porte?`C'est noté : tu portes « ${titre} » aujourd'hui. Il est rangé dans « Mes looks ».`:`« ${titre} » est rangé dans « ${test?'À tester':'Mes looks'} ».`);
});
function openP(p){edit=p;verso=false;showPh(p);$('dph').open=!p.photo;$('dde').open=!p.cat;$('pn').value=p.nom;$('pc').value=p.cat||'haut';$('pk').value=p.couleur;$('pw').value=p.chaleur;$('pt').value=p.notes||'';$('pfo').value=p.forme||'';$('pta').value=p.taille||'';marques();$('pm').value=p.marque||'';$('pmm').textContent=etatPs()?'Je cherche encore, ça peut prendre une minute.':'';$('ph').classList.remove('grand');QG.garde.fiche(p);$('po').replaceChildren($('po').firstElementChild,...OCC.map((v,i)=>el('label',{},el('input',{type:'checkbox',value:v,id:'po'+i,checked:va(p,v)}),v)));$('dp').showModal()}
// Vêtements imposés dans le look : un par type (deux accessoires, trois bijoux), un haut ou un pull
function impose(l,id){
  const p=get(id),max=p.cat=='bijou'?3:p.cat=='accessoire'?2:1,g=c=>c=='pull'?'haut':c;l=l.filter(x=>p.cat=='robe'?!['haut','bas'].includes(get(x)?.cat):!(['haut','bas'].includes(p.cat)&&get(x)?.cat=='robe'));const m=l.filter(x=>g(get(x)?.cat)==g(p.cat));
  return[...l.filter(x=>get(x)&&!m.slice(0,Math.max(0,m.length-max+1)).includes(x)),id]
}
function setFrom(l){
  from=l.filter(get);$('from').hidden=!from.length;
  $('from').firstChild.replaceChildren(...from.map(id=>{const p=get(id),b=el('button',{type:'button',ariaLabel:'Retirer '+p.nom,title:p.nom},pic(p),el('span',{ariaHidden:'true',textContent:'×'}));b.onclick=()=>setFrom(from.filter(x=>x!=id));return b}));
  $('choix').lastChild.textContent=from.length?' Ajouter un vêtement':' Choisir des vêtements';$('unfrom').hidden=from.length<2;$('unfrom').textContent='Tout retirer'
}
function drawChoix(t=''){
  const TT={haut:'Hauts',pull:'Pulls et sweats',veste:'Vestes',bas:'Bas',robe:'Robes',chaussures:'Chaussures',accessoire:'Accessoires',bijou:'Bijoux'};
  $('vm').textContent=t||(from.length?`${from.length} choisi${from.length>1?'s':''}. Je compose le reste du look autour.`:'Touche ceux que tu veux porter, je compose le reste du look autour.');$('vr').hidden=!from.length;
  $('gv').replaceChildren(...Object.keys(CATS).map(c=>[c,pieces.filter(p=>p.cat==c&&!QG.garde.vente(p)&&(!QG.garde.hors(p)||from.includes(p.id)))]).filter(([,l])=>l.length).flatMap(([c,l])=>[el('h3',{textContent:TT[c]||CATS[c]}),el('div',{className:'gv'},...l.map(p=>{
    const b=el('button',{type:'button',ariaLabel:p.nom},pic(p));b.setAttribute('aria-pressed',from.includes(p.id));b.dataset.id=p.id;
    b.onclick=()=>{const av=from;setFrom(av.includes(p.id)?av.filter(x=>x!=p.id):impose(av,p.id));const o=av.find(x=>x!=p.id&&!from.includes(x));drawChoix(o?(get(o).cat==p.cat?`Un seul par type : « ${p.nom} » remplace « ${get(o).nom} ».`:[p.cat,get(o).cat].includes('robe')?`Une robe remplace le haut et le bas : « ${p.nom} » remplace « ${get(o).nom} ».`:`Un haut ou un pull, pas les deux : « ${p.nom} » remplace « ${get(o).nom} ».`):'');$('gv').querySelector(`[data-id="${p.id}"]`).focus({preventScroll:true})};return b}))]))
}

$('add').onclick=()=>{$('da').close();$('file').click()};
$('file').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length)openLot(f)};$('fm').onsubmit=e=>{e.preventDefault();const f=lot.map(x=>x.f),m=lot.map(x=>x.i.value),d=lot.map(x=>x.d),c=lot.map(x=>x.c.value);$('dm').close();addFiles(f,m,d,c)};$('bfile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)dosPour?.(f)};$('pdb').onclick=()=>$('dfile').click();$('dfile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)setDos(f)};$('pv').onclick=()=>{verso=!verso;showBg(edit)};$('dm').onclose=finLot;$('ps').onclick=retrouver;
$('addl').onclick=()=>{$('da').close();$('lmsg').textContent='';$('dl').showModal()};$('fl').onsubmit=e=>{e.preventDefault();addLinks()};
$('pr').onclick=openRet;$('pto').onclick=tourne;$('ra').onclick=()=>mode(true);$('re').onclick=()=>mode(false);
$('ru').onclick=()=>{const u=R.undo.pop();if(u){R.mc.getContext('2d').putImageData(u,0,0);drawRet()}};
$('rc').onpointerdown=e=>{e.preventDefault();$('rc').setPointerCapture(e.pointerId);const m=R.mc;R.undo.push(m.getContext('2d').getImageData(0,0,m.width,m.height));if(R.undo.length>12)R.undo.shift();R.last=null;R.on=true;paint(e)};
$('rc').onpointermove=e=>{if(R?.on)paint(e)};$('rc').onpointerup=$('rc').onpointercancel=()=>{if(R)R.on=false};
const LR=QG.loupe($('rc'),{actif:()=>!!R,annule:()=>$('ru').onclick(),pinceau:()=>+$('rs').value});
$('fr').onsubmit=e=>{e.preventDefault();saveRet()};
$('pb').onclick=()=>run(async()=>{const p=edit;verso=false;p.fond=!p.fond;showBg(p);await db.doc('pieces/'+p.id).update({fond:p.fond})});
$('lb').onclick=()=>$('lfile').click();$('lx').onclick=()=>setShot(null);$('lfile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)setShot(f)};
$('dl').addEventListener('paste',e=>{const f=[...e.clipboardData.files].find(f=>f.type.startsWith('image/'));if(f){e.preventDefault();if(!busy)setShot(f)}});
$('pi').onclick=()=>$('pfile').click();$('pfile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f){verso=false;setPhoto(f)}};
$('dp').addEventListener('paste',e=>{const f=[...e.clipboardData.files].find(f=>f.type.startsWith('image/'));if(f){e.preventDefault();if(!$('pi').disabled)setPhoto(f)}});
$('go').onclick=$('again').onclick=propose;$('retry').onclick=retry;
for(const[i,n]of[['oui',1],['non',-1]])$(i).onclick=()=>setNote(note==n?0:n,avisOf(cur.ids)?.note==n?avisOf(cur.ids):null);
$('dou').onclick=openDoute;$('fd').onsubmit=e=>{e.preventDefault();askDoute()};
$('fa').onsubmit=e=>{e.preventDefault();sendAvis()};
for(const[i,n]of[['jo',1],['jx',-1]])$(i).onclick=()=>noteTest(n);$('fj').onsubmit=e=>{e.preventDefault();sendTest()};
$('gs').onclick=()=>{drawTri();$('dg').showModal()};$('gocc').onchange=drawTri;$('fg').onsubmit=e=>e.preventDefault();
$('ngr').onclick=()=>vue(dernier);for(const b of document.querySelectorAll('#nav [data-v],#sous [data-v]'))b.onclick=()=>{if(b.dataset.v=='look'&&retour!=null){retour=null;cur=null;drawLook()}if(['cadeaux','dons'].includes(b.dataset.v)&&ici==b.dataset.v)QG.cadeaux.accueil();vue(b.dataset.v)};

$('plusv').onclick=()=>$('da').showModal();
$('filt').onclick=()=>{filtre=!filtre;$('filt').setAttribute('aria-expanded',filtre);if(!filtre)$('q').value=$('cat').value='';drawGrid();if(filtre)$('q').focus()};
// En intérieur, le temps ne compte pas
const lieuVu=()=>$('temp').hidden=val('lieu')=='Dedans';
$('lieu').onchange=lieuVu;
$('shut').onclick=()=>shut();$('worn').onclick=()=>save(today());$('keep').onclick=()=>save();$('later').onclick=()=>save('',true);
$('q').oninput=$('cat').onchange=drawGrid;$('unfrom').onclick=()=>setFrom([]);$('choix').onclick=()=>{drawChoix();$('dv').showModal();$('dv').scrollTop=0};$('vr').onclick=()=>{setFrom([]);drawChoix()};
$('pf').onclick=()=>{setFrom(from.includes(edit.id)?from:impose(from,edit.id));$('dp').close();cur=retour=null;drawLook();vue('look')};
$('px').onclick=()=>twice($('px'),async()=>{const p=edit;$('dp').close();setFrom(from.filter(x=>x!=p.id));await db.doc('pieces/'+p.id).delete();for(const a of new Set([p.photo,p.coupe,p.dos,p.dosc,...QG.garde.aEffacer(p)]))if(a)await assets?.delete(a)});
$('fp').onsubmit=e=>{e.preventDefault();const p=edit,av={...p},plus=QG.garde.lit();$('dp').close();run(()=>db.doc('pieces/'+p.id).update({...plus,...($('pc').value!=p.cat?{mes:null}:{}),nom:$('pn').value.trim(),cat:$('pc').value,couleur:$('pk').value.trim(),chaleur:+$('pw').value,dispo:$('pd').value=='1',notes:$('pt').value.trim(),forme:$('pfo').value.trim(),taille:$('pta').value.trim(),marque:propre($('pm').value),occ:[...$('po').querySelectorAll(':checked')].map(i=>i.value),verif:false}).then(()=>QG.garde.apres(get(p.id)||{...p,...plus},av)))};
$('vitrine').onclick=()=>{drawIdee();$('di').showModal();$('di').scrollTop=0};$('ib').onclick=()=>{idee=(idee+1)%idees.length;drawIdee()};$('di').onclose=drawVitrine;$('occ').addEventListener('change',drawVitrine);$('wa').onclick=()=>finVoeu(true);$('wr').onclick=()=>finVoeu(false);
$('styleb').onclick=()=>{$('st').value=style;$('sg').value=genre;$('ds').showModal()};
$('fs').onsubmit=e=>{e.preventDefault();const t=$('st').value.trim(),ge=$('sg').value;$('ds').close();run(async()=>{await db.doc('reglages/style').set({texte:t,genre:ge});style=t;genre=ge})};
// La croix (ou Échap) ramène à ce qui était ouvert juste avant
const avant={dr:()=>{const p=R?.p&&get(R.p.id);if(p)openP(p)},dl:()=>$('da').showModal(),dm:()=>$('da').showModal()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('.croix').forEach(b=>{const d=b.closest('dialog'),f=()=>{d.close();avant[d.id]?.()};b.onclick=f;d.oncancel=e=>{if(e.target==d){e.preventDefault();f()}}});

document.querySelectorAll('dialog').forEach(d=>{d.tabIndex=-1;const o=d.showModal;d.showModal=()=>{o.call(d);if(document.activeElement?.classList.contains('croix'))d.focus({preventScroll:true})}});
const hot=QG.hot('dressing');
hot?.snapshot?.(()=>({v:3,liens:$('lk').value,wish:$('wish').value,occ:val('occ'),temp:val('temp'),lieu:val('lieu'),retour,cur,refused,av:cur&&note?{note,raisons:[...$('rais').querySelectorAll(':checked')].map(i=>i.value),texte:$('at').value}:null,dt:cur&&!$('fd').hidden?$('dt').value:null}));
const boot=d=>{if(d?.liens)$('lk').value=d.liens;if(d?.wish){$('wish').value=d.wish;$('plus').open=true}for(const n of['occ','temp','lieu'])document.querySelectorAll(`input[name=${n}]`).forEach(r=>{if(r.value==d?.[n])r.checked=true});lieuVu();['occ','lieu','temp'].forEach(n=>glisse(n));if(d?.refused)refused=d.refused;if(d?.cur&&d.v==3){cur=d.cur;retour=d.retour??null;if(retour!=null)vue('look');drawLook();if(d.av)setNote(d.av.note,d.av);if(d.dt!=null){openDoute();$('dt').value=d.dt}}};
hot?.ready?hot.ready(boot):boot(hot?.data);
// Ce que l'accueil utilise
const regler=(n,v)=>{const r=[...document.querySelectorAll(`input[name=${n}]`)].find(r=>r.value==v);if(r)r.checked=true;if(n=='temp')QG.garde.temps(v)};
QG.dressing={vue,outfit,etat:()=>({pieces:pieces.filter(p=>p.etat!='vendu'),looks,charge,jour:today(),OCC,TEMP,LIEU}),ajoute:()=>$('da').showModal(),neuf:()=>{retour=null;cur=null;drawLook()},montre:k=>{retour=null;cur={...k};drawLook();vue('look')},
  compose:o=>{retour=null;cur=null;setFrom([]);drawLook();regler('occ',o.style);regler('lieu',o.lieu);regler('temp',o.temps);lieuVu();drawVitrine();$('wish').value=String(o.envie||'').slice(0,200);$('plus').open=!!$('wish').value;propose()}};
QG.outil={CATS,saveSouhaits,get profil(){return{style,genre,avis,souhaits}},src,ouvre:openP,dire:say,get pieces(){return pieces},get looks(){return looks},get edit(){return edit},get cur(){return cur},get sample(){return sample},get assets(){return assets},get bilan(){return bilan},OCC,get,pic,cutout,outfit,why,run,twice,shrink,mask,envoie,getBlob,tag,uid,jour,showBg,drawLook,cutAll,redessine(){drawGrid();if(cur)drawLook(true);drawSaved()}};
QG.garde.pret();drawLook();drawGrid();{let v=location.hash.slice(1);try{v=v||sessionStorage.getItem('qg-vue')||''}catch{}vue(v)}
(async()=>{
  const u=n=>window.claude?.use?window.claude.use(n).catch(()=>null):null;
  u('sample')?.then(s=>{sample=s;drawGrid()});u('assets')?.then(a=>{assets=a;cutAll()});
  $('prog').textContent='Chargement du dressing…';
  const slow=setTimeout(()=>{$('prog').textContent='Le dressing met du temps à charger.'},10000);
  db=await u('db');
  if(!db){clearTimeout(slow);$('prog').textContent='Connecte-toi à Claude pour retrouver ton dressing.';return}
  QG.garde.branche(db);const bad=e=>{clearTimeout(slow);$('prog').textContent='';say(why(e))};
  const split=p=>p.cat=='couche'?{...p,cat:/veste|manteau|blouson|doudoune|parka|gilet|blazer/i.test(p.nom)?'veste':'pull'}:p;
  const rows=s=>s.docs.map(d=>split({...d.data(),id:d.id})).sort((a,b)=>b.cree-a.cree);
  db.collection('pieces').onSnapshot(s=>{clearTimeout(slow);if(!busy&&!cutting)$('prog').textContent='';pieces=rows(s);drawGrid();drawSaved();charge=true;QG.maj();drawLook(true);if($('dp').open&&edit){const n=get(edit.id);if(n&&n.coupe!==edit.coupe){edit.coupe=n.coupe;showBg(edit)}}cutAll()},bad);
  db.collection('looks').onSnapshot(s=>{looks=rows(s);drawSaved()},bad);
  db.doc('reglages/avis').onSnapshot(s=>{avis=s.exists?s.data().liste||[]:[];drawAvis();drawSaved()},()=>{});
  db.doc('reglages/doutes').onSnapshot(s=>{doutes=s.exists?s.data().liste||[]:[];drawAvis()},()=>{});
  db.doc('reglages/idees').onSnapshot(s=>{const d=s.exists?s.data():{};if($('di').open)return;idees=(d.liste||[]).filter(i=>i?.articles?.length&&OCC.includes(i.style));majIdees=d.maj||'';drawVitrine()},()=>{});
  db.doc('reglages/souhaits').onSnapshot(s=>{souhaits=s.exists?s.data().liste||[]:[];drawGrid()},()=>{});
  db.doc('reglages/style').onSnapshot(s=>{if(s.exists){style=s.data().texte||'';genre=['femme','homme'].includes(s.data().genre)?s.data().genre:''}},()=>{});
})();
}
