// Toucher : retour dès l'appui, feuilles qu'on tire, curseurs qui glissent
{
const doux=matchMedia('(prefers-reduced-motion: reduce)'),tel=matchMedia('(max-width: 640px)');
document.addEventListener('touchstart',()=>{},{passive:true}); // active :active dès le contact sur iPhone
// Ressort façon Apple : amortissement et réponse, repart de la valeur et de la vitesse en cours
function ressort({de,vers,v=0,amorti=1,reponse=.35,pas,fin}){
  let x=de-vers,t0=performance.now(),id;const w=2*Math.PI/reponse;
  const f=t=>{let dt=Math.min(.032,(t-t0)/1000);t0=t;for(let n=4,h=dt/4;n--;){v+=(-w*w*x-2*amorti*w*v)*h;x+=v*h}if(Math.abs(x)<.4&&Math.abs(v)<8){pas(vers);fin?.();return}pas(vers+x);id=requestAnimationFrame(f)};
  id=requestAnimationFrame(f);return()=>{cancelAnimationFrame(id);return{x:vers+x,v}}
}
const elan=v=>v/1000*.998/(1-.998)*.35;
// Feuilles : on tire vers le bas pour fermer
for(const d of document.querySelectorAll('dialog')){
  const p=document.createElement('div');p.className='poignee';p.setAttribute('aria-hidden','true');d.prepend(p);
  let y=0,arret=null,g=null;const pose=n=>{y=n;d.style.transform=n?`translateY(${n}px)`:'';d.style.setProperty('--voile',String(Math.max(0,1-n/(d.offsetHeight||1))))};
  const net=()=>{arret?.();arret=null;y=0;d.style.transform=d.style.transition='';d.style.removeProperty('--voile')};d.addEventListener('close',net);
  d.addEventListener('touchstart',e=>{if(!tel.matches||e.touches.length>1)return;const t=e.touches[0],h=[];let base=0;if(arret){base=arret().x;arret=null}
    if(e.target.closest('canvas,input,textarea,select')||(!e.target.closest('.poignee')&&d.scrollTop>0&&!base))return void(g=null);
    for(let n=e.target;n&&n!==d;n=n.parentElement)if(n.scrollTop>0)return void(g=null);
    g={x:t.clientX,y:t.clientY,base,h,pris:base>0,sur:!!e.target.closest('.poignee')}},{passive:true});
  d.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
    if(!g.pris){if(Math.hypot(dx,dy)<10)return;if(dy<=0||Math.abs(dx)>dy)return void(g=null);g.pris=true;g.y+=10;d.style.transition='none'}
    e.preventDefault();const n=g.base+t.clientY-g.y;pose(n<0?-(-n*300*.55)/(300+.55*-n):n);g.h.push([e.timeStamp,t.clientY]);if(g.h.length>5)g.h.shift()},{passive:false});
  const lache=()=>{if(!g?.pris)return void(g=null);const h=g.h,a=h[0],b=h.at(-1),v=a&&b&&b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0])*1000:0;g=null;
    if(y+elan(v)>d.offsetHeight*.45&&y>0){d.style.transition='';d.style.setProperty('--sortie',Math.max(.16,Math.min(.4,(d.offsetHeight-y)/Math.max(v,700)))+'s');requestAnimationFrame(()=>{d.querySelector('.croix')?.click();if(!d.open)d.style.transform='';else net();setTimeout(()=>d.style.removeProperty('--sortie'),500)})}
    else if(doux.matches)net();else arret=ressort({de:y,vers:0,v,amorti:Math.abs(v)>300?.82:1,reponse:.32,pas:pose,fin:net})};
  d.addEventListener('touchend',lache);d.addEventListener('touchcancel',lache);
}
// Curseur qui glisse sous l'onglet choisi
function suit(nav){
  const c=document.createElement('i');c.className='curseur';c.setAttribute('aria-hidden','true');nav.prepend(c);let vu=false;
  const f=()=>{const b=nav.querySelector('[aria-current],[aria-pressed=true]');if(!b||!b.offsetWidth){c.style.opacity=0;vu=false;return}if(!vu)c.style.transition='none';c.style.opacity=1;c.style.width=b.offsetWidth+'px';c.style.transform=`translateX(${b.offsetLeft}px)`;if(!vu){c.offsetWidth;c.style.transition='';vu=true}};
  new MutationObserver(f).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current','hidden']});new ResizeObserver(f).observe(nav);f()
}
for(const i of['nav','sous'])suit(document.getElementById(i));
// Bords de défilement : l'en-tête ne s'estompe que si du contenu passe dessous
const b=document.body,ec=document.getElementById('ecran'),h=()=>b.classList.toggle('defile',ec.scrollTop>8);ec.addEventListener('scroll',h,{passive:true});h();
// Pas de zoom de page web : ni pincement, ni double appui
for(const n of['gesturestart','gesturechange'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&!e.target.closest('canvas'))e.preventDefault()},{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault());
// La page elle-même ne doit jamais bouger, même quand le clavier s'ouvre
addEventListener('scroll',()=>{if(scrollY||scrollX)scrollTo(0,0)},{passive:true});
const vv=visualViewport,champ=e=>e?.matches?.('input:not([type=range],[type=checkbox],[type=radio],[type=file]),textarea,select');
const clavier=()=>{const k=vv?Math.max(0,innerHeight-vv.height-vv.offsetTop):0,o=k>90;document.documentElement.style.setProperty('--clavier',(o?k:0)+'px');b.classList.toggle('clavier',o);if(o&&champ(document.activeElement))setTimeout(()=>{const a=document.activeElement,q=a?.getBoundingClientRect();if(champ(a)&&(q.bottom>innerHeight-k-12||q.top<60))a.scrollIntoView({block:'center'})},60)};
vv?.addEventListener('resize',clavier);vv?.addEventListener('scroll',clavier);
}
// Au lancement, l'écran apparaît quand les données sont là, pas morceau par morceau
{const e=document.getElementById('ecran'),va=()=>e.classList.remove('attend');setTimeout(va,1500);window.claude?.use('db').then(()=>setTimeout(va,60),va)}
