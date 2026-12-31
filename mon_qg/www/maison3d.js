// Maquette 3D en haut de l'accueil, et ses réglages. Rien ne s'affiche tant qu'aucune maquette n'a été importée.
{
const $=i=>document.getElementById(i),E=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const J={'X-QG':'1','Content-Type':'application/json'},zone=$('plan3d'),regl=$('regl3d');let etat=null,cadre=null;
const api=async(u,o={})=>{const r=await fetch('api/maison3d/'+u,{cache:'no-store',...o,headers:{...J,...o.headers}}),j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.message||'erreur '+r.status);return j};
function plein(v=!zone.classList.contains('grand')){zone.classList.toggle('grand',v);document.documentElement.classList.toggle('plan-grand',v);cadre?.contentWindow?.postMessage({plein:v},location.origin)}
QG.maquette={plein};addEventListener('keydown',e=>{if(e.key==='Escape')plein(false)});
function montre(){
  const v=etat?.presente&&etat.permis;zone.hidden=!v;if(!v){zone.replaceChildren();cadre=null;return}
  if(!cadre){cadre=E('iframe',{title:'Maquette 3D de la maison',src:'api/maison3d/page'});zone.replaceChildren(cadre)}
}
async function reglages(){
  regl.hidden=!etat?.chef;if(!etat?.chef)return;
  const m=E('p',{role:'status'}),f=E('input',{type:'file',accept:'.html,text/html',hidden:true}),b=E('button',{type:'button',textContent:etat.presente?'Remplacer la maquette':'Importer la maquette'});
  b.onclick=()=>f.click();f.onchange=async()=>{const x=f.files[0];if(!x)return;m.textContent='Import en cours…';try{await api('importer',{method:'POST',body:await x.arrayBuffer(),headers:{'Content-Type':'text/html'}});cadre=null;zone.replaceChildren();await charge();$('ecran').scrollTo({top:0,behavior:'smooth'})}catch(e){m.textContent="Ça n'a pas marché : "+e.message+'.'}};
  const l=[b,f];if(etat.presente){const r=E('button',{type:'button',className:'lien',textContent:'Retirer'});r.onclick=async()=>{if(r.dataset.sur){await api('retirer',{method:'POST'}).catch(()=>{});await charge()}else{r.dataset.sur=1;r.textContent='Retirer pour de bon ?'}};l.push(r)}
  const gens=etat.presente?await QG.personnes?.().catch(()=>[])||[]:[],qui=gens.length?E('fieldset',{className:'chips'},E('legend',{textContent:'Qui peut voir et commander la maison ?'}),...gens.map(g=>{const c=E('input',{type:'checkbox',checked:etat.comptes.includes(g.id)});c.onchange=async()=>{etat.comptes=c.checked?[...etat.comptes,g.id]:etat.comptes.filter(x=>x!==g.id);try{await api('comptes',{method:'POST',body:JSON.stringify(etat.comptes)})}catch(e){m.textContent=e.message}};return E('label',{},c,g.nom)})):'';
  regl.replaceChildren(E('h3',{textContent:'Maquette 3D de la maison'}),E('p',{className:'soft',textContent:'Le fichier reste dans cette application, sur ton Home Assistant.'}),E('div',{className:'row'},...l),qui,m)
}
async function charge(){try{etat=await api('etat')}catch{etat=null}montre();reglages()}
charge();
}
