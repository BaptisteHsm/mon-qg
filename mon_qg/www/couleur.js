// Couleur de l'application, au choix de chaque compte
{
const TONS={bleu:['Bleu','#64d2ff','#00212e','#12303d','#86dcff'],menthe:['Menthe','#63e6b5','#00271a','#10332a','#8bf0cb'],lavande:['Lavande','#bba8ff','#1c1040','#29224a','#cfc2ff'],rose:['Rose','#ff9fc0','#3a0a1e','#3d1a2a','#ffbad2']};
// Dans l'application Home Assistant, la page est déjà entre l'en-tête et le bas de l'écran : ses marges ne comptent plus
if(window.self!==window.top)document.documentElement.classList.add('cadre');
// Sur téléphone, on demande à Home Assistant de cacher son bandeau et de nous laisser tout l'écran (prévu depuis la 2026.2).
// Une version plus ancienne ignore la demande et garde le bandeau
const pourHA=(type,x)=>parent.postMessage({type:'home-assistant/'+type,...x},location.origin);let seul=false;
if(window.self!==window.top){
  addEventListener('message',e=>{
    const d=e.data;if(e.source!==parent||e.origin!==location.origin||d?.type!=='home-assistant/properties')return;
    if(!seul){if(!d.narrow)return;seul=true;document.documentElement.classList.add('seul');return demande()}
    const m=d.safeAreaInsets;if(m)for(const[k,v]of[['--haut',m.top],['--bas',m.bottom]])document.documentElement.style.setProperty(k,/^[\d.]+px$/.test(v)?v:'0px')
  });
  addEventListener('DOMContentLoaded',()=>{document.getElementById('versha').onclick=()=>pourHA('toggle-menu')});
  const demande=()=>pourHA('subscribe-properties',{kioskMode:true,handleSafeArea:true});
  pourHA('subscribe-properties',{});
  // Après une veille, Home Assistant oublie la demande et remet son bandeau : on regarde s'il est revenu, et on redemande
  const bandeau=()=>{try{return frameElement.getBoundingClientRect().top>20}catch{return false}};let rate=0;
  const verifie=()=>{
    if(document.hidden)return;if(!bandeau())return void(rate=0);if(rate>8)return;
    if(!seul)return pourHA('subscribe-properties',{});
    if(++rate%3===0)pourHA('unsubscribe-properties');demande()};
  const reveil=()=>{rate=0;for(const t of[50,600,1500])setTimeout(verifie,t)};
  document.addEventListener('visibilitychange',()=>document.hidden||reveil());for(const n of['pageshow','focus','online'])addEventListener(n,reveil);
  addEventListener('resize',()=>setTimeout(verifie,60));setInterval(verifie,2000)
}
const R=document.documentElement,garde=v=>{try{localStorage.setItem('qg-couleur',v)}catch{}};let ton='bleu',db=null;
function pose(v){if(!TONS[v])v='bleu';ton=v;const[,a,o,h,s]=TONS[v];for(const[k,x]of[['--acc',a],['--on',o],['--halo',h],['--acc2',s]])R.style.setProperty(k,x);garde(v);for(const b of document.querySelectorAll('#tons button'))b.setAttribute('aria-pressed',b.dataset.ton===v)}
try{pose(localStorage.getItem('qg-couleur')||'bleu')}catch{pose('bleu')}
// Ouverte depuis l'écran d'accueil : iOS annonce parfois une page plus courte que l'écran, sans compter la barre d'état.
// On prend la hauteur réelle de l'écran, et on mesure ce qui manque pour les feuilles, qui se calent sur la page
const mesure=css=>{const p=document.createElement('i');p.style.cssText='position:fixed;top:0;visibility:hidden;pointer-events:none;'+css;(document.body||R).append(p);const h=p.offsetHeight;p.remove();return h};
const hauteur=()=>{
  if(R.classList.contains('cadre')||document.body?.classList.contains('clavier')||!(navigator.standalone||matchMedia('(display-mode: standalone)').matches))return;
  const haut=mesure('height:env(safe-area-inset-top,0px)'),droit=matchMedia('(orientation: portrait)').matches,plein=haut>20&&droit;R.classList.toggle('plein',plein);
  const h=Math.max(screen.width,screen.height);R.style.setProperty('--h',plein?h+'px':'100%');
  const dispo=()=>R.style.setProperty('--manque',(plein?Math.max(0,h-mesure('bottom:0')):0)+'px');dispo();requestAnimationFrame(dispo)};
for(const n of['DOMContentLoaded','load','pageshow','resize'])addEventListener(n,hauteur);addEventListener('orientationchange',()=>setTimeout(hauteur,300));setTimeout(hauteur,1200);
addEventListener('DOMContentLoaded',()=>{
  const z=document.getElementById('tons');
  for(const[k,[t,a]]of Object.entries(TONS)){const b=document.createElement('button');b.type='button';b.dataset.ton=k;b.innerHTML='<i></i>';b.firstChild.style.background=a;b.append(t);
    b.onclick=async()=>{const av=ton;pose(k);const m=document.getElementById('tonm');m.textContent='';try{await db.doc('reglages/couleur').set({ton:k})}catch{pose(av);m.textContent="La couleur n'a pas pu être enregistrée. Réessaie."}};z.append(b)}
  pose(ton);window.claude?.use('db').then(d=>{db=d;db.doc('reglages/couleur').onSnapshot(s=>pose(s.exists?s.data().ton:'bleu'),()=>{})}).catch(()=>{})
});
}
