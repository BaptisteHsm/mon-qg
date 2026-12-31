// Maquette 3D en haut de l'accueil, et ses réglages. Rien ne s'affiche tant qu'aucune maquette n'a été importée.
{
const $=i=>document.getElementById(i),E=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const J={'X-QG':'1','Content-Type':'application/json'},zone=$('plan3d'),regl=$('regl3d');let etat=null,cadre=null;
const api=async(u,o={})=>{const r=await fetch('api/maison3d/'+u,{cache:'no-store',...o,headers:{...J,...o.headers}}),j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.message||'erreur '+r.status);return j};
const racine=document.documentElement,nav=$('nav');let pret=false,garde=null;try{garde=localStorage.getItem('qg-maquette')}catch{}
const note=v=>{try{v?localStorage.setItem('qg-maquette','1'):localStorage.removeItem('qg-maquette')}catch{}};
// Place prise par l'heure du téléphone, la barre du haut et le menu : la maquette dessine ses boutons entre les deux
function marges(){if(!cadre||!zone.offsetWidth)return;const seul=racine.classList.contains('plan-grand'),r=zone.getBoundingClientRect(),n=nav.querySelector('.mi').getBoundingClientRect(),b=$('barre3d').getBoundingClientRect();
  cadre.contentWindow?.postMessage({plein:seul,haut:Math.max(0,b.top-r.top-12),gauche:seul?0:b.width,bas:seul?0:Math.max(0,r.bottom-Math.min(n.top,nav.getBoundingClientRect().top))},location.origin)}
function plein(v=!racine.classList.contains('plan-grand')){racine.classList.toggle('plan-grand',v);marges();setTimeout(marges,400)}
QG.maquette={plein,pret:()=>{pret=true;marges()}};addEventListener('keydown',e=>{if(e.key==='Escape'&&racine.classList.contains('plan-grand'))plein(false)});
new ResizeObserver(marges).observe(zone);new MutationObserver(marges).observe(racine,{attributes:true,attributeFilter:['style','class']});
// La maison occupe tout l'accueil ; ce qui s'y trouvait rejoint la page concernée
function dispose(){
  if(racine.classList.contains('maisonp'))return;racine.classList.add('maisonp');
  $('dates3d').append($('cadran'),$('avenir'));$('v-looks').prepend(Object.assign(E('section',{className:'band'}),{id:'jour3d'}));$('jour3d').append(E('h2',{textContent:"Aujourd'hui"}),$('tenue'));$('tabs').before($('rappels'));$('dressh').hidden=true;
  $('d3q').querySelector('.corps3').append($('cmd'));$('d3r').querySelector('.corps3').append($('donnees'));$('donnees').open=true;$('barre3d').prepend($('versha'));$('barre3d').hidden=false;
  const f=(b,d,c)=>{$(b).onclick=()=>{$(d).showModal();c?.()};$(d).querySelector('.croix').onclick=()=>$(d).close();$(d).addEventListener('click',e=>{if(e.target===$(d))$(d).close()})};
  f('b3q','d3q',()=>$('cmdi').focus());f('b3r','d3r',()=>{$('donnees').open=true});
  const vu=()=>{$('dates3d').hidden=!(document.body.dataset.vue==='cadeaux'&&QG.cadeaux?.ou==='home')};
  new MutationObserver(vu).observe($('app'),{childList:true});new MutationObserver(()=>{vu();for(const d of['d3q','d3r'])if($(d).open)$(d).close();if(document.body.dataset.vue!=='home')racine.classList.remove('plan-grand');marges()}).observe(document.body,{attributes:true,attributeFilter:['data-vue']});
  vu();QG.maj();QG.maison2?.rappels?.()
}
function montre(){
  const v=etat?.presente&&etat.permis;note(v);
  if(!v){if(racine.classList.contains('maisonp'))return location.reload();zone.hidden=true;return}
  dispose();zone.hidden=false;if(!cadre){cadre=E('iframe',{title:'Maquette 3D de la maison',src:'api/maison3d/page'});cadre.onload=marges;zone.replaceChildren(cadre)}
}
async function reglages(){
  regl.hidden=!etat?.chef;if(!etat?.chef)return;
  const m=E('p',{role:'status'}),f=E('input',{type:'file',accept:'.html,text/html',hidden:true}),b=E('button',{type:'button',textContent:etat.presente?'Remplacer la maquette':'Importer la maquette'});
  b.onclick=()=>f.click();f.onchange=async()=>{const x=f.files[0];if(!x)return;m.textContent='Import en cours…';try{await api('importer',{method:'POST',body:await x.arrayBuffer(),headers:{'Content-Type':'text/html'}});note(true);try{sessionStorage.setItem('qg-vue','home')}catch{}location.reload()}catch(e){m.textContent="Ça n'a pas marché : "+e.message+'.'}};
  const l=[b,f];if(etat.presente){const r=E('button',{type:'button',className:'lien',textContent:'Retirer'});r.onclick=async()=>{if(r.dataset.sur){await api('retirer',{method:'POST'}).catch(()=>{});await charge()}else{r.dataset.sur=1;r.textContent='Retirer pour de bon ?'}};l.push(r)}
  const gens=etat.presente?await QG.personnes?.().catch(()=>[])||[]:[],qui=gens.length?E('fieldset',{className:'chips'},E('legend',{textContent:'Qui peut voir et commander la maison ?'}),...gens.map(g=>{const c=E('input',{type:'checkbox',checked:etat.comptes.includes(g.id)});c.onchange=async()=>{etat.comptes=c.checked?[...etat.comptes,g.id]:etat.comptes.filter(x=>x!==g.id);try{await api('comptes',{method:'POST',body:JSON.stringify(etat.comptes)})}catch(e){m.textContent=e.message}};return E('label',{},c,g.nom)})):'';
  regl.replaceChildren(E('h3',{textContent:'Maquette 3D de la maison'}),E('p',{className:'soft',textContent:'Le fichier reste dans cette application, sur ton Home Assistant.'}),E('div',{className:'row'},...l),qui,m)
}
async function charge(){try{etat=await api('etat')}catch{return}montre();reglages()} // sans réponse, on garde l'affichage en place
if(garde)dispose();charge();
}
