// Couleur de l'application, au choix de chaque compte
{
const TONS={bleu:['Bleu','#64d2ff','#00212e','#12303d','#86dcff'],menthe:['Menthe','#63e6b5','#00271a','#10332a','#8bf0cb'],lavande:['Lavande','#bba8ff','#1c1040','#29224a','#cfc2ff'],rose:['Rose','#ff9fc0','#3a0a1e','#3d1a2a','#ffbad2']};
// Dans l'application Home Assistant, la page est déjà entre l'en-tête et le bas de l'écran : ses marges ne comptent plus
if(window.self!==window.top)document.documentElement.classList.add('cadre');
const R=document.documentElement,garde=v=>{try{localStorage.setItem('qg-couleur',v)}catch{}};let ton='bleu',db=null;
function pose(v){if(!TONS[v])v='bleu';ton=v;const[,a,o,h,s]=TONS[v];for(const[k,x]of[['--acc',a],['--on',o],['--halo',h],['--acc2',s]])R.style.setProperty(k,x);garde(v);for(const b of document.querySelectorAll('#tons button'))b.setAttribute('aria-pressed',b.dataset.ton===v)}
try{pose(localStorage.getItem('qg-couleur')||'bleu')}catch{pose('bleu')}
// Ouverte depuis l'écran d'accueil, iOS annonce parfois une hauteur sans la barre d'état : on prend tout l'écran
const hauteur=()=>{if(R.classList.contains('cadre')||!(navigator.standalone||matchMedia('(display-mode: standalone)').matches))return;const p=document.createElement('i');p.style.cssText='position:fixed;top:0;height:env(safe-area-inset-top,0px)';R.append(p);const t=p.offsetHeight;p.remove();const d=innerWidth<innerHeight?Math.max(screen.height,screen.width)-innerHeight:0,m=t>20&&d>5&&d<=t+2?d:0;R.style.setProperty('--h',m?innerHeight+m+'px':'100%');R.style.setProperty('--manque',m+'px')};
addEventListener('DOMContentLoaded',hauteur);addEventListener('resize',()=>{if(!document.body?.classList.contains('clavier'))hauteur()});addEventListener('orientationchange',()=>setTimeout(hauteur,300));
addEventListener('DOMContentLoaded',()=>{
  const z=document.getElementById('tons');
  for(const[k,[t,a]]of Object.entries(TONS)){const b=document.createElement('button');b.type='button';b.dataset.ton=k;b.innerHTML='<i></i>';b.firstChild.style.background=a;b.append(t);
    b.onclick=async()=>{const av=ton;pose(k);const m=document.getElementById('tonm');m.textContent='';try{await db.doc('reglages/couleur').set({ton:k})}catch{pose(av);m.textContent="La couleur n'a pas pu être enregistrée. Réessaie."}};z.append(b)}
  pose(ton);window.claude?.use('db').then(d=>{db=d;db.doc('reglages/couleur').onSnapshot(s=>pose(s.exists?s.data().ton:'bleu'),()=>{})}).catch(()=>{})
});
}
