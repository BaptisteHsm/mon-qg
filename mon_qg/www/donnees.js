// Mes données : tout exporter dans un fichier, et le reprendre dans l'application Home Assistant
{
const $=i=>document.getElementById(i),dit=t=>$('dom').textContent=t,use=n=>window.claude?window.claude.use(n).catch(()=>null):Promise.resolve(null);
const url64=b=>new Promise((ok,ko)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=ko;f.readAsDataURL(b)});
const COL=['pieces','looks','reglages','f-livres','f-cave','f-jeux','f-parties'],PH=['photo','coupe','dos','dosc'];
const idOk=s=>/^[A-Za-z0-9][\w.~-]{0,150}$/.test(s)&&!s.includes('..');
async function exporte(){
  const b=$('dox');b.disabled=true;dit('Je rassemble tes données…');
  try{
    const db=await use('db'),moi=await(await use('user'))?.id();if(!db||!moi)throw Error('le stockage est inaccessible');
    const docs={},ids=new Set();
    for(const c of COL)for(const d of(await db.collection(c).get()).docs)docs[c+'/'+d.id]=d.data();
    for(const d of(await db.collection('data/users/'+moi).get()).docs){const{partage,...o}=d.data();if(!partage?.de)docs['proches/'+d.id]=o}
    for(const[k,v]of Object.entries(docs)){if(k.startsWith('pieces/')){PH.forEach(x=>v[x]&&ids.add(v[x]));(v.vues||[]).forEach(x=>[x.id,x.coupe].forEach(i=>i&&ids.add(i)));(v.pvente||[]).forEach(x=>x?.id&&ids.add(x.id))}if(k.startsWith('f-'))for(const x of['couv','quatre','tranche','etiq','face','cote'])if(v[x])ids.add(v[x]);if(k==='reglages/tetes')(v.liste||[]).forEach(t=>[t.img,t.src].forEach(i=>i&&ids.add(i)));if(k==='reglages/decors')(v.photos||[]).forEach(p=>p.id&&ids.add(p.id));if(k==='reglages/souhaits'||k==='reglages/envies')(v.liste||[]).forEach(a=>a?.img&&ids.add(a.img));if(k==='reglages/idees')(v.liste||[]).forEach(i=>(i?.articles||[]).forEach(a=>a?.img&&ids.add(a.img)))}
    const photos={};let n=0,rate=0;
    for(const id of ids){dit(`Photo ${++n} sur ${ids.size}…`);try{const r=await fetch((QG.blob||'_blob/')+encodeURIComponent(id));if(!r.ok)throw 0;photos[id]=await url64(await r.blob())}catch{rate++}}
    const t=new Date(),nom=`mon-qg-${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}.json`,f=new Blob([JSON.stringify({format:'mon-qg',version:1,docs,photos})],{type:'application/json'});
    const nb=c=>Object.keys(docs).filter(k=>k.startsWith(c+'/')).length,bilan=`${nb('proches')} proches, ${nb('pieces')} vêtements, ${nb('looks')} looks, ${nb('f-livres')} livres, ${nb('f-cave')} vins, ${nb('f-jeux')} jeux et ${Object.keys(photos).length} photos`+(rate?`. ${rate} photo${rate>1?'s':''} n'ont pas pu être lues`:'');
    const dl=await use('downloads');
    if(dl){dit('Fichier prêt, accepte l\'enregistrement.');await dl.save({filename:nom,data:f})}
    else if(QG.maison){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nom;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
    else throw Error("l'enregistrement de fichiers n'est pas possible ici, ouvre la page dans un navigateur");
    dit(`Exporté : ${bilan}.`)
  }catch(e){dit(e?.code==='declined'?'Export annulé.':e?.code==='host_unavailable'?"Cette appli ne peut pas enregistrer de fichier. Ouvre la page dans un navigateur, sur ordinateur par exemple.":"L'export n'a pas marché : "+(e?.message||'erreur inconnue')+'.')}
  b.disabled=false
}
async function importe(f){
  const b=$('doi');b.disabled=true;dit('Je lis le fichier…');
  try{
    let o;try{o=JSON.parse(await f.text())}catch{throw Error("ce fichier n'est pas un export de Mon QG")}
    if(o?.format!=='mon-qg'||!o.docs||typeof o.docs!=='object')throw Error("ce fichier n'est pas un export de Mon QG");
    const db=await use('db'),P=Object.entries(o.photos||{}).filter(([id])=>idOk(id)),K=Object.entries(o.docs).filter(([k,v])=>/^(pieces|looks|reglages|proches|f-(?:livres|cave|jeux|parties))\/[\w.~:@+-]+$/.test(k)&&v&&typeof v==='object');
    let n=0;for(const[id,u]of P){dit(`Photo ${++n} sur ${P.length}…`);const m=/^data:(image\/[\w+.-]+);base64,(.*)$/s.exec(u);if(!m)continue;const s=atob(m[2]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);await QG.remet(id,new Blob([a],{type:m[1]}))}
    n=0;for(const[k,v]of K){dit(`Fiche ${++n} sur ${K.length}…`);await db.doc(k.replace(/^proches\//,'data/users/moi/')).set(v)}
    const nb=c=>K.filter(([k])=>k.startsWith(c+'/')).length;dit(`Importé : ${nb('proches')} proches, ${nb('pieces')} vêtements, ${nb('looks')} looks, ${nb('f-livres')} livres, ${nb('f-cave')} vins, ${nb('f-jeux')} jeux et ${P.length} photos.`)
  }catch(e){dit("L'import s'est arrêté : "+(e?.message||'erreur inconnue')+'. Tu peux le relancer, rien ne sera en double.')}
  b.disabled=false
}
$('dox').onclick=exporte;$('doi').hidden=!QG.maison;$('doi').onclick=()=>$('dof').click();$('dof').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)importe(f)};
if(QG.maison){
  const usd=n=>(n>0&&n<.01?'moins de 0,01':Number(n||0).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}))+' $';
  const E=(t,p={},...k)=>{const x=Object.assign(document.createElement(t),p);x.append(...k);return x};
  const montre=e=>{
    $('doc').textContent=(e.nom?`Compte : ${e.nom}. `:'')+(e.claude==='abonnement'?`Claude utilise ton abonnement (modèle ${e.modele}), jamais la clé API payante.`+(e.depense?.maison?` Dépense estimée de la clé API ce mois-ci : ${usd(e.depense?.maison)} pour la maison, dont ${usd(e.depense?.moi)} pour ce compte.`:''):e.claude==='api'?`Claude utilise la clé API de la maison (modèle ${e.modele}). Dépense estimée ce mois-ci : ${usd(e.depense?.maison)} pour la maison, dont ${usd(e.depense?.moi)} pour toi.`:e.principal||e.aChoisir?"Claude n'est pas encore relié : ajoute ton jeton dans l'onglet Configuration de l'application, puis redémarre-la.":`Claude n'est pas relié à ce compte. Un administrateur peut ajouter ton jeton dans la configuration de l'application, avec l'identifiant « ${e.identifiant} ».`);
    if(!$('acces')){const h=location.hostname,ok=/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)||/\.(local|lan|home)$/.test(h),z=E('div',{id:'acces'});
      if(e.direct){const b=E('button',{type:'button',textContent:'Se déconnecter'});b.onclick=()=>QG.quitte().catch(()=>{});z.append(b)}
      else z.append(E('p',{className:'soft'},'Sans le bandeau de Home Assistant, chez toi : ',ok?E('a',{href:`http://${h}:8099/`,target:'_blank',rel:'noopener',textContent:`http://${h}:8099`}):"http://adresse-de-Home-Assistant:8099",'. Ouvre cette adresse, puis ajoute-la à ton écran d\'accueil.'));$('doc').after(z)}
    if(!e.claude&&!e.aChoisir)$('donnees').open=true;
    let z=$('choixp');if(!e.aChoisir){z?.remove();return}if(z)return;
    const m=E('p',{role:'status'}),oui=E('button',{type:'button',className:'main',textContent:"Oui, c'est moi"}),non=E('button',{type:'button',textContent:'Non'});
    z=E('section',{id:'choixp'},E('h2',{textContent:"Es-tu le propriétaire de l'application ?"}),E('p',{textContent:(e.anciennes?'Les données déjà enregistrées et le':'Le')+` jeton Claude principal ${e.anciennes?'seront rattachés':'sera rattaché'} à ce compte${e.nom?' ('+e.nom+')':''}. Les autres comptes auront leurs propres données.`}),E('div',{className:'row'},oui,non),m);
    oui.onclick=async()=>{oui.disabled=non.disabled=true;m.textContent='Un instant…';try{montre(await QG.principal());dit('Ce compte est maintenant le compte principal.')}catch(x){m.textContent="Ça n'a pas marché : "+(x?.message||'erreur inconnue')+'.';oui.disabled=non.disabled=false}};
    non.onclick=()=>z.remove();$('v-home').querySelector('header').after(z)
  };
  $('donnees').addEventListener('toggle',()=>{if($('donnees').open)QG.etat().then(montre).catch(()=>{})});
  QG.etat().then(montre).catch(e=>{$('doc').textContent=e?.message||'';$('donnees').open=true})
}
}
