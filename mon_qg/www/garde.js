// Garde-robe : photos d'un article, états, collections, météo, décors et tête
{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},O=()=>QG.outil,url=i=>'_blob/'+encodeURIComponent(i);
const ic=(d,c='ic')=>{const s=el('span');s.innerHTML=`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${d.includes('<')?d:`<path d="${d}"/>`}</svg>`;return s.firstChild};
const euros=n=>Number(n).toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:n%1?2:0}),prix=t=>{const n=parseFloat(String(t||'').replace(/\s|€/g,'').replace(',','.'));return n>=0&&n<1e6?Math.round(n*100)/100:null};
const majuscule=t=>t&&t[0].toUpperCase()+t.slice(1),minuscule=t=>t&&t[0].toLowerCase()+t.slice(1);
let db=null,sais={},tetes={active:'',liste:[]},decors={photos:[]};
const dit=t=>QG.cadeaux?.dit(t),note=e=>O().why(e);
const pousse=(id,v)=>db.doc('pieces/'+id).update(v).then(()=>{const p=O().get(id);if(p)Object.assign(p,v)});

// ---- Collections. saison : '' (toute l'année), 'ete' ou 'hiver'. range : vraiment rangé en ce moment
const NOM={ete:'Été',hiver:'Hiver','':"Toute l'année"},parMois=()=>{const m=new Date().getMonth();return m>=3&&m<=8?'ete':'hiver'},active=()=>NOM[sais.active]&&sais.active||parMois();
const DEF='Au sous-sol',lieu=p=>p.lieu||sais.lieu||DEF,loin=p=>!!p.saison&&p.saison!==active(),hors=p=>loin(p)||!!p.range;
const aFaire=()=>{const l=O().pieces.filter(p=>!vente(p));return{sortir:l.filter(p=>p.range&&!loin(p)),ranger:l.filter(p=>loin(p)&&!p.range)}};
const vente=p=>p.etat==='vendre'||p.etat==='vendu';
const marque=p=>loin(p)?lieu(p)+(p.range?'':', à ranger'):p.range?lieu(p)+', à sortir':'';
const lieux=()=>$('lieux').replaceChildren(...[...new Set([DEF,...O().pieces.map(p=>p.lieu).filter(Boolean)])].map(value=>el('option',{value})));
function barre(){
  const a=active(),f=aFaire(),n=f.sortir.length+f.ranger.length,b=$('sais');b.hidden=!O().pieces.length;
  b.replaceChildren(el('span',{},'Collection ',el('b',{textContent:NOM[a]})),el('button',{type:'button',textContent:n?`${n} à sortir ou à ranger`:'Gérer',className:n?'chaud':'',onclick:ouvreSaison}))
}
function ouvreSaison(){lieux();$('sai').value=sais.lieu||DEF;$('sam').textContent='';$('sad').open=!O().pieces.some(p=>p.saison);dessineSaison();if(!$('dsai').open)$('dsai').showModal()}
function dessineSaison(){
  const a=active(),autre=a==='ete'?'hiver':'ete',f=aFaire();
  $('sac').textContent='En ce moment : '+NOM[a];$('sab').textContent=autre==='ete'?"Passer à l'été":"Passer à l'hiver";
  const bloc=(titre,l,range)=>{if(!l.length)return[];const g=new Map();for(const p of l){const k=lieu(p);g.set(k,[...(g.get(k)||[]),p])}
    return[el('h3',{textContent:`${titre} (${l.length})`}),...[...g].map(([k,l])=>{const tout=el('button',{type:'button',className:'lien',textContent:'Tout est fait',onclick:()=>fait(l,range)});
      return el('div',{className:'bloc'},el('div',{className:'row sp'},el('b',{textContent:k}),tout),...l.map(p=>{const c=el('input',{type:'checkbox'});c.onchange=()=>fait([p],range);return el('label',{},c,O().pic(p),el('span',{textContent:p.nom}))}))})]};
  const z=[...bloc('À sortir',f.sortir,false),...bloc('À ranger',f.ranger,true)];
  $('sal').replaceChildren(...(z.length?z:[el('p',{className:'soft',textContent:O().pieces.some(p=>p.saison)?'Tout est à sa place.':"Classe d'abord tes vêtements d'été et d'hiver ci-dessous. Les autres servent toute l'année."})]));
  const s=$('sas').querySelector(':checked')?.value??'hiver';
  $('sag').replaceChildren(...O().pieces.filter(p=>!vente(p)).map(p=>{const b=el('button',{type:'button'},O().pic(p),p.nom,el('small',{className:'soft',textContent:p.saison?NOM[p.saison]:''}));b.setAttribute('aria-pressed',(p.saison||'')===s);b.dataset.id=p.id;
    b.onclick=()=>agit(async()=>{const v=(p.saison||'')===s?'':s,x={saison:v};if(v&&!p.lieu)x.lieu=$('sai').value.trim()||DEF;await pousse(p.id,x);dessineSaison();$('sag').querySelector(`[data-id="${p.id}"]`)?.focus({preventScroll:true})});return b}))
}
const agit=async f=>{$('sam').textContent='';try{await f();lieux();barre()}catch(e){$('sam').textContent=note(e)}};
const fait=(l,range)=>agit(async()=>{for(const p of l)await pousse(p.id,{range});dessineSaison()});
const garde=v=>db.doc('reglages/saison').set(sais={...sais,...v});
$('sab').onclick=()=>agit(async()=>{await garde({active:active()==='ete'?'hiver':'ete'});O().redessine();dessineSaison();$('sam').textContent='Coche au fur et à mesure. Un vêtement à sortir revient dans les looks une fois coché.'});
$('sai').onchange=()=>agit(()=>garde({lieu:$('sai').value.trim()||DEF}));
[['hiver','Hiver'],['ete','Été'],['',"Toute l'année"]].forEach(([value,t],i)=>$('sas').append(el('label',{},el('input',{type:'radio',name:'sas',value,checked:!i}),t)));$('sas').onchange=dessineSaison;
// Après un changement sur une fiche : dire où est le vêtement, ou où le mettre
function apres(p,avant){
  if(vente(p)||(p.saison||'')===(avant.saison||''))return;
  const s=!loin(p)&&p.range,r=loin(p)&&!p.range;if(!s&&!r)return;
  $('ouvt').textContent=p.nom;$('ouvp').textContent=s?`À sortir. Il est rangé ici : ${minuscule(lieu(p))}.`:`Collection ${NOM[p.saison].toLowerCase()}, hors saison. À ranger ici : ${minuscule(lieu(p))}. Il n'est plus proposé dans les looks.`;
  $('ouvo').onclick=()=>{$('dou1').close();O().run(()=>pousse(p.id,{range:r}))};$('ouvn').onclick=()=>$('dou1').close();$('dou1').showModal()
}

// ---- Fiche : état, vente, collection, col
const jourFr=s=>s?new Date(s+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}):'';
const etatVu=()=>{const e=$('pd').value;$('pvd').hidden=e!=='vendre';$('pvu').hidden=e!=='vendu';if(e==='vendu'){if(!$('pvp').value)$('pvp').value=$('pvs').value;if(!$('pvj').value)$('pvj').value=O().jour(Date.now())}$('pli0').hidden=!$('psa').value};
$('pd').onchange=$('psa').onchange=()=>{etatVu();if($('psa').value&&!$('pli').value)$('pli').value=sais.lieu||DEF};
const colVu=()=>{$('pcy0').hidden=!$('pco').value};
function fiche(p){
  lieux();$('pd').value=vente(p)?p.etat:p.dispo===false?'0':'1';const fr=n=>n==null?'':String(n).replace('.',',');$('pvs').value=fr(p.prixv);$('pvp').value=fr(p.vendu?.prix);$('pvj').value=p.vendu?.date||'';
  $('psa').value=NOM[p.saison]?p.saison:'';$('pli').value=p.lieu||'';$('ploc').textContent=marque(p)?'En ce moment : '+minuscule(marque(p))+'.':'';
  $('pco').value=p.col||'';$('pcy').value=Math.round((p.coly??col(p).y)*100);$('pcol').hidden=!['haut','pull','veste','robe'].includes(p.cat);colVu();etatVu();galerie(p)
}
$('pco').onchange=()=>{const p=O().edit;$('pcy').value=Math.round(col({...p,col:$('pco').value,coly:undefined}).y*100);colVu()};
const lit=()=>{const e=$('pd').value,v={etat:['vendre','vendu'].includes(e)?e:'',prixv:prix($('pvs').value),vendu:e==='vendu'?{prix:prix($('pvp').value),date:$('pvj').value||O().jour(Date.now())}:null,saison:$('psa').value,lieu:$('psa').value?$('pli').value.trim()||DEF:'',col:$('pco').value,coly:$('pco').value?+$('pcy').value/100:null};if(!v.saison)v.range=false;return v};
const ventes=()=>{const l=O().pieces.filter(p=>p.etat==='vendu'),s=l=>l.reduce((t,p)=>t+(p.vendu?.prix||0),0),an=String(new Date().getFullYear()),c=l.filter(p=>p.vendu?.date?.startsWith(an));return`${l.length} vente${l.length>1?'s':''}, ${euros(s(l))} au total`+(c.length&&c.length<l.length?`, dont ${euros(s(c))} en ${an}`:'')+'.'};
const etiquette=p=>p.etat==='vendre'?(p.prixv!=null?euros(p.prixv):'Prix à fixer'):p.etat==='vendu'?[p.vendu?.prix!=null&&euros(p.vendu.prix),jourFr(p.vendu?.date)].filter(Boolean).join(', '):'';

// ---- Photos d'un article : toutes gardées, une principale
const vuesDe=p=>Array.isArray(p.vues)?p.vues:[];
async function pixels(b){const im=await createImageBitmap(b),c=el('canvas',{width:16,height:16}),x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,16,16);x.drawImage(im,0,0,16,16);const d=x.getImageData(0,0,16,16).data;return[...d].filter((_,i)=>i%4<3)}
const pareil=(a,b)=>a.reduce((t,v,i)=>t+Math.abs(v-b[i]),0)/a.length<2.5;
async function photos(u,deja=[]){ // photos lues chez la boutique, sans les doublons
  const a=await QG.article(u),l=[],px=[...deja];
  for(const x of a.photos||[])try{const b=await O().shrink(await(await fetch(x)).blob()),p=await pixels(b);if(!px.some(q=>pareil(p,q))){px.push(p);l.push(b)}}catch{}
  return{a,l}
}
const reduit=async b=>{const im=await createImageBitmap(b),k=Math.min(1,640/Math.max(im.width,im.height)),c=el('canvas',{width:Math.round(im.width*k),height:Math.round(im.height*k)});c.getContext('2d').drawImage(im,0,0,c.width,c.height);return new Promise((y,n)=>c.toBlob(b=>b?y(b):n(Error('photo illisible')),'image/jpeg',.8))};
const net=(t,n=120)=>String(t||'').replace(/[\s"<>{}]+/g,' ').trim().slice(0,n);
async function trie(l,nom){ // la meilleure photo, et celles qui montrent autre chose
  if(l.length<2)return{k:0,l};
  const r=await O().sample.json(`Voici ${l.length} photos tirées de la même fiche produit${nom?' (« '+net(nom)+' »)':''}, numérotées à partir de 1 dans l'ordre. 1) Laquelle convient le mieux pour montrer l'article seul, de face, entier, sur fond uni, sans mannequin ? Pour des chaussures, préfère la paire de trois quarts. S'il n'y a que des photos portées : de face, le vêtement entier, bras le long du corps, jamais les bras croisés ni le vêtement coupé ou caché par un autre. Évite les détails, les vues de dos et les photos de plusieurs articles. 2) Lesquelles montrent un autre article, un autre coloris, un logo ou un tableau de tailles ? Garde les vues de dos, les détails et l'article porté. Réponds uniquement en JSON : {"photo":1,"autres":[]}`,{images:await Promise.all(l.map(reduit))}).catch(e=>{if(e?.code==='rate_limited'||e?.code==='not_granted')throw e;return null});
  const best=l[r?.photo-1]||l[0],hors=new Set((Array.isArray(r?.autres)?r.autres:[]).map(n=>l[n-1]));hors.delete(best);const g=l.filter(b=>!hors.has(b));return{k:g.indexOf(best),l:g}
}
async function article(u){
  const h=new URL(u).hostname.replace(/^www\./,''),B=O().bilan;let r;try{r=await photos(u)}catch(e){B.push(h+' : '+(e?.message||'lecture impossible')+". Ajoute la photo depuis la fiche du vêtement.");return false}
  if(!r.l.length){B.push(h+" : pas de photo trouvée. Ajoute-la depuis la fiche du vêtement.");return false}
  const{a}=r,{k,l}=await trie(r.l,a.nom),co=/^[\p{L} ,'\/-]{3,40}$/u.test(a.couleur||'')?net(a.couleur,40):'';
  const t=await O().tag(l[k],u+(a.nom?' (nom donné par la boutique : '+net(a.nom)+')':''),'',co),ids=[];
  for(const b of l)ids.push((await O().envoie(b)).id);
  await db.doc('pieces/'+O().uid()).set({photo:ids[k],vues:ids.map(id=>({id})),lien:u,dispo:true,cree:Date.now(),aphoto:true,...t,...(a.marque?{marque:net(a.marque,40)}:{})});return true
}
let vueG=null;
function galerie(p){
  const v=vuesDe(p);vueG=null;$('pgal').hidden=!p.photo;$('pvl').hidden=!(QG.article&&/^https?:/.test(p.lien||'')&&v.length<2);$('pgb').hidden=true;$('pgm').textContent='';
  $('pgl').replaceChildren(...(v.length?v:p.photo?[{id:p.photo}]:[]).map((x,i,l)=>{const b=el('button',{type:'button',ariaLabel:`Photo ${i+1} sur ${l.length}${x.id===p.photo?', principale':''}`},el('img',{src:url(x.id),alt:'',loading:'lazy'}));b.setAttribute('aria-pressed',x.id===p.photo);
    b.onclick=()=>{vueG=x.id===p.photo?null:x;for(const o of $('pgl').children)o.classList.toggle('vu',o===b);$('pgb').hidden=!vueG;if(vueG){$('ph').src=url(x.id);$('ph').classList.add('grand')}else{$('ph').classList.remove('grand');O().showBg(p)}};return b}),el('button',{type:'button',className:'ajout',ariaLabel:'Ajouter une autre photo',textContent:'+',onclick:()=>$('pgf').click()}))
}
const occupeG=async(t,f)=>{const p=O().edit,L=x=>{if(O().edit===p)$('pgm').textContent=x};L(t);try{const m=await f(p);if(O().edit===p){$('ph').classList.remove('grand');O().showBg(p);galerie(p);L(m||'')}}catch(e){L(note(e))}};
// Chaque vue garde son détourage : on peut revenir à une photo déjà retouchée
const range=p=>(vuesDe(p).length?vuesDe(p):[{id:p.photo}]).map(x=>x.id===p.photo?{id:x.id,coupe:p.coupe??null,boite:p.boite??null,mes:p.mes??null}:x);
$('pgp').onclick=()=>{const x=vueG;if(x)occupeG('Un instant…',async p=>{const v={vues:range(p),photo:x.id,coupe:x.coupe??null,boite:x.boite??null,mes:x.mes??null,fond:false,seule:false};await pousse(p.id,v);Object.assign(p,v);O().drawLook(true);O().cutAll();return'Photo principale changée.'})};
$('pgx').onclick=()=>{const x=vueG;if(x)occupeG('Un instant…',async p=>{const v={vues:range(p).filter(y=>y.id!==x.id)};await pousse(p.id,v);Object.assign(p,v);for(const i of[x.id,x.coupe])if(i)O().assets.delete(i).catch(()=>{});return'Photo retirée.'})};
$('pgf').onchange=e=>{const f=[...e.target.files].slice(0,10);e.target.value='';if(f.length)occupeG('Envoi…',async p=>{const v={vues:range(p)};for(const x of f)v.vues.push({id:(await O().envoie(await O().shrink(x))).id});await pousse(p.id,v);Object.assign(p,v)})};
$('pvl').onclick=()=>occupeG('Je lis la page de la boutique…',async p=>{
  const deja=[await pixels(await O().getBlob(p.photo))],{a,l}=await photos(p.lien,deja);if(!l.length)return"Pas d'autre photo sur cette page.";
  const g=O().sample?(await trie(l,a.nom)).l:l,v={vues:range(p)};for(const b of g)v.vues.push({id:(await O().envoie(b)).id});await pousse(p.id,v);Object.assign(p,v);return`${g.length} photo${g.length>1?'s':''} ajoutée${g.length>1?'s':''}.`});
const aEffacer=p=>vuesDe(p).flatMap(x=>[x.id,x.coupe]).filter(Boolean),remplace=(p,vieux,neuf)=>vuesDe(p).length?{vues:p.vues.map(x=>x.id===vieux?{id:neuf}:x)}:{};

// ---- Style, lieu et température
const IC={'Tous les jours':'M8.500 4 4 6.500 5.500 11 8 10v10h8V10l2.500 1L20 6.500 15.500 4a3.600 3.600 0 0 1-7 0Z','Travail':'M4 8h16v11H4zM9 8V5h6v3M4 13h16','Sortie':'M5 5h14l-7 8zM12 13v7M8 20h8M8.500 9h7','Classe':'M3 8l9 4-9 4zM21 8l-9 4 9 4zM10.500 10.500h3v3h-3z','Sport':'M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10',
 'Dehors':'M12 3 6 11h3l-4 6h14l-4-6h3zM12 17v4','Les deux':'M4 20V4h9v16zM10 12h.01M16 8l4 4-4 4M15 12h5','Dedans':'M4 11 12 4l8 7M6 10v10h12V10M10 20v-6h4v6'};
const FLOCON='M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500',SOLEIL='<circle cx="12" cy="12" r="4"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>';
const motDe=d=>d<8?'Froid':d<16?'Frais':d<23?'Doux':'Chaud',MILIEU={Froid:3,Frais:12,Doux:19,Chaud:27};
const CIEL={rainy:'pluie',pouring:'forte pluie','lightning-rainy':'orage et pluie',lightning:'orage',snowy:'neige','snowy-rainy':'neige fondue',hail:'grêle',windy:'vent','windy-variant':'vent',fog:'brouillard',cloudy:'nuages',partlycloudy:'éclaircies',sunny:'soleil','clear-night':'ciel clair'};
let meteo=null,main=false;
function poseTemps(d,aLaMain){main=aLaMain;$('tdeg').value=d;const m=motDe(d);const r=[...document.querySelectorAll('input[name=temp]')].find(r=>r.value===m);if(r)r.checked=true;
  $('tval').textContent=d+' °C';$('tmot').textContent=m;$('tdeg').setAttribute('aria-valuetext',`${d} degrés, ${m.toLowerCase()}`);$('tsrc').textContent=!main&&meteo?'chez toi maintenant'+(CIEL[meteo.ciel]?', '+CIEL[meteo.ciel]:''):'';$('tre').hidden=!main||!meteo;$('therm').style.setProperty('--p',(d+10)/50)}
const metMeteo=()=>meteo&&poseTemps(Math.max(-10,Math.min(40,meteo.degre)),false);
const litMeteo=()=>QG.meteo?.().then(m=>{if(!Number.isFinite(m?.degre))return;meteo=m;if(!main)metMeteo()}).catch(()=>{});
function pret(){
  for(const z of['occ','gocc','lieu']){$(z).classList.add('ico');for(const l of $(z).querySelectorAll('label')){const i=IC[l.querySelector('input').value];if(i)l.querySelector('input').after(ic(i))}}
  const t=$('temp');t.classList.add('regle');t.querySelector('.bulles').hidden=true;
  t.append(el('div',{id:'therm'},ic(FLOCON),el('div',{},el('input',{type:'range',id:'tdeg',min:-10,max:40,step:1,ariaLabel:'Température dehors'}),el('div',{className:'grad',ariaHidden:'true'},...[-10,0,10,20,30,40].map(n=>el('span',{textContent:n+'°'})))),ic(SOLEIL)),el('p',{className:'tinfo'},el('b',{id:'tval'}),el('span',{id:'tmot'}),el('span',{id:'tsrc',className:'soft'}),el('button',{type:'button',id:'tre',className:'lien',textContent:'Reprendre la météo',hidden:true})));
  $('tdeg').oninput=()=>poseTemps(+$('tdeg').value,true);$('tre').onclick=metMeteo;poseTemps(12,false);litMeteo();setInterval(()=>{if(!document.hidden)litMeteo()},18e5)
}
const temps=v=>{if(MILIEU[v]!=null)poseTemps(meteo&&motDe(meteo.degre)===v?meteo.degre:MILIEU[v],true)};
const meteoTexte=()=>`, environ ${$('tdeg').value} °C`+(!main&&/rain|pour|snow|hail|lightning/.test(meteo?.ciel||'')?`, et en ce moment : ${CIEL[meteo.ciel]}. Tiens-en compte pour les chaussures et la veste`:'');

// ---- Décors : dessins de 600 x 1000, sol à partir de 800
const R=(x,y,w,h,c,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${s}/>`,C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const sol=(c,l)=>R(0,800,600,200,c)+R(0,800,600,9,l);
const arbre=(x,y,k,a,b)=>R(x-5*k,y-150*k,10*k,150*k,'#6b4a36')+C(x,y-190*k,72*k,a)+C(x+38*k,y-140*k,48*k,b);
const SCENES={
 rue:['Rue',()=>'<linearGradient id="sa" x2="0" y2="1"><stop stop-color="#f3c9a0"/><stop offset="1" stop-color="#f7e6d2"/></linearGradient>'+R(0,0,600,1000,'url(#sa)')+[[-20,240,170,'#d9a988'],[150,330,130,'#e3bd9d'],[280,280,150,'#cf9c80'],[430,200,190,'#dcae8c']].map(([x,y,w,c],n)=>R(x,y,w,600,c)+Array.from({length:Math.floor((w-24)/46)*7},(_,k)=>{const m=Math.floor((w-24)/46);return R(x+18+k%m*46,y+34+Math.floor(k/m)*78,26,46,['#fff3da','#8fa3ad','#a9bac1'][(k*5+n*3+(k>>2))%3])}).join('')).join('')+sol('#b7a99c','#9c8d80')+R(58,430,7,380,'#4b4a4c')+C(61,420,20,'#fff0cf')+arbre(510,806,1,'#6f8f63','#809f70')],
 bureau:['Bureau',()=>R(0,0,600,1000,'#d5dde0')+R(40,230,520,370,'#eef6f8')+R(40,230,520,370,'#b9d4de',' opacity=".7"')+[90,170,260,350,430,500].map((x,i)=>R(x,600-[150,230,120,260,180,210][i],58,[150,230,120,260,180,210][i],i%2?'#9db7c3':'#8ca9b7')).join('')+[210,384].map(x=>R(x,230,7,370,'#fff')).join('')+R(40,408,520,6,'#fff')+sol('#a98f78','#8d7560')+R(-20,650,190,14,'#7b5a44')+R(0,664,10,146,'#5f4636')+R(148,664,10,146,'#5f4636')+R(38,574,92,62,'#27343b')+R(78,636,12,14,'#27343b')+R(500,740,60,70,'#e9e2d8')+[[-34,-60],[0,-86],[34,-58],[-16,-74],[18,-72]].map(([a,b])=>`<path d="M530 742Q${530+a*.3} ${742+b*.8} ${530+a*1.5} ${742+b*1.6}" stroke="#5c8465" stroke-width="13" stroke-linecap="round" fill="none"/>`).join('')],
 resto:['Restaurant',()=>'<radialGradient id="sb"><stop stop-color="#ffd99a"/><stop offset="1" stop-color="#ffd99a" stop-opacity="0"/></radialGradient>'+R(0,0,600,1000,'#5a3844')+sol('#7d5240','#3a222c')+R(30,320,180,290,'#2b4152')+R(116,320,8,290,'#7a5058')+R(30,462,180,8,'#7a5058')+[430,550].map((y,n)=>R(390,y,190,12,'#9a6a50')+[['#6f8f63',62],['#b4564a',74],['#d9a25c',58],['#4f6f83',70],['#d8c3a0',64]].map(([c,h],i)=>R(404+i*34,y-h+n*4,16,h-n*4,c,' rx="5"')).join('')).join('')+[[120,250],[300,200],[480,260]].map(([x,y])=>R(x-1,0,3,y,'#2b1822')+C(x,y+16,105,'url(#sb)').replace('/>',' opacity=".5"/>')+C(x,y+16,17,'#ffe7bd')).join('')],
 nature:['Nature',()=>'<linearGradient id="sc" x2="0" y2="1"><stop stop-color="#a9d3e6"/><stop offset="1" stop-color="#e9f3ea"/></linearGradient>'+R(0,0,600,1000,'url(#sc)')+C(470,330,44,'#fff3c4')+'<path d="M0 620 130 440 250 600 380 410 600 640V820H0Z" fill="#8fb0b3"/><path d="M0 700Q150 590 320 690T600 660V820H0Z" fill="#84a878"/>'+R(0,790,600,210,'#7a9c62')+'<path d="M230 1000Q260 880 300 800H330Q380 880 420 1000Z" fill="#d6c19a"/>'+arbre(80,830,1.2,'#557b53','#6b9162')+arbre(520,810,.9,'#5f8757','#79a06b')],
 soiree:['Soirée',()=>'<linearGradient id="sd" x2="0" y2="1"><stop stop-color="#1c2748"/><stop offset="1" stop-color="#574a72"/></linearGradient>'+R(0,0,600,1000,'url(#sd)')+[[70,300,130,260],[230,360,100,200],[360,280,150,280]].map(([x,y,w,h])=>R(x,y+240,w,h,'#2a2f52')).join('')+Array.from({length:42},(_,i)=>C((i*137)%600,300+(i*89)%330,3+i%4,['#ffd58a','#ffb3a0','#a9c8ff'][i%3]).replace('/>',' opacity=".7"/>')).join('')+`<path d="M0 270Q150 350 300 280T600 260" stroke="#141a33" stroke-width="3" fill="none"/>`+Array.from({length:11},(_,i)=>C(i*60,270+38*Math.sin(i*60/300*Math.PI)*(i<6?1:-.3)+14,9,'#ffe3a3')).join('')+sol('#4a4166','#31294b')+R(0,700,600,8,'#c9b98e')+Array.from({length:13},(_,i)=>R(i*50,700,5,104,'#c9b98e')).join('')],
 maison:['Maison',()=>R(0,0,600,1000,'#dfd3c3')+R(60,280,170,220,'#f8f4ec')+R(74,294,142,192,'#a8c6d2')+R(141,294,8,192,'#f8f4ec')+R(74,386,142,8,'#f8f4ec')+R(420,320,110,140,'#8a6a50')+R(430,330,90,120,'#e8c9a4')+C(475,385,26,'#c9785a')+sol('#b18a68','#8f6c4e')+'<rect x="-40" y="640" width="250" height="110" rx="24" fill="#6f8790"/><rect x="-40" y="710" width="280" height="80" rx="22" fill="#7f98a1"/>'+R(4,786,12,24,'#4c3a2e')+R(212,786,12,24,'#4c3a2e')+R(528,560,8,250,'#5a4636')+'<path d="M486 570 506 500h52l20 70Z" fill="#fbe7bd"/><ellipse cx="330" cy="900" rx="250" ry="44" fill="#c9b79c"/>']};
const AUTO={'Tous les jours':'rue',Travail:'bureau',Sortie:'resto',Classe:'soiree',Sport:'nature'};
const dessin=k=>{const d=el('div',{className:'decor'}),f=decors.photos.find(p=>p.id===k);if(f)d.append(el('img',{src:url(f.id),alt:''}));else{const u='s'+Math.random().toString(36).slice(2,7);d.innerHTML=`<svg viewBox="0 0 600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENES[k][1]().replace(/id="s/g,`id="${u}`).replace(/url\(#s/g,`url(#${u}`)}</svg>`}return d};
const autoDe=c=>{const o=O().OCC.find(o=>(c.ctx||'').startsWith(o)),f=o&&decors.photos.find(p=>p.pour===o);return f?f.id:/intérieur/.test(c.ctx||'')&&o==='Tous les jours'?'maison':AUTO[o]||'rue'};
const decorDe=c=>c.decor==='aucun'?'':c.decor&&(SCENES[c.decor]||decors.photos.some(p=>p.id===c.decor))?c.decor:autoDe(c);
let ouv=null;
function scene(z,c){ // appelé après le dessin d'un look
  z.classList.remove('scene');z.querySelectorAll('.decor,.outils').forEach(e=>e.remove());if(!c)return;const k=decorDe(c);if(k){z.classList.add('scene');z.prepend(dessin(k))}
  if(z.id==='fit')z.append(el('div',{className:'outils'},el('button',{type:'button',textContent:'Décor',onclick:()=>ouvreDecor(c)}),el('button',{type:'button',textContent:'Ma tête',onclick:ouvreTete})))
}
function ouvreDecor(c){ouv=c;$('dcm').textContent='';$('dcs').replaceChildren(el('option',{value:'',textContent:'Aucun style, je la choisis à la main'}),...O().OCC.map(v=>el('option',{value:v,textContent:v})));listeDecor();$('ddc').showModal()}
function listeDecor(){
  const c=ouv.decor||'',l=[['','Automatique'],['aucun','Aucun'],...Object.entries(SCENES).map(([k,v])=>[k,v[0]]),...decors.photos.map((p,i)=>[p.id,'Ma photo '+(i+1)])];
  $('dcl').replaceChildren(...l.map(([k,t])=>{const b=el('button',{type:'button'},k===''?dessin(autoDe(ouv)):k==='aucun'?el('div',{className:'decor'}):dessin(k),el('span',{textContent:t}));b.setAttribute('aria-pressed',c===k);b.onclick=()=>choisit(k);return b}));
  const f=decors.photos.find(p=>p.id===c);$('dcp').hidden=!f;if(f)$('dcs').value=f.pour||''
}
async function choisit(k){ouv.decor=k;listeDecor();O().drawLook(true);if(O().looks.some(l=>l.id===ouv.id))await db.doc('looks/'+ouv.id).update({decor:k}).catch(e=>{$('dcm').textContent=note(e)})}
const gardeDecors=v=>db.doc('reglages/decors').set(v).then(()=>{decors=v});
$('dca').onclick=()=>$('dcf').click();$('dcf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('dcm').textContent='';$('dca').disabled=true;try{const a=await O().envoie(await O().shrink(f));await gardeDecors({photos:[...decors.photos,{id:a.id,pour:''}]});await choisit(a.id)}catch(x){$('dcm').textContent=note(x)}$('dca').disabled=false};
$('dcs').onchange=()=>{const v=$('dcs').value,k=ouv.decor;gardeDecors({photos:decors.photos.map(p=>p.id===k?{...p,pour:v}:v&&p.pour===v?{...p,pour:''}:p)}).catch(e=>{$('dcm').textContent=note(e)})};
$('dcx').onclick=()=>O().twice($('dcx'),async()=>{const k=ouv.decor;await gardeDecors({photos:decors.photos.filter(p=>p.id!==k)});O().assets.delete(k).catch(()=>{});await choisit('')});

// ---- Tête. Repères en fraction de l'image : cx, cy = bas du cou, hw = demi-largeur du cou, r = largeur/hauteur ; t = taille
const HAUT=33,tete=()=>tetes.liste.find(t=>t.id===tetes.active);
function col(p){ // où finit le cou dans la photo du vêtement, en fraction de sa hauteur
  const t=(p.nom||'')+' '+(p.notes||''),k=p.col||(/capuche|hood/i.test(t)?'capuche':p.cat==='veste'||/col (montant|roul|haut|chemin|mao|zip)|roulé|zipp|chemis|polo|blazer/i.test(t)?'derriere':'devant');
  // Encolure vide, vêtement photographié porté : le cou passe derrière et remplit le creux
  if(!p.col&&p.mes?.c)return{devant:false,y:p.coly??p.mes.c+.035,x:p.mes.cx};
  return{devant:k!=='derriere',y:p.coly??(k==='capuche'?.27:k==='derriere'?.05:p.cat==='robe'?.06:.105)}
}
function poseTete(p,t=tete()){
  if(!t||!p||!O().cutout(p))return null;
  const c=col(p),ch=QG.coupe.charte(p),H=ch||(/capuche|hood/i.test((p.nom||'')+' '+(p.notes||''))?92:p.cat==='robe'?128:70),ax=c.x!=null&&ch?(c.x-(p.mes.x??.5))*ch*p.mes.r:0,h=HAUT*t.t/t.cy,w=h*t.r,u=n=>`calc(var(--u)*${n.toFixed(2)})`;
  const im=z=>{const i=el('img',{src:url(t.img),alt:''});i.style.cssText=`height:${u(h)};width:${u(w)};left:${u((t.dx||0)+ax-t.cx*w)};top:${u(t.dy||0)};z-index:${z}`;return i},d=el('div',{className:'tete'},im(c.devant?3:0));
  // Col montant : le cou passe derrière, les cheveux longs restent devant
  if(!c.devant&&t.cy<.93){const f=im(3),P=n=>(Math.max(0,Math.min(1,n))*100).toFixed(1)+'%',m=P(t.cy-t.hw*t.r*.9),a=P(t.cx-t.hw),b=P(t.cx+t.hw);f.style.clipPath=`polygon(0 ${m},${a} ${m},${a} 100%,${b} 100%,${b} ${m},100% ${m},100% 100%,0 100%)`;d.append(f)}
  d.style.height=u(HAUT*t.t);d.style.marginBottom=u(-c.y*H);return d
}
const gardeTetes=v=>db.doc('reglages/tetes').set(v).then(()=>{tetes=v});
const essai=()=>{const c=O().cur;if(c)return c.ids;const g=x=>O().pieces.find(p=>p.cat===x&&p.photo&&O().cutout(p)&&!vente(p));return[g('pull')||g('haut')||{cat:'pull',nom:'',teinte:'#d9dccf'},g('bas')||{cat:'bas',nom:'',teinte:'#3c5878'},g('chaussures')].filter(Boolean)};
function ouvreTete(){$('tem').textContent='';dessineTete();if(!$('dte').open)$('dte').showModal()}
const curseurs=t=>{$('tes').value=t.t;$('tey').value=t.dy||0;$('tex').value=t.dx||0},apercu=()=>$('tep').replaceChildren(O().outfit(essai()));
function dessineTete(){
  const a=tete(),b=(t,k)=>{const x=el('button',{type:'button'},t?el('img',{src:url(t.img),alt:''}):el('span',{className:'rien'}),el('span',{textContent:t?t.nom:'Aucune'}));x.setAttribute('aria-pressed',(tetes.active||'')===k);x.onclick=()=>agitT(()=>gardeTetes({...tetes,active:k}));return x};
  $('tel').replaceChildren(b(null,''),...tetes.liste.map(t=>b(t,t.id)));$('ter').hidden=!a;if(a){curseurs(a);$('teb').hidden=!a.src;apercu()}
}
const agitT=async f=>{$('tem').textContent='';try{await f();dessineTete();O().redessine()}catch(e){$('tem').textContent=note(e)}};
for(const[i,k]of[['tes','t'],['tey','dy'],['tex','dx']]){$(i).oninput=()=>{const t=tete();if(t){t[k]=+$(i).value;apercu()}};$(i).onchange=()=>{const t=tete();if(t)agitT(()=>gardeTetes({...tetes,liste:tetes.liste.map(x=>x.id===t.id?{...t}:x)}))}}
$('ted').onclick=()=>O().twice($('ted'),()=>agitT(async()=>{const t=tete(),l=tetes.liste.filter(x=>x!==t);await gardeTetes({active:l[0]?.id||'',liste:l});for(const i of[t.img,t.src])if(i)O().assets.delete(i).catch(()=>{})}));
$('tea').onclick=()=>$('tef').click();
// Atelier : 1. cadrer, 2. régler le cou et retoucher
let A=null;const cv=(w,h)=>{const c=el('canvas',{width:Math.max(1,Math.round(w)),height:Math.max(1,Math.round(h))});return[c,c.getContext('2d',{willReadFrequently:true})]},EC=$('edc'),EX=EC.getContext('2d');
$('tef').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('tem').textContent='';try{const im=await createImageBitmap(f);const k=Math.max(720/im.width,900/im.height);A={etape:1,im,min:Math.min(720/im.width,900/im.height),k,x:(720-im.width*k)/2,y:0};atelier()}catch{$('tem').textContent='Photo illisible. Essaie en JPEG ou en PNG.'}};
function atelier(){
  const un=A.etape===1;$('edt').textContent=un?'Cadre ta tête':'Règle la découpe';$('edh').textContent=un?"Fais glisser la photo et zoome : du haut des cheveux jusqu'au bas du cou.":A.cou?'Fais glisser la courbe sur le bas du cou. Puis « Remettre » rattrape des cheveux, « Enlever » efface ce qui dépasse.':'Peins pour remettre ou enlever.';
  $('edo').hidden=un;$('edk').textContent=un?'Découper':'Utiliser cette tête';$('edm').textContent='';EC.width=un?720:A.c.width;EC.height=un?900:A.c.height;if(un)curseur('Zoom',0,100,Math.log(A.k/A.min)/Math.log(12)*100);else outil(A.cou?'cou':'plus');peint();if(!$('ded').open)$('ded').showModal();$('ded').scrollTop=0
}
function curseur(t,min,max,v){$('edl').textContent=t;Object.assign($('eds'),{min,max,step:1});$('eds').value=v}
function outil(o){A.o=o;for(const b of $('edo').querySelectorAll('[data-o]')){b.setAttribute('aria-pressed',b.dataset.o===o);if(b.dataset.o==='cou')b.hidden=!A.cou}if(o==='cou')curseur('Largeur du cou',5,45,A.cou.hw*100);else curseur('Taille du pinceau',4,60,A.pin||=20);peint()}
$('edo').onclick=e=>{const o=e.target.dataset.o;if(o)outil(o)};
$('eds').oninput=()=>{const v=+$('eds').value;if(A.etape===1){const k=A.min*12**(v/100),q=k/A.k;A.x=360-(360-A.x)*q;A.y=450-(450-A.y)*q;A.k=k}else if(A.o==='cou')A.cou.hw=v/100;else A.pin=v;peint()};
const arcCou=(x,w,h)=>{const{cx,cy,hw}=A.cou,X=cx*w,L=hw*w,Y=cy*h,H=Y-L*.9;x.beginPath();x.moveTo(X-L,H);x.quadraticCurveTo(X,2*Y-H,X+L,H);return H};
function masque(){ // ce qui est gardé : découpe au-dessus du cou, plus et moins peints
  const[w,h]=[A.c.width,A.c.height],[c,x]=cv(w,h);x.drawImage(A.mc,0,0);
  if(A.cou){x.globalCompositeOperation='destination-out';const H=arcCou(x,w,h);x.lineTo(w+5,H);x.lineTo(w+5,h+5);x.lineTo(-5,h+5);x.lineTo(-5,H);x.closePath();x.fill()}
  x.globalCompositeOperation='source-over';x.drawImage(A.plus[0],0,0);x.globalCompositeOperation='destination-out';x.drawImage(A.moins[0],0,0);return c
}
const decoupe=()=>{const[c,x]=cv(A.c.width,A.c.height);x.drawImage(A.c,0,0);x.globalCompositeOperation='destination-in';x.drawImage(masque(),0,0);return c};
function peint(){
  const w=EC.width,h=EC.height;EX.globalAlpha=1;EX.fillStyle='#7fa3b0';EX.fillRect(0,0,w,h);
  if(A.etape===1){EX.drawImage(A.im,A.x,A.y,A.im.width*A.k,A.im.height*A.k);EX.strokeStyle='#5fdcff';EX.lineWidth=3;EX.setLineDash([12,10]);EX.beginPath();EX.ellipse(360,400,215,290,0,0,7);EX.stroke();EX.setLineDash([]);return}
  EX.globalAlpha=.3;EX.drawImage(A.c,0,0);EX.globalAlpha=1;EX.drawImage(decoupe(),0,0);$('edu').disabled=!A.undo.length;
  if(A.cou&&A.o==='cou'){EX.strokeStyle='#04141c';EX.lineWidth=w/90;arcCou(EX,w,h);EX.stroke();EX.strokeStyle='#ffb657';EX.lineWidth=w/160;arcCou(EX,w,h);EX.stroke();EX.fillStyle='#ffb657';EX.beginPath();EX.arc(A.cou.cx*w,A.cou.cy*h,w/50,0,7);EX.fill()}
}
const pos=e=>{const b=EC.getBoundingClientRect(),k=EC.width/b.width;return[(e.clientX-b.left)*k,(e.clientY-b.top)*k]};
const trait=(a,b)=>{const L=A.pin/500*EC.width;for(const[k,op]of[[A.o,'source-over'],[A.o==='plus'?'moins':'plus','destination-out']]){const x=A[k][1];x.globalCompositeOperation=op;x.lineCap='round';x.lineWidth=L;x.beginPath();x.moveTo(...a);x.lineTo(b[0]+.01,b[1]);x.stroke()}};
const memoire=()=>['plus','moins'].map(k=>A[k][1].getImageData(0,0,A.c.width,A.c.height));
EC.onpointerdown=e=>{e.preventDefault();EC.setPointerCapture(e.pointerId);A.p=pos(e);if(A.etape===2&&A.o!=='cou'){A.undo.push(memoire());if(A.undo.length>8)A.undo.shift();trait(A.p,A.p);peint()}};
EC.onpointermove=e=>{if(!A?.p)return;const q=pos(e),[dx,dy]=[q[0]-A.p[0],q[1]-A.p[1]];if(A.etape===1){A.x+=dx;A.y+=dy}else if(A.o==='cou'){A.cou.cx=Math.min(.95,Math.max(.05,A.cou.cx+dx/EC.width));A.cou.cy=Math.min(1,Math.max(.2,A.cou.cy+dy/EC.height))}else trait(A.p,q);A.p=q;peint()};
EC.onpointerup=EC.onpointercancel=()=>{if(A)A.p=null};
$('edu').onclick=()=>{const u=A.undo.pop();if(u){A.plus[1].putImageData(u[0],0,0);A.moins[1].putImageData(u[1],0,0);peint()}};
// Le cou est l'endroit le plus étroit sous le visage
function trouveCou(mc){
  const w=mc.width,h=mc.height,d=mc.getContext('2d').getImageData(0,0,w,h).data,L=[];for(let y=0;y<h;y+=2){let a=-1,b=-1;for(let x=0;x<w;x+=2)if(d[(y*w+x)*4+3]>127){if(a<0)a=x;b=x}L.push([a,b,b-a])}
  const haut=L.findIndex(l=>l[2]>w*.05);if(haut<0)return{cx:.5,cy:.85,hw:.16};
  // Largeur de la tête, mesurée avant les épaules ; le cou finit environ 1,6 largeur sous le haut du crâne
  let W=0,m=haut;for(let i=haut;i<L.length&&(i-haut<20||(i-haut)*2<W*.8);i++)if(L[i][2]>W){W=L[i][2];m=i}
  const en=n=>Math.min(L.length-1,haut+Math.round(W*n/2)),cx=(L[m][0]+L[m][1])/2/w;let c=en(1.1);for(let i=c;i<=en(1.75);i++)if(L[i][0]>=0&&L[i][2]<=L[c][2])c=i;
  if(L[c][2]>0&&L[c][2]<W*.75)return{cx:(L[c][0]+L[c][1])/2/w,cy:Math.min(.99,(c*2+L[c][2]*.25)/h),hw:Math.min(.45,L[c][2]*.52/w)};
  return{cx,cy:Math.min(.98,(haut*2+W*1.6)/h),hw:Math.min(.45,W*.34/w)}
}
const couches=c=>({plus:cv(c.width,c.height),moins:cv(c.width,c.height),undo:[]});
async function decouper(){
  const q=Math.min(1/A.k,1.2),[c,x]=cv(720*q,900*q);x.drawImage(A.im,A.x*q,A.y*q,A.im.width*A.k*q,A.im.height*A.k*q);
  const px=x.getImageData(0,0,c.width,c.height).data;let coin=0,nu=0,dans=[Math.max(0,A.x*q),Math.max(0,A.y*q),Math.min(c.width,(A.x+A.im.width*A.k)*q),Math.min(c.height,(A.y+A.im.height*A.k)*q)];
  for(let y=Math.ceil(dans[1]);y<dans[3]-1;y+=4)for(let X=Math.ceil(dans[0]);X<dans[2]-1;X+=4){coin++;if(px[(y*c.width+X)*4+3]<10)nu++}
  let mc;if(nu>coin*.05){[mc]=cv(c.width,c.height);mc.getContext('2d').drawImage(c,0,0)} // déjà découpée : Memoji ou PNG transparent
  else{const[f,y]=cv(c.width,c.height);y.fillStyle='#fff';y.fillRect(0,0,c.width,c.height);y.drawImage(c,0,0);const m=await O().mask(await new Promise(r=>f.toBlob(r,'image/png')),'bas');if(!m)throw Error('je ne distingue pas ta tête du fond. Cadre plus large, ou essaie une autre photo');mc=m.mc}
  A={etape:2,c,mc,cou:trouveCou(mc),...couches(c)};atelier()
}
const blob=(c,t,q)=>new Promise((y,n)=>c.toBlob(b=>b?y(b):n(Error('image impossible à enregistrer')),t,q));
async function enregistre(){
  const c=decoupe(),w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;let x0=w,y0=h,x1=0,y1=0;for(let i=0;i<w*h;i++)if(d[i*4+3]>25){const x=i%w,y=i/w|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  if(x1-x0<20||y1-y0<20)throw Error('il ne reste rien de la photo');const W=x1-x0+1,H=y1-y0+1,[t,x]=cv(W,H);x.drawImage(c,-x0,-y0);
  const n=A.cou||{cx:A.t.nx,cy:A.t.ny,hw:A.t.nw},img=(await O().envoie(await blob(t,'image/webp',.92))).id,src=A.t?.src||(await O().envoie(await blob(A.c,'image/webp',.92))).id;
  const v={id:A.t?.id||img,img,src,boite:[x0,y0],nom:A.t?.nom||'Tête '+(tetes.liste.length+1),r:W/H,cx:(n.cx*w-x0)/W,cy:Math.min(1,Math.max(.2,(n.cy*h-y0)/H)),hw:n.hw*w/W,nx:n.cx,ny:n.cy,nw:n.hw,t:A.t?.t||1,dx:A.t?.dx||0,dy:A.t?.dy||0};
  const vieux=A.t?.img;await gardeTetes({active:v.id,liste:A.t?tetes.liste.map(x=>x.id===v.id?v:x):[...tetes.liste,v]});if(vieux)setTimeout(()=>O().assets.delete(vieux).catch(()=>{}),4000);$('ded').close();A=null;ouvreTete();O().redessine()
}
$('edk').onclick=async()=>{const b=$('edk'),un=A.etape===1;b.disabled=true;b.textContent=un?'Je découpe…':"J'enregistre…";$('edm').textContent='';try{await(un?decouper():enregistre())}catch(e){$('edm').textContent=note(e)}b.disabled=false;if(A)b.textContent=A.etape===1?'Découper':'Utiliser cette tête'};
$('teb').onclick=async()=>{const t=tete();$('tem').textContent='';try{const s=await createImageBitmap(await O().getBlob(t.src)),i=await createImageBitmap(await O().getBlob(t.img)),[c,x]=cv(s.width,s.height),[mc,y]=cv(s.width,s.height);x.drawImage(s,0,0);y.drawImage(i,...t.boite);A={etape:2,t,c,mc,cou:null,...couches(c)};atelier()}catch(e){$('tem').textContent=note(e)}};

$('styleb').before(el('button',{type:'button',id:'teteb',textContent:'Ma tête',style:'flex:none',onclick:ouvreTete}));
$('dox').after(el('button',{type:'button',textContent:'Ma tête',onclick:ouvreTete}));
function branche(d){
  db=d;const suit=(n,f)=>db.doc('reglages/'+n).onSnapshot(s=>{f(s.exists?s.data():null);O().redessine()},()=>{});
  suit('saison',v=>{sais=v||{}});suit('tetes',v=>{if($('ded').open)return;tetes=v?.liste?structuredClone(v):{active:'',liste:[]};if($('dte').open&&!$('ter').matches(':active'))dessineTete()});suit('decors',v=>{decors=v?.photos?v:{photos:[]}})
}
QG.garde={hors,vente,marque,barre,apres,fiche,lit,ventes,etiquette,article,aEffacer,remplace,pret,temps,meteoTexte,scene,poseTete,branche,lieu};
}
