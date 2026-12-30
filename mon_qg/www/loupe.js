// Retouche fine : pincer pour zoomer et se déplacer, un doigt pour peindre, une loupe au-dessus du doigt
{
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},MAX=10,D=132;
// c : le canevas déjà branché. actif() : la retouche est en cours. annule() : efface le trait commencé. pinceau() : son diamètre à l'écran
QG.loupe=(c,{actif=()=>true,annule,pinceau})=>{
  const down=c.onpointerdown,move=c.onpointermove,up=c.onpointerup,cadre=el('div',{className:'lcadre'}),verre=el('canvas',{className:'verre',width:D*2,height:D*2,hidden:true}),x=verre.getContext('2d'),taux=el('output'),bt=(t,a,f)=>el('button',{type:'button',textContent:t,ariaLabel:a,onclick:f});
  let z=1,tx=0,ty=0,P=new Map(),geste=null,peint=false;
  const barre=el('div',{className:'lzoom'},bt('−','Dézoomer',()=>vers(z/1.6)),taux,bt('+','Zoomer',()=>vers(z*1.6)),bt('Tout voir','Voir toute la photo',()=>zero()));
  c.before(cadre);cadre.append(c,verre);cadre.after(barre);
  const pose=()=>{const w=c.offsetWidth,h=c.offsetHeight;tx=Math.min(0,Math.max(w*(1-z),tx));ty=Math.min(0,Math.max(h*(1-z),ty));c.style.transform=z===1?'':`translate(${tx}px,${ty}px) scale(${z})`;taux.textContent='× '+z.toLocaleString('fr-FR',{maximumFractionDigits:1});barre.lastChild.disabled=z===1;barre.hidden=!actif()};
  // Zoome en gardant sous les doigts le même point de la photo
  const vers=(n,px=cadre.clientWidth/2,py=cadre.clientHeight/2)=>{n=Math.min(MAX,Math.max(1,n));if(n<1.05)n=1;tx=px-(px-tx)*n/z;ty=py-(py-ty)*n/z;z=n;pose()},zero=()=>{z=1;tx=ty=0;P.clear();geste=null;verre.hidden=true;pose()};
  const milieu=()=>{const[a,b]=[...P.values()],r=cadre.getBoundingClientRect();return{x:(a.x+b.x)/2-r.left,y:(a.y+b.y)/2-r.top,d:Math.hypot(a.x-b.x,a.y-b.y)||1}};
  const loupe=e=>{if(e.pointerType==='mouse')return;const r=cadre.getBoundingClientRect(),b=c.getBoundingClientRect(),k=c.width/b.width,s=D/2.2*k,X=(e.clientX-b.left)*k,Y=(e.clientY-b.top)*k;
    x.fillStyle='#7f8a90';x.fillRect(0,0,D*2,D*2);x.imageSmoothingEnabled=z<4;x.drawImage(c,X-s/2,Y-s/2,s,s,0,0,D*2,D*2);x.lineWidth=5;x.strokeStyle='#000a';const R=Math.max(3,pinceau()*2.2);for(const[w,t]of[[6,'#0009'],[2.5,'#fff']]){x.lineWidth=w;x.strokeStyle=t;x.beginPath();x.arc(D,D,R,0,7);x.stroke()}
    let lx=e.clientX-r.left-D/2,ly=e.clientY-r.top-D-46;if(ly<4){ly=4;lx=e.clientX-r.left<r.width/2?r.width-D-4:4}verre.style.transform=`translate(${Math.max(4,Math.min(r.width-D-4,lx))}px,${ly}px)`;verre.hidden=false};
  c.onpointerdown=e=>{
    if(!actif())return down?.(e);e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===1&&!geste){peint=true;down(e);loupe(e)}
    else if(P.size===2){if(peint){peint=false;up?.(e);annule?.()}verre.hidden=true;geste=milieu()}};
  c.onpointermove=e=>{
    if(!actif())return move?.(e);if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===2&&geste){const m=milieu();tx+=m.x-geste.x;ty+=m.y-geste.y;vers(z*m.d/geste.d,m.x,m.y);geste=m}else if(peint){move(e);loupe(e)}};
  c.onpointerup=c.onpointercancel=e=>{if(!actif()){P.clear();return up?.(e)}P.delete(e.pointerId);if(peint&&!P.size){peint=false;up?.(e)}verre.hidden=true;if(!P.size)geste=null};
  cadre.addEventListener('wheel',e=>{if(!actif())return;e.preventDefault();const r=cadre.getBoundingClientRect();vers(z*Math.exp(-e.deltaY*(e.ctrlKey?.012:.003)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
  return{zero,get zoom(){return z}}};
}
