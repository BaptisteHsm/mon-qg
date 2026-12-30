// Pont entre la page et le serveur de l'application : mêmes fonctions que dans Claude (base, photos, demandes à Claude)
{
const T={'X-QG':'1'},J={...T,'Content-Type':'application/json'},attend=ms=>new Promise(r=>setTimeout(r,ms));
async function api(u,o){let r;try{r=await fetch('api/'+u,{cache:'no-store',...o})}catch{throw{code:'unavailable',message:'Home Assistant ne répond pas'}}
  let j;try{j=await r.json()}catch{throw{code:'unavailable',message:'réponse illisible'}}if(r.status===401&&j.code==='connexion'){location.replace('connexion');throw{code:'connexion',message:'reconnexion en cours'}}if(!r.ok)throw{code:j.code||'unavailable',message:j.message||'erreur '+r.status};return j}
// ---- Base : une copie en mémoire, remise à jour après chaque écriture et toutes les 10 s
const D=new Map(),L=new Set();let rev=0,pret=null;
const snap=p=>({id:p.split('/').pop(),exists:D.has(p),data:()=>D.get(p),metadata:{fromCache:false,hasPendingWrites:false}});
const liste=c=>{const docs=[...D.keys()].filter(p=>p.startsWith(c+'/')&&!p.slice(c.length+1).includes('/')).sort().map(snap);return{docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false,hasPendingWrites:false}}};
function applique(r){
  if(!r.tout&&r.rev<rev)return;const t=new Set();
  if(r.tout){for(const p of D.keys())if(!(p in r.docs)){D.delete(p);t.add(p)}}
  for(const p in r.docs)if(!r.tout||JSON.stringify(D.get(p))!==JSON.stringify(r.docs[p])){D.set(p,r.docs[p]);t.add(p)}
  for(const p of r.partis||[])if(D.delete(p))t.add(p);
  rev=r.rev;if(t.size)for(const l of [...L])if([...t].some(l.voit))l.dit()
}
const lire=()=>api('db?rev='+rev).then(applique);
const ouvre=()=>pret??=(async()=>{for(let i=0;;i++)try{return await lire()}catch(e){if(i===4){pret=null;throw e}await attend(1000*(i+1))}})();
const veille=()=>{if(!document.hidden&&pret)lire().catch(()=>{})};setInterval(veille,10000);document.addEventListener('visibilitychange',veille);
const ecoute=(voit,vue)=>(ok,ko)=>{let vit=true;const l={voit,dit:()=>vit&&ok(vue())};ouvre().then(()=>{if(vit){L.add(l);l.dit()}},e=>vit&&ko?.(e));return()=>{vit=false;L.delete(l)}};
const ecrit=(op,path,data,retire)=>ouvre().then(()=>api('db?rev='+rev,{method:'POST',headers:J,body:JSON.stringify({op,path,data,retire})})).then(applique);
const doc=p=>({id:p.split('/').pop(),path:p,get:()=>ouvre().then(()=>snap(p)),set:d=>{const o=D.get(p);if(!o||!/^(data\/users\/|f-)/.test(p))return ecrit('set',p,d);const c={},r=Object.keys(o).filter(k=>!(k in d)||d[k]===undefined);for(const k in d)if(d[k]!==undefined&&JSON.stringify(d[k])!==JSON.stringify(o[k]))c[k]=d[k];return ecrit('champs',p,c,r)},update:d=>ecrit('update',p,d),delete:()=>ecrit('delete',p),onSnapshot:ecoute(x=>x===p,()=>snap(p))});
const db={doc,collection:c=>({path:c,doc:i=>doc(c+'/'+i),get:()=>ouvre().then(()=>liste(c)),onSnapshot:ecoute(p=>p.startsWith(c+'/'),()=>liste(c))})};
// ---- Photos
const assets={upload:b=>api('photos',{method:'POST',headers:T,body:b}),delete:id=>api('photos/'+encodeURIComponent(id),{method:'DELETE',headers:T})};
// ---- Claude : la demande part, puis on revient chercher la réponse
const b64=b=>new Promise((ok,ko)=>{const f=new FileReader();f.onload=()=>ok(f.result.slice(f.result.indexOf(',')+1));f.onerror=ko;f.readAsDataURL(b)});
async function demande(q,o={},json=false){
  const stop=()=>o.signal?.aborted&&(()=>{throw{code:'cancelled',message:'arrêté'}})();stop();
  const texte=typeof q==='string'?q:q.map(m=>(m.role==='user'?'Lui : ':'Toi : ')+m.content).join('\n\n'),images=await Promise.all([...(o.images?.length!==undefined?o.images:o.images?[o.images]:[])].map(async b=>({type:b.type,data:await b64(b)})));stop();
  const{id}=await api('claude',{method:'POST',headers:J,body:JSON.stringify({texte,images,web:!!o.webSearch,json})});
  const arret=()=>api('claude/'+id,{method:'DELETE',headers:T}).catch(()=>{});o.signal?.addEventListener('abort',arret,{once:true});
  try{for(let rate=0;;){
    await attend(1200);if(o.signal?.aborted)throw{code:'cancelled',message:'arrêté'};
    let r;try{r=await api('claude/'+id);rate=0}catch(e){if(e.code!=='unavailable'||++rate>8)throw e;continue}
    if(r.fini){if(r.erreur)throw r.erreur;o.onText?.({text:r.resultat.text,delta:r.resultat.text});return r.resultat}
  }}finally{o.signal?.removeEventListener('abort',arret)}
}
const sample=(q,o)=>demande(q,o);
sample.json=async(q,o)=>{const{text}=await demande(q,o,true),e=t=>{try{return{v:JSON.parse(t)}}catch{}},f=/```(?:json)?\s*([\s\S]*?)```/.exec(text),a=text.search(/[[{]/),z=Math.max(text.lastIndexOf('}'),text.lastIndexOf(']')),r=e(text)||(f&&e(f[1]))||(a>=0&&e(text.slice(a,z+1)));if(!r)throw{code:'invalid_json',message:'réponse illisible',text};return r.v};
sample.limits=async()=>({maxPromptBytes:262144,webSearch:{maxSearches:5},images:{maxCount:10,maxInputBytes:2e7,mediaTypes:['image/jpeg','image/png','image/webp','image/gif']}});
const user={id:async()=>'moi',isOwner:async()=>true,canEdit:async()=>true};
window.claude={use:async n=>({db,assets,sample,user})[n]||null};
Object.assign(QG,{maison:true,rappels:{tels:()=>api('telephones'),widgets:()=>api('rappels/widgets',{method:'POST',headers:T}),essai:()=>api('rappels/essai',{method:'POST',headers:T})},couverture:o=>api('couverture',{method:'POST',headers:J,body:JSON.stringify(o)}),livre:o=>api('livre',{method:'POST',headers:J,body:JSON.stringify(o)}),photoMaison:b=>api('photos?foyer=1',{method:'POST',headers:T,body:b}),blob:'_blob/',etat:()=>api('etat'),quitte:()=>api('deconnexion',{method:'POST',headers:T}).then(()=>location.replace('connexion')),personnes:()=>api('personnes'),calendriers:()=>api('calendriers'),evenements:id=>api('calendriers/'+id),partage:(fiche,avec)=>api('partage?rev='+rev,{method:'POST',headers:J,body:JSON.stringify({fiche,avec})}).then(applique),principal:()=>api('principal',{method:'POST',headers:T}).then(async e=>{await lire();return e}),limite:e=>e?.acces==='abonnement'?"La limite de ton abonnement Claude est atteinte pour le moment. Elle se libère toute seule, réessaie plus tard. La clé payante n'a pas été utilisée.":"La clé API n'a plus de crédit ou sa limite est atteinte.",meteo:()=>api('meteo'),vetement:b=>QG.calcul('vetement',b),silhouette:async b=>new Float32Array((await QG.calcul('silhouette',b)).buffer),calcul:async(nom,b)=>{const r=await fetch('api/'+nom,{method:'POST',headers:T,body:b});if(!r.ok)throw(await r.json().catch(()=>null))||{code:'unavailable',message:'découpe indisponible'};return new Uint8Array(await r.arrayBuffer())},article:url=>api('article',{method:'POST',headers:J,body:JSON.stringify({url})}),remet:(id,b)=>api('photos/'+encodeURIComponent(id),{method:'PUT',headers:T,body:b})});
}

QG.haut=y=>{const e=document.getElementById('ecran');e.scrollTop=y||0};
