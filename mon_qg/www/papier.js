// Papier découpé : looks en collage, pièces déplaçables au doigt, dressing en magazine
{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},O=()=>QG.outil;
const graine=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const hasard=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const toile=(w,h)=>{const c=el('canvas',{width:Math.max(1,Math.round(w)),height:Math.max(1,Math.round(h))});return[c,c.getContext('2d')]};
const N='#1a1818',BL='#f7f3ea',PAPIER='#f8f5ee',KRAFT='#e2d6be',CREME='#ece4d2',doux=matchMedia('(prefers-reduced-motion: reduce)');
const polices=Promise.all(['60px Mag','60px Onglet'].map(f=>document.fonts.load(f,'Aé'))).catch(()=>{});
// ---- Matière : grain, bords déchirés, trame d'imprimerie. Les dessins sont en unités : 1000 = largeur de la page
let gr=null,tr=null;
const grain=x=>{if(!gr){const[c,g]=toile(160,160),d=g.createImageData(160,160),h=hasard(7);for(let i=0;i<d.data.length;i+=4){const v=h();d.data[i]=d.data[i+1]=d.data[i+2]=v<.5?0:255;d.data[i+3]=Math.abs(v-.5)*34}g.putImageData(d,0,0);gr=c}return x.createPattern(gr,'repeat')};
const trameFine=x=>{if(!tr){const[c,g]=toile(5,5);g.fillStyle='#0000001a';g.beginPath();g.arc(2.5,2.5,1.3,0,7);g.fill();tr=c}return x.createPattern(tr,'repeat')};
const couvre=(x,W,H,k)=>{x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=grain(x);x.fillRect(0,0,W*k,H*k);x.restore()};
const bruit=h=>{const v=Array.from({length:512},()=>h()*2-1);return t=>{const i=Math.floor(t),f=t-i,s=f*f*(3-2*f);return v[i&511]*(1-s)+v[i+1&511]*s}};
function dechire(x,k,pts,coul,h,trame){
  const a=bruit(h),b=bruit(h),dehors=[],dedans=[];let t=h()*90;
  pts.forEach(([x0,y0],i)=>{const[x1,y1]=pts[(i+1)%pts.length],L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L;
    for(let d=0;d<L;d+=4.5){t+=4.5;const o=a(t/60)*13+a(t/19+40)*6+a(t/6+90)*3.5,e=o+9+Math.abs(b(t/24)*11+b(t/7)*5);dehors.push([x0+ux*d-uy*o,y0+uy*d+ux*o]);dedans.push([x0+ux*d-uy*e,y0+uy*d+ux*e])}});
  const trace=l=>{x.beginPath();l.forEach(p=>x.lineTo(p[0],p[1]));x.closePath()};
  x.save();x.shadowColor='#1c141266';x.shadowBlur=14*k;x.shadowOffsetX=3*k;x.shadowOffsetY=6*k;x.fillStyle='#f6f3ec';trace(dehors);x.fill();x.restore();
  x.save();trace(dedans);x.fillStyle=coul;x.fill();if(trame){x.clip();points(x,trame)}x.restore()
}
function points(x,[coul,y0,y1,W=1000]){x.fillStyle=coul;const p=23;for(let j=0,y=Math.max(0,y0);y<y1;y+=p/2,j++){const r=p*.42*Math.min(1,(y-y0)/(y1-y0))**.7;if(r<1)continue;x.beginPath();for(let X=j%2*p/2;X<W+p;X+=p){x.moveTo(X+r,y);x.arc(X,y,r,0,7)}x.fill()}}
const ombree=(c,n)=>{const v=[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*n));return`rgb(${v})`};

// ---- Papiers au choix : fond, bande, second papier
const PAPIERS={rouge:['Rouge',KRAFT,'#d65434','#f0be46'],bleu:['Bleu','#34547a',CREME,'#ec788c'],vert:['Vert','#e9dfc9','#46745a','#f0a9b4'],rose:['Rose','#ec788c','#eee6d4','#f0be46'],jaune:['Jaune','#f0be46','#f3ead8','#34547a'],nuit:['Nuit','#23262e','#d65434','#e9dfc9']};
const FORMES=[H=>[[[-60,.2*H],[1060,.12*H],[1060,.72*H],[-60,.8*H]],[[600,-60],[1060,-60],[1060,.26*H],[710,.21*H]]],H=>[[[95,.08*H],[915,.045*H],[935,.86*H],[60,.9*H]],[[-60,.6*H],[330,.57*H],[300,1.05*H],[-60,1.05*H]]],H=>[[[-60,.42*H],[1060,.5*H],[1060,1.05*H],[-60,1.05*H]],[[-60,-60],[380,-60],[320,.24*H],[-60,.29*H]]]];
function fond(x,k,H,pal,h,photo){
  const[,a,b,c]=PAPIERS[pal]||PAPIERS.rouge;x.save();x.scale(k,k);x.fillStyle=a;x.fillRect(0,0,1000,H);
  if(photo){const s=Math.max(1000/photo.width,H/photo.height);x.drawImage(photo,500-photo.width*s/2,H/2-photo.height*s/2,photo.width*s,photo.height*s);x.save();x.scale(1/k,1/k);x.fillStyle=trameFine(x);x.fillRect(0,0,1000*k,H*k);x.restore();dechire(x,k,[[-60,H*.86],[1060,H*.83],[1060,H+60],[-60,H+60]],b,h)}
  else{const[f,g]=FORMES[Math.floor(h()*FORMES.length)](H);dechire(x,k,f,b,h,[ombree(b,.8),H*.15,H*.98]);dechire(x,k,g,c,h)}
  x.restore();couvre(x,1000,H,k)
}
// ---- Lettres découpées
const FT=[s=>`${s}px Mag`,s=>`${s}px Onglet`,s=>`italic 700 ${s}px Georgia,serif`,s=>`800 ${s*.92}px -apple-system,system-ui,sans-serif`,s=>`700 ${s}px "Courier New",monospace`];
const LETTRES=[[BL,N],[N,BL],['#34547a',BL],['#d65434',BL],['#f0be46',N]];
function lettres(x,k,txt,X,Y,L,Ht,cle){
  txt=String(txt||'').toUpperCase().replace(/[^\p{L}\p{N} '’&!?+%€.,-]/gu,'').replace(/\s+/g,' ').trim().slice(0,46);if(!txt)return;
  const pese=t=>{const h=hasard(graine(cle));let w=0;const l=[...t].map(ch=>{if(ch===' '){w+=34;h();h();return null}const f=FT[Math.floor(h()*FT.length)],s=100*(.88+h()*.22);x.font=f(s);const m=x.measureText(ch),g={ch,f,s,w:m.width+30,x:w};w+=g.w*.98;return g});return{l,w}};
  const mots=txt.split(' ');let best=null;for(let i=1;i<=mots.length;i++){const li=[mots.slice(0,i).join(' '),mots.slice(i).join(' ')].filter(Boolean).map(pese),e=Math.min(L/Math.max(...li.map(l=>l.w)),Ht/(li.length*134),.98);if(!best||e>best.e*1.02)best={e,li}}
  const{e,li}=best,h=hasard(graine(cle)+9);x.save();x.translate(X,Y+(Ht-li.length*134*e)/2);x.scale(e,e);let av=-1;
  li.forEach((li,n)=>{for(const g of li.l){if(!g)continue;let c;do c=Math.floor(h()*LETTRES.length);while(c===av);av=c;const j=()=>(h()-.5)*9,b=122;
    x.save();x.translate(g.x+g.w/2,n*134+64+(h()-.5)*12);x.rotate((h()-.5)*.2);x.beginPath();x.moveTo(-g.w/2+j(),-b/2+j());x.lineTo(g.w/2+j(),-b/2+j());x.lineTo(g.w/2+j(),b/2+j());x.lineTo(-g.w/2+j(),b/2+j());x.closePath();
    x.shadowColor='#1c141266';x.shadowBlur=9*k*e;x.shadowOffsetX=3*k*e;x.shadowOffsetY=5*k*e;x.fillStyle=LETTRES[c][0];x.fill();x.shadowColor='transparent';
    x.fillStyle=LETTRES[c][1];x.font=g.f(g.s);x.textAlign='center';x.textBaseline='alphabetic';const m=x.measureText(g.ch);x.fillText(g.ch,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);x.restore()}});
  x.restore()
}

// ---- Découpe aux ciseaux : contour du vêtement, marge de papier, coups droits
function contours(im,marge){ // points en fraction de l'image, marge comprise
  const C=170/Math.max(im.width,im.height),w=Math.max(4,Math.round(im.width*C)),h=Math.max(4,Math.round(im.height*C)),m=Math.max(2,Math.round(marge*170)),P=2*m+2,W=w+2*P,H=h+2*P;
  const c=el('canvas',{width:w,height:h}),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let A=new Uint8Array(W*H);for(let i=0;i<w*h;i++)if(d[i*4+3]>100)A[(Math.floor(i/w)+P)*W+i%w+P]=1;
  const disque=r=>{const l=[];for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(a*a+b*b<=r*r+.5)l.push(b*W+a);return l};
  const pousse=(S,r,v)=>{const R=S.slice(),l=disque(r);for(let y=r;y<H-r;y++)for(let i=y*W+r;i<y*W+W-r;i++)if(S[i]===v&&(S[i-1]!==v||S[i+1]!==v||S[i-W]!==v||S[i+W]!==v))for(const o of l)R[i+o]=v;return R};
  A=pousse(pousse(A,2*m,1),m,0);
  const vu=new Uint8Array(W*H),tout=[];
  for(let i=0;i<W*H;i++)if(A[i]&&!vu[i]){const q=[i];vu[i]=1;for(let n=0;n<q.length;n++)for(const o of[1,-1,W,-W]){const j=q[n]+o;if(A[j]&&!vu[j]){vu[j]=1;q.push(j)}}tout.push([i,q.length])}
  const gros=Math.max(0,...tout.map(t=>t[1])),V=[1,1+W,W,W-1,-1,-1-W,-W,1-W];
  return tout.filter(t=>t[1]>gros*.05).map(([dep])=>{ // tour du contour dans le sens horaire
    const l=[];let p=dep,s=0,n=0;do{l.push([p%W,Math.floor(p/W)]);let t=0;s=(s+6)%8;while(!A[p+V[s]]&&t++<8)s=(s+1)%8;if(t>8)break;p+=V[s]}while(p!==dep&&n++<6000);
    const r=hasard(l.length*31+dep),g=l.length>12?[...rdp(l.slice(0,l.length>>1),2.1),...rdp(l.slice(l.length>>1),2.1)]:l;
    return g.map(([a,b])=>[(a+.5-P+(r()-.5)*1.1)/w,(b+.5-P+(r()-.5)*1.1)/h])})
}
function rdp(l,e){if(l.length<3)return l;const[a,b]=l[0],[c,d]=l.at(-1),L=Math.hypot(c-a,d-b)||1;let m=0,k=0;for(let i=1;i<l.length-1;i++){const q=Math.abs((l[i][0]-a)*(d-b)-(l[i][1]-b)*(c-a))/L;if(q>m){m=q;k=i}}return m>e?[...rdp(l.slice(0,k+1),e).slice(0,-1),...rdp(l.slice(k),e)]:[l[0],l.at(-1)]}
const reserve=new Map(),image=u=>new Promise((ok,ko)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>ko(Error('photo introuvable'));i.src=u});
// Une pièce découpée, prête à poser. T = plus grand côté, en pixels
function decoupe(u,T){
  const cle=T+u;let p=reserve.get(cle);if(p){reserve.delete(cle);reserve.set(cle,p);return p}
  p=image(u).then(im=>{
    const iw=im.naturalWidth||300,ih=im.naturalHeight||300,e=T/Math.max(iw,ih),w=iw*e,h=ih*e,[s,y]=toile(w,h);y.imageSmoothingQuality='high';y.drawImage(im,0,0,w,h);
    const marge=.022,pts=contours(s,marge),M=T*(marge+.045),[c,x]=toile(w+2*M,h+2*M),q=T/760;x.translate(M,M);
    const chemin=()=>{x.beginPath();for(const l of pts){l.forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));x.closePath()}};
    x.save();x.shadowColor='#1c141280';x.shadowBlur=17*q;x.shadowOffsetX=5*q;x.shadowOffsetY=10*q;x.fillStyle=PAPIER;chemin();x.fill();x.restore();
    x.save();chemin();x.clip();x.drawImage(s,0,0);x.fillStyle=trameFine(x);x.fillRect(-M,-M,c.width,c.height);x.fillStyle=grain(x);x.fillRect(-M,-M,c.width,c.height);x.restore();
    return{c,w:c.width/T,h:c.height/T,iw:w/T,ih:h/T,pts:pts.map(l=>l.map(([a,b])=>[(a*w+M)/c.width,(b*h+M)/c.height]))}});
  p.catch(()=>reserve.delete(cle));reserve.set(cle,p);const max=26,l=[...reserve.keys()].filter(k=>(+/^\d+/.exec(k)>500)===(T>500));if(l.length>(T>500?max:60))reserve.delete(l[0]);return p
}
const dans=([x,y],pts)=>{let r=false;for(const l of pts){let i=false;for(let a=0,b=l.length-1;a<l.length;b=a++)if(l[a][1]>y!==l[b][1]>y&&x<(l[b][0]-l[a][0])*(y-l[a][1])/(l[b][1]-l[a][1])+l[a][0])i=!i;r||=i}return r};
// Le scotch se pose là où commence vraiment le vêtement, en venant du coin
const bordScotch=(d,g)=>{for(let t=.04;t<.6;t+=.01){const x=g?t:1-t;if(dans([x,t],d.pts))return[x+(g?.012:-.012),t+.012,g?-38:38]}return null};
const montre=(s,cl='')=>{let c=s.c;if(c.parentNode){const[d,x]=toile(c.width,c.height);x.drawImage(c,0,0);c=d}c.className=cl;return c};

// ---- Mise en page d'un look. u = 1 cm environ
const U=8.2,capuche=p=>/capuche|hood/i.test((p.nom||'')+' '+(p.notes||''));
const HT=p=>(O().cutout(p)&&QG.coupe.charte(p))||{bas:104,robe:128}[p.cat]||(capuche(p)?92:70);
// La tête d'un look : celle du compte, sauf si la une en demande une autre
const teteDe=k=>k.tete==='non'?null:QG.garde.tete(k.tete);
function pose0(k){
  const ps=k.ids.map(i=>typeof i==='object'?i:O().get(i)).filter(Boolean),of=c=>ps.filter(p=>p.cat===c),h=hasard(graine(ps.map(p=>p.id||p.nom).join())),t=teteDe(k),A=n=>(h()-.5)*2*n,L=[];
  const robe=of('robe')[0],top=robe||of('pull')[0]||of('haut')[0]||of('veste')[0],cote=[...of('veste'),...(robe?of('pull'):[]),...of('haut')].filter(p=>p!==top),acc=of('accessoire'),bij=of('bijou');
  const cx=cote.length?395:acc.length?450:500,y0=(t?215:110)-(top&&capuche(top)?100:0);
  const pose=(p,x,y,o)=>L.push({cle:p.id||p.nom,p,u:O().src(p),x,y,r:0,s:1,z:1,...o});
  if(top){const H=HT(top)*U;of('bas').forEach(p=>robe||pose(p,cx+8,(t?215:110)+45*U+HT(p)*U/2,{h:HT(p)*U,L:560,r:A(2),z:1}));pose(top,cx,y0+H/2,{h:H,L:680,r:A(2.6),z:3,scotch:'g'})}else of('bas').forEach(p=>pose(p,cx,760,{h:104*U,L:560,r:A(2)}));
  of('chaussures').forEach(p=>pose(p,cx+(cote.length?20:45),1385,{l:p.seule?330:390,HM:300,r:A(5),z:2}));
  cote.forEach((p,i)=>pose(p,i?770:740,i?1130:630,{h:HT(p)*U*(i?.6:.84),L:i?400:560,r:6+A(2),z:4,scotch:'d'}));
  acc.forEach((p,i)=>pose(p,845,(cote.length?1090:640)+i*270,{h:300,L:290,r:A(9),z:5}));bij.forEach((p,i)=>pose(p,[120,170,105][i%3],[1010,1210,840][i%3],{h:210,L:200,r:A(9),z:5}));
  if(t){const H=33*U*1.22*t.t/t.cy*(t.cy<.93?1.05:1);L.push({cle:'tete',tete:true,u:'_blob/'+encodeURIComponent(t.img),x:cx+(t.dx||0)*U,y:24+H/2+(t.dy||0)*U,h:H,L:460,r:A(5),s:1,z:6,nom:'Ta tête'})}
  for(const q of L){const v=k.pose?.[q.cle];if(v)for(const a of['x','y','r','s','z'])if(Number.isFinite(v[a]))q[a]=v[a]}
  return L
}
const HB=k=>k.titre?1640:1490;
const mesure=(q,s)=>{if(typeof q.scotch==='string')q.scotch=bordScotch(s,q.scotch==='g');let e=q.h?q.h/s.ih:q.l/s.iw;e=Math.min(e,(q.L||1e4)/s.iw,(q.HM||1e4)/s.ih);q.W=s.w*e;q.H=s.h*e};
// Papier assorti : le plus loin des couleurs des vêtements
const moyennes=new Map();
function moyenne(u,c){let m=moyennes.get(u);if(!m){const[a,x]=toile(12,12);x.drawImage(c,0,0,12,12);const d=x.getImageData(0,0,12,12).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){r+=d[i];g+=d[i+1];b+=d[i+2];n++}m=n?[r/n,g/n,b/n]:[128,128,128];moyennes.set(u,m)}return m}
function papierDe(k,l){
  if(PAPIERS[k.decor])return k.decor;const h=hasard(graine(k.ids.map(i=>i?.nom||i).join('.'))),v=l.filter(q=>q.m&&!q.tete),rvb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
  return Object.entries(PAPIERS).map(([n,p])=>[n,Math.min(110,...v.map(q=>{const d=rvb(p[2]),f=rvb(p[1]);const e=c=>Math.hypot(...c.map((x,i)=>x-q.m[i]));return e(d)*.7+e(f)*.3}))+h()*45]).sort((a,b)=>b[1]-a[1])[0][0]
}
const photoDe=k=>QG.garde.photosDecor().some(p=>p.id===k.decor)?image('_blob/'+encodeURIComponent(k.decor)).catch(()=>null):null;
const charge=async(k,T)=>{const l=pose0(k);await Promise.all(l.map(async q=>{try{q.d=await decoupe(q.u,T);mesure(q,q.d);q.m=moyenne(q.u,q.d.c)}catch{q.d=null}}));await polices;return{l:l.filter(q=>q.d),photo:await photoDe(k)}};
const peintFond=(c,k,l,photo)=>{const x=c.getContext('2d'),e=c.width/1000,H=HB(k),cle=k.ids.map(i=>i?.nom||i).join('.');fond(x,e,H,papierDe(k,l),hasard(graine(cle)),photo);if(k.titre){x.save();x.scale(e,e);lettres(x,e,k.titre,38,1478,924,146,k.titre);x.restore()}};
const ruban=(x,q)=>{const[a,b,r]=q.scotch;x.save();x.translate((a-.5)*q.W,(b-.5)*q.H);x.rotate(r*Math.PI/180);x.fillStyle='#f0e1b0b8';x.fillRect(-82,-23,164,46);x.restore()};

// ---- Look en petit : une seule image, dessinée quand elle arrive à l'écran
const empreinte=k=>{const t=teteDe(k);return JSON.stringify([k.ids.map(i=>{const p=typeof i==='object'?i:O().get(i);return p?[p.id||p.nom,O().src(p).slice(-60),p.cat,p.seule,p.mes?.r]:0}),k.pose||0,k.decor||'',k.titre||'',t&&[t.img,t.t,t.dx,t.dy]])};
const petites=new Map(),guet='IntersectionObserver'in window?new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){guet.unobserve(e.target);e.target.dessine?.()}},{rootMargin:'300px'}):null;
function vignette(k){
  k={...k,ids:k.ids||[]};const d=el('div',{className:'vign'});d.style.aspectRatio='1000/'+HB(k);
  d.dessine=async()=>{const cle=empreinte(k),L=Math.min(760,Math.round((d.clientWidth||170)*Math.min(2,devicePixelRatio||1))),id=L+cle;let c=petites.get(id);
    if(!c||c.parentNode?.isConnected){const{l,photo}=await charge(k,L>500?760:380);let x;[c,x]=toile(L,L*HB(k)/1000);peintFond(c,k,l,photo);const e=c.width/1000;x.scale(e,e);x.imageSmoothingQuality='high';
      for(const q of l.sort((a,b)=>a.z-b.z)){x.save();x.translate(q.x,q.y);x.rotate(q.r*Math.PI/180);x.scale(q.s,q.s);x.drawImage(q.d.c,-q.W/2,-q.H/2,q.W,q.H);if(q.scotch)ruban(x,q);x.restore()}
      petites.set(id,c);if(petites.size>40)petites.delete(petites.keys().next().value)}
    d.replaceChildren(c)};
  guet?guet.observe(d):requestAnimationFrame(d.dessine);return d
}

// ---- Pièces posées sur une page, déplaçables au doigt
const place=(q,H)=>{const y=q.e.style;y.left=q.x/10+'%';y.top=q.y/H*100+'%';y.zIndex=q.z;y.transform=`translate(-50%,-50%) rotate(${q.r}deg) scale(${q.s})`};
function pieceDom(q,H,i=0){
  const n=q.nom||q.p.nom,g=el('div',{className:'chute'},montre(q.d));q.e=el('div',{className:'piece'});q.e.style.width=q.W/10+'%';q.e.setAttribute('role','img');q.e.setAttribute('aria-label',n);g.style.animationDelay=i*.11+'s';
  if(q.scotch){const r=el('i',{className:'ruban'});r.style.cssText=`left:${q.scotch[0]*100}%;top:${q.scotch[1]*100}%;width:${164/q.W*100}%;rotate:${q.scotch[2]}deg`;g.append(r)}q.e.append(g);place(q,H);return q.e
}
const releve=l=>Object.fromEntries(l.map(q=>[q.cle,{x:Math.round(q.x*10)/10,y:Math.round(q.y*10)/10,r:Math.round(q.r*10)/10,s:Math.round(q.s*1000)/1000,z:q.z}]));
// bd : cadre fixe ; couche : ce qui zoome ; o.garde : enregistre ; o.vue : la barre change ; o.zoom : pincer agrandit tout, sauf si la pièce est déjà choisie
function manip(bd,couche,l,H,o){
  let sel=null,act=null,cible=null,choisie=false,base=null,bouge=false,av=null,dernier=0;const Z={z:1,x:0,y:0},P=new Map(),pl=q=>place(q,H),grand=()=>Z.z>1.01;
  const choisit=q=>{sel?.e.classList.remove('choisi');sel=q;q?.e.classList.add('choisi');o.vue(sel,grand())};
  const ec=e=>{const b=bd.getBoundingClientRect(),c=1000/b.width;return[(e.clientX-b.left)*c,(e.clientY-b.top)*c]},sc=([x,y])=>[(x-Z.x)/Z.z,(y-Z.y)/Z.z];
  const cadre=(z,x,y)=>{const a=grand();Z.z=Math.min(4,Math.max(1,z));Z.x=Math.min(0,Math.max(1000*(1-Z.z),x));Z.y=Math.min(0,Math.max(H*(1-Z.z),y));couche.style.transform=grand()?`translate(${Z.x/10}%,${Z.y/H*100}%) scale(${Z.z})`:'';bd.classList.toggle('zoome',grand());if(a!==grand())o.vue(sel,grand());if(Z.z>1.5)o.net?.()};
  const normal=()=>{couche.classList.add('revient');setTimeout(()=>couche.classList.remove('revient'),400);cadre(1,0,0)};
  const touche=([x,y])=>[...l].sort((a,b)=>b.z-a.z||l.indexOf(b)-l.indexOf(a)).find(q=>{const a=-q.r*Math.PI/180,X=x-q.x,Y=y-q.y,u=(X*Math.cos(a)-Y*Math.sin(a))/q.s/q.W+.5,v=(X*Math.sin(a)+Y*Math.cos(a))/q.s/q.H+.5;return q.W*q.s<260?u>0&&u<1&&v>0&&v<1:dans([u,v],q.d.pts)});
  const repart=()=>{const p=[...P.values()].slice(0,2);base={...(act?{x:act.x,y:act.y,r:act.r,s:act.s}:{}),p:p.map(a=>act?sc(a):[...a]),Z:{...Z}}};
  bd.addEventListener('touchstart',e=>{if(act||e.touches.length>1&&o.zoom||grand()||touche(sc(ec(e.changedTouches[0]))))e.preventDefault()},{passive:false}); // sinon, le doigt fait défiler la page
  bd.addEventListener('pointerdown',e=>{
    if(e.button||P.size>1)return;const p=ec(e);
    if(!P.size){cible=touche(sc(p))||null;choisie=!!cible&&cible===sel;bouge=false;act=cible&&(!grand()||choisie)?cible:null;if(act){av={x:act.x,y:act.y,z:act.z};const m=Math.max(...l.filter(q=>q!==act).map(q=>q.z));if(act.z<=m)act.z=m+1;pl(act);act.e.classList.add('pris')}}
    else if(o.zoom&&!(act&&choisie)){if(act){Object.assign(act,av);pl(act);act.e.classList.remove('pris');act=null}bouge=true}
    P.set(e.pointerId,p);try{bd.setPointerCapture(e.pointerId)}catch{}repart()});
  const milieu=l=>[(l[0][0]+l[1][0])/2,(l[0][1]+l[1][1])/2],ecart=l=>Math.hypot(l[1][0]-l[0][0],l[1][1]-l[0][1])||1,angle=l=>Math.atan2(l[1][1]-l[0][1],l[1][0]-l[0][0]);
  bd.addEventListener('pointermove',e=>{
    if(!P.has(e.pointerId))return;P.set(e.pointerId,ec(e));const b=base,brut=[...P.values()],p=act?brut.map(sc):brut,deux=p.length>1&&b.p.length>1;
    if(!act){
      if(deux&&o.zoom){const c0=milieu(b.p),c1=milieu(p),z=Math.min(4,Math.max(1,b.Z.z*ecart(p)/ecart(b.p))),g=z/b.Z.z;cadre(z,c1[0]-(c0[0]-b.Z.x)*g,c1[1]-(c0[1]-b.Z.y)*g)}
      else if(grand()){const X=p[0][0]-b.p[0][0],Y=p[0][1]-b.p[0][1];if(!bouge&&Math.hypot(X,Y)<12)return;bouge=true;cadre(Z.z,b.Z.x+X,b.Z.y+Y)}
      return
    }
    if(deux){const c0=milieu(b.p),c1=milieu(p),s=Math.min(2.6,Math.max(.35,b.s*ecart(p)/ecart(b.p))),a=angle(p)-angle(b.p),g=s/b.s,X=b.x-c0[0],Y=b.y-c0[1];act.s=s;act.r=(b.r+a*180/Math.PI+540)%360-180;act.x=c1[0]+(X*Math.cos(a)-Y*Math.sin(a))*g;act.y=c1[1]+(X*Math.sin(a)+Y*Math.cos(a))*g;bouge=true}
    else{const X=p[0][0]-b.p[0][0],Y=p[0][1]-b.p[0][1];if(!bouge&&Math.hypot(X,Y)<9/Z.z)return;bouge=true;act.x=b.x+X;act.y=b.y+Y}
    act.x=Math.min(990,Math.max(10,act.x));act.y=Math.min(H-10,Math.max(10,act.y));pl(act)});
  const lache=e=>{
    if(!P.delete(e.pointerId))return;if(P.size)return repart();const q=act;act=null;if(q){q.e.classList.remove('pris');if(bouge||q.z!==av.z)o.garde()}
    if(e.type==='pointercancel')return;if(bouge){if(q)choisit(q);return}
    const t=Date.now(),double=t-dernier<330;dernier=double?0:t;if(double&&grand()){choisit(null);return normal()}choisit(cible)};
  bd.addEventListener('pointerup',lache);bd.addEventListener('pointercancel',lache);
  if(o.zoom)bd.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const[x,y]=ec(e),z=Math.min(4,Math.max(1,Z.z*Math.exp(-e.deltaY*.01))),g=z/Z.z;cadre(z,x-(x-Z.x)*g,y-(y-Z.y)*g)},{passive:false});
  for(const q of l)q.e.tabIndex=0;
  bd.addEventListener('keydown',e=>{const q=l.find(q=>q.e===document.activeElement),d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(!q||!d)return;e.preventDefault();q.x+=d[0];q.y+=d[1];pl(q);o.garde();if(sel!==q)choisit(q)});
  o.vue(null,false);
  return{normal,derriere(){if(!sel)return;sel.z=Math.min(...l.map(q=>q.z))-1;pl(sel);o.garde();choisit(null)},remet(ref){for(const q of l){const v=ref.find(a=>a.cle===q.cle);if(v)Object.assign(q,{x:v.x,y:v.y,r:v.r,s:v.s,z:v.z});pl(q)}bd.classList.add('glisse');setTimeout(()=>bd.classList.remove('glisse'),500);choisit(null)}}
}
const bt=(t,o,c='')=>el('button',{type:'button',textContent:t,onclick:o,className:c});

// ---- Look en grand
let sig='',tour=0;
const vide=z=>{sig='';tour++;z.replaceChildren()};
async function monte(z,k,discret){
  const s=empreinte({...k,pose:0});if(s===sig&&z.firstChild)return;const neuf=!discret||!sig;sig=s;const t=++tour;
  const{l,photo}=await charge(k,760);if(t!==tour)return;
  const H=HB(k),couche=el('div',{className:'couche'}),bd=el('div',{className:'collage'+(neuf&&!doux.matches?' tombe':'')},couche),[f]=toile(10,10);f.className='fond';couche.append(f);bd.style.aspectRatio='1000/'+H;bd.style.setProperty('--rap',1000/H);
  l.sort((a,b)=>a.z-b.z).forEach((q,i)=>couche.append(pieceDom(q,H,i)));
  let large=0,net=false;const peint=w=>{f.width=w;f.height=Math.round(w*H/1000);peintFond(f,k,l,photo)};
  new ResizeObserver(()=>{const w=net?1700:Math.round(bd.clientWidth*Math.min(2,devicePixelRatio||1));if(!w||Math.abs(w-large)<3)return;large=w;peint(w)}).observe(bd);
  const barre=el('div',{className:'outils'});let attente;const garde=()=>{clearTimeout(attente);attente=setTimeout(()=>QG.garde.gardePose(k),500)};
  const m=manip(bd,couche,l,H,{zoom:true,garde(){k.pose=releve(l);garde()},
    vue(sel,grand){barre.replaceChildren(...(sel?[bt('Mettre derrière',()=>m.derriere()),bt('Remettre en place',()=>{k.pose=null;m.remet(pose0(k));garde()})]:[...(grand?[bt('Taille normale',()=>m.normal())]:[]),bt('Papier',()=>QG.garde.ouvreDecor(k)),bt('Ma tête',()=>QG.garde.ouvreTete())]))},
    async net(){if(net)return;net=true;large=1700;peint(1700);for(const q of l)try{const d=await decoupe(q.u,1400);reserve.delete(1400+q.u);if(!bd.isConnected)return;q.e.querySelector('canvas').replaceWith(montre(d))}catch{}}}); // photos plus fines dès qu'on zoome
  z.replaceChildren(bd,barre)
}

// ---- La une : tête, vêtements et mise en page au choix, ou automatique
const VU=['pull','haut','robe','veste','bas'],base1=()=>Math.max(1140,HP);
function choixUne(){
  const u=QG.garde.une()||{},v=vedette(),auto=(v?.ids||[]).filter(i=>VU.includes(O().get(i)?.cat)),ok=(u.ids||[]).filter(i=>{const p=O().get(i);return p&&p.etat!=='vendu'}),main=!!u.ids&&(ok.length>0||!u.ids.length);
  return{ids:main?ok:auto,tete:u.tete||undefined,pose:u.pose||null,main}
}
async function listeUne(c,H,pose=c.pose){
  const l=pose0({ids:c.ids,tete:c.tete}),S=H/1290,o=[];for(const q of l)try{q.d=await decoupe(q.u,760);mesure(q,q.d);o.push(q)}catch{}
  const cx=o.find(q=>q.tete)?.x??o[0]?.x??500;for(const q of o){q.x=500+(q.x-cx)*1.08*S;q.y=Math.min(H-60,118+q.y*S);q.W*=1.08*S;q.H*=1.08*S;q.scotch=null;const v=pose?.[q.cle];if(v){q.x=v.x;q.y=v.y*H/1500;q.r=v.r;q.s=v.s;q.z=v.z}}
  return o.sort((a,b)=>a.z-b.z)
}
function fondUne(e,w,H,lien){ // tout sauf les pièces
  const k=w/1000,h=hasard(graine('une')),[f,x]=toile(w,w*H/1000);f.className='fond';x.save();x.scale(k,k);x.fillStyle='#d65434';x.fillRect(0,0,1000,H);dechire(x,k,[[-60,H*.62],[1060,H*.54],[1060,H+60],[-60,H+60]],'#f0be46',h,['#dc9a2c',H*.6,H*1.2]);x.restore();couvre(x,1000,H,k);
  const vis=O().pieces.filter(p=>!QG.garde.vente(p)).length,m=new Date(),nom=el('div',{className:'une'},el('span',{textContent:'Le magazine de ton placard'}),el('span',{textContent:`N° ${m.getMonth()+1} · ${m.toLocaleDateString('fr-FR',{month:'long'})}`})),T=titreP('DRESSING',BL,930);T.className='masthead';
  const[L,y]=toile(w,w*.3);y.scale(k,k);lettres(y,k,`${vis} pièce${vis>1?'s':''}`,34,6,470,130,'n'+vis);lettres(y,k,'0 excuse',34,136,450,130,'excuse');L.className='mots';L.style.top=(H-330)/H*100+'%';
  const top=[...new Set(pages.map(p=>p.cat).filter(Boolean))].map(c=>pages.find(p=>p.cat===c)).filter(p=>p.cat!=='vendre').sort((a,b)=>b.tot-a.tot).slice(0,2);
  e.replaceChildren(f,nom,T,L,...top.map((q,i)=>{const b=etiq(q.n,'Les '+NOMS[q.cat].toLowerCase(),q.tot+(q.cat==='chaussures'?' paire':' pièce')+(q.tot>1?'s':''),COUL[q.cat],i?500:530,H-(i?155:285),i?2:-2,lien?ev=>{ev.stopPropagation();va(pages.indexOf(q))}:null);b.style.top=(H-(i?155:285))/H*100+'%';return b}))
}
let U1=null,tourU=0;
async function ouvreUne(){U1=choixUne();$('unm').textContent='';if(!$('dun').open)$('dun').showModal();optionsUne();await apercuUne()}
let attU;const gardeUne=()=>{clearTimeout(attU);const v={ids:U1.main?U1.ids:null,tete:U1.tete||'',pose:U1.pose||null};attU=setTimeout(()=>QG.garde.gardeUne(v).catch(e=>{$('unm').textContent=O().why(e)}),350)};
async function apercuUne(){
  const t=++tourU,H=base1(),l=await listeUne(U1,H);if(t!==tourU)return;await polices;const bd=el('div',{className:'page collage'}),couche=el('div',{className:'couche'}),z=$('unp');bd.style.aspectRatio='1000/'+H;bd.append(couche);z.replaceChildren(bd);
  fondUne(couche,Math.round(bd.clientWidth*Math.min(2,devicePixelRatio||1))||600,H,false);l.forEach(q=>couche.append(pieceDom(q,H)));
  const m=manip(bd,couche,l,H,{garde(){U1.pose=Object.fromEntries(Object.entries(releve(l)).map(([k,v])=>[k,{...v,y:Math.round(v.y*1500/H*10)/10}]));gardeUne()},vue(sel){$('unb').replaceChildren(bt('Mettre derrière',()=>m.derriere()),bt('Remettre en place',async()=>{U1.pose=null;m.remet(await listeUne(U1,H,null));gardeUne()}));$('unb').firstChild.disabled=!sel}})
}
function optionsUne(){
  const R=()=>{gardeUne();optionsUne();apercuUne()},T=(nom,img,v)=>{const b=el('button',{type:'button'},img?el('img',{src:'_blob/'+encodeURIComponent(img),alt:''}):el('span',{className:'rien'}),el('span',{textContent:nom}));b.setAttribute('aria-pressed',(U1.tete||'')===v);b.onclick=()=>{U1.tete=v||undefined;R()};return b},a=QG.garde.tete();
  $('unt').replaceChildren(T('Habituelle',a?.img,''),...QG.garde.tetes().map(t=>T(t.nom,t.img,t.id)),T('Aucune',null,'non'));
  $('unauto').setAttribute('aria-pressed',!U1.main);$('unauto').onclick=()=>{U1.main=false;U1.pose=null;U1.ids=(vedette()?.ids||[]).filter(i=>VU.includes(O().get(i)?.cat));R()};
  const L=O().looks.filter(k=>!k.test&&k.ids.some(i=>O().get(i)));$('unlo').hidden=!L.length;$('unl').replaceChildren(el('option',{value:'',textContent:'Choisir un look'}),...L.map(k=>el('option',{value:k.id,textContent:k.titre||'Look'})));$('unl').onchange=()=>{const k=O().looks.find(k=>k.id===$('unl').value);if(!k)return;U1.main=true;U1.pose=null;U1.ids=k.ids.filter(i=>O().get(i));R()};
  const pos=$('unv').scrollLeft,rang=Object.keys(NOMS);$('unv').replaceChildren(...O().pieces.filter(p=>p.etat!=='vendu'&&NOMS[p.cat]).sort((a,b)=>rang.indexOf(a.cat)-rang.indexOf(b.cat)).map(p=>{const b=el('button',{type:'button'},O().pic(p),el('span',{textContent:p.nom}));b.setAttribute('aria-pressed',U1.ids.includes(p.id));b.onclick=()=>{U1.main=true;U1.ids=U1.ids.includes(p.id)?U1.ids.filter(i=>i!==p.id):[...U1.ids,p.id];$('unm').textContent=U1.ids.length>6?'Beaucoup de pièces sur la une : elles vont se cacher entre elles.':'';R()};return b}));$('unv').scrollLeft=pos
}

// ---- Magazine : une couverture, puis une rubrique par type de vêtement
const COUL={haut:'#5f93a6',pull:'#d65434',veste:'#34547a',bas:'#f0be46',robe:'#8d5a8f',chaussures:'#ec788c',accessoire:'#46745a',bijou:'#2c313b',vendre:'#d9803a',looks:'#2f6b5e'};
const NOMS={haut:'Hauts',pull:'Pulls',veste:'Vestes',bas:'Bas',robe:'Robes',chaussures:'Chaussures',accessoire:'Accessoires',bijou:'Bijoux',vendre:'À vendre',looks:'Looks'},ONG=NOMS;
const encre=c=>c==='#f0be46'||c===KRAFT||c===CREME?N:BL,PAR={chaussures:3,accessoire:3,bijou:3};
let sigM='',HP=1500,pages=[],liste=false;try{liste=localStorage.getItem('qg-dressing')==='liste'}catch{}
const sale=p=>p.etat==='pret'?'PRÊTÉ':p.dispo===false?'AU SALE':QG.garde.hors(p)?'RANGÉ':'';
function sommaire(){
  const V=QG.garde.vente,vis=O().pieces.filter(p=>!V(p)&&NOMS[p.cat]),l=[{cle:'une',type:'une'}];let n=2;
  for(const c of[...Object.keys(NOMS)]){const it=c==='vendre'?O().pieces.filter(p=>p.etat==='vendre'):c==='looks'?[]:vis.filter(p=>p.cat===c).sort((a,b)=>!!sale(a)-!!sale(b));const m=PAR[c]||2;for(let i=0;i<it.length;i+=m)l.push({cle:c+i/m,cat:c,items:it.slice(i,i+m),tot:it.length,k:i/m+1,sur:Math.ceil(it.length/m),debut:i,n:n++})}
  return l
}
function magazine(){
  const z=$('mag');if(!z)return;const plein=O().pieces.length>0,on=plein&&!liste;$('v-dressing').classList.toggle('enmag',on);$('vuem').hidden=!plein;$('vuem').textContent=liste?'Magazine':'Liste';z.hidden=!on;if(!on)return;
  if(!z.offsetParent)return;const ec=$('ecran'),cs=getComputedStyle(ec),w=pageL(),dispo=ec.clientHeight-parseFloat(cs.paddingBottom)-(z.getBoundingClientRect().top-ec.getBoundingClientRect().top+ec.scrollTop);HP=Math.round(Math.min(1.8,Math.max(1.14,dispo/w))*1000);
  const c=choixUne(),s=JSON.stringify([HP,Math.round(w),c,empreinte(c),O().pieces.map(p=>[p.id,p.nom,p.couleur,p.cat,p.marque,p.etat,p.dispo,p.range,p.saison,p.prixv,p.enligne?.date,p.seule,O().src(p).slice(-40)]),QG.garde.saison()]);if(s===sigM)return;sigM=s;
  const f=z.firstChild,av=pages[f?idx():0]?.cle;pages=sommaire();
  const fil=el('div',{className:'fil'}),on2=el('nav',{className:'onglets',ariaLabel:'Rubriques'});
  for(const p of pages){p.e=el('article',{className:'page'});p.e.style.aspectRatio='1000/'+HP;p.e.page=p;fil.append(p.e);p.fait=false}
  const cats=[...new Set(pages.map(p=>p.cat).filter(Boolean)),'looks'];
  on2.append(...cats.map(c=>{const b=el('button',{type:'button'},el('span',{textContent:ONG[c]}));b.dataset.c=c;b.style.setProperty('--c',COUL[c]);b.style.setProperty('--e',encre(COUL[c]));b.style.setProperty('--n',ONG[c].length);b.onclick=()=>c==='looks'?QG.dressing.vue('looks'):va(pages.findIndex(p=>p.cat===c));return b}));
  on2.style.setProperty('--nb',cats.length);z.replaceChildren(fil,on2);z.style.setProperty('--hp',HP/1000);
  fil.addEventListener('scroll',()=>{suit()},{passive:true});const i=Math.max(0,pages.findIndex(p=>p.cle===av));if(i)fil.scrollLeft=i*pageL();suit()
}
const pageL=()=>{const z=$('mag');return z.clientWidth>=760?z.clientWidth/2:z.clientWidth},idx=()=>Math.round($('mag').firstChild.scrollLeft/pageL());
const va=i=>$('mag').firstChild.scrollTo({left:i*pageL(),behavior:doux.matches?'auto':'smooth'});
let vuP=-1;
function suit(){
  const i=idx(),z=$('mag');pages.forEach((p,j)=>{const pres=Math.abs(j-i)<=2;if(pres&&!p.fait){p.fait=true;compose(p)}else if(p.fait&&Math.abs(j-i)>5){p.fait=false;p.e.replaceChildren()}});
  const c=pages[i]?.cat;for(const b of z.querySelectorAll('.onglets button'))b.dataset.c===c?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');vuP=i
}
const vedette=()=>{const L=O().looks.filter(k=>k.ids.filter(i=>O().get(i)).length>1),j=O().jour(Date.now());const k=L.find(k=>k.porte===j)||[...L].filter(k=>k.porte).sort((a,b)=>b.porte.localeCompare(a.porte))[0]||L.find(k=>k.fav)||L[0];if(k)return{...k,pose:null,decor:'',titre:''};
  const g=c=>O().pieces.find(p=>p.cat===c&&!QG.garde.vente(p)&&!sale(p)&&O().cutout(p));const l=[g('robe')||g('pull')||g('haut')||g('veste'),!g('robe')&&g('bas')].filter(Boolean);return l.length?{ids:l.map(p=>p.id)}:null};
const etiq=(n,nom,det,c,x,y,r,f,l)=>{const e=el('div',{className:'etiq'},el('b',{textContent:n}),el('span',{},el('strong',{textContent:nom}),el('small',{textContent:det})));e.style.cssText=`left:${x/10}%;top:${y/HP*100}%;rotate:${r}deg;--c:${c};--e:${encre(c)}`;if(l){e.classList.add('haute');e.style.width=l/10+'%'}e.onclick=f;return e};
const colle=(p,d,q,extra)=>{ // q : boîte où faire tenir la pièce
  if(q.scotch)q.scotch=bordScotch(d,q.scotch==='g');const e=Math.min(q.w/d.iw,q.h/d.ih),b=el('button',{type:'button',className:'mpiece'},montre(d));b.style.cssText=`left:${q.x/10}%;top:${q.y/HP*100}%;width:${d.w*e/10}%;z-index:${q.z||1};rotate:${q.r}deg`;if(q.scotch){const r=el('i',{className:'ruban'});r.style.cssText=`left:${q.scotch[0]*100}%;top:${q.scotch[1]*100}%;width:${150/(d.w*e)*100}%;rotate:${q.scotch[2]}deg`;b.append(r)}if(extra)b.append(extra);return b};
const titreP=(t,c,max=700)=>{const[,x]=toile(1,1);x.font='100px Mag';const s=Math.min(215,max/x.measureText(t).width*100),h=el('h2',{textContent:t});h.style.cssText=`font-size:${s/10}cqw;color:${c}`;return h};
async function compose(p){
  const e=p.e;await polices;const w=Math.round((e.clientWidth||390)*Math.min(2,devicePixelRatio||1)),[f,x]=toile(w,w*HP/1000),k=w/1000,h=hasard(graine(p.cle)),frais=()=>p.fait&&pages.includes(p);f.className='fond';x.save();x.scale(k,k);
  if(p.type==='une'){
    const l=await listeUne(choixUne(),HP);if(!frais())return;fondUne(e,w,HP,true);l.forEach(q=>e.append(pieceDom(q,HP)));e.append(el('button',{type:'button',className:'modif',textContent:'Modifier la une'}));e.onclick=ouvreUne;return
  }
  // Page de rubrique : papier crème ou papier de la couleur de la rubrique, une fois sur deux
  const c=COUL[p.cat],vif=p.k%2===0||['chaussures','bijou','robe'].includes(p.cat)&&p.k%2===1,base=vif?c:'#eee6d4',a2=c==='#f0be46'?'#34547a':'#f0be46';x.fillStyle=base;x.fillRect(0,0,1000,HP);
  if(vif){dechire(x,k,[[-60,HP*.3],[1060,HP*.23],[1060,HP*.62],[-60,HP*.68]],'#eee6d4',h,['#d9cdb4',HP*.25,HP*.95]);dechire(x,k,[[-60,HP*.79],[560,HP*.75],[520,HP+60],[-60,HP+60]],a2,h)}
  else{dechire(x,k,[[-60,HP*.19],[690,HP*.14],[650,HP*.6],[-60,HP*.64]],c,h,[ombree(c,.8),HP*.14,HP*.85]);dechire(x,k,[[410,HP*.63],[1060,HP*.6],[1060,HP*.95],[370,HP*.97]],p.cat==='veste'?'#d65434':p.cat==='bas'?'#34547a':'#34547a',h)}
  x.restore();couvre(x,1000,HP,k);
  const T=titreP(NOMS[p.cat],encre(base==='#eee6d4'?KRAFT:base)),nb=el('div',{className:'nb'+(p.sur>1?' suite':'')},el('b',{textContent:p.sur>1?`${p.k}/${p.sur}`:p.tot}),el('span',{textContent:p.sur>1?p.tot+(p.cat==='chaussures'?' paires':' pièces'):p.cat==='chaussures'?'paire'+(p.tot>1?'s':''):'pièce'+(p.tot>1?'s':'')}));nb.style.color=encre(base==='#eee6d4'?KRAFT:base);if(!vif&&p.sur<2)nb.firstChild.style.color=c==='#f0be46'?'#34547a':c;
  e.replaceChildren(f,T,nb,el('footer',{},el('span',{textContent:'Dressing'}),el('b',{textContent:p.n})));e.lastChild.style.color=encre(base==='#eee6d4'?KRAFT:base);
  const y0=215,zone=HP-y0-75,n=p.items.length,long=['bas','robe'].includes(p.cat),petit=PAR[p.cat],A=m=>(h()-.5)*2*m;
  // Légendes en quinconce, à côté de chaque pièce : lab = [x, y, largeur]
  const R=n===1?[{x:400,y:y0+zone*.44,w:680,h:zone*.78,r:-3+A(2),lab:petit?[560,y0+zone*.8,330]:[590,y0+zone*.84,320]}]
    :long?[{x:185,y:y0+zone*.42,w:320,h:zone*.8,r:-2+A(1),lab:[352,y0+zone*.05,250]},{x:752,y:y0+zone*.56,w:320,h:zone*.8,r:2+A(1),z:2,lab:[340,y0+zone*.74,250]}]
    :petit?p.items.map((_,i)=>({x:[325,625,325][i],y:y0+zone/n*(i+.47),w:n>2?540:570,h:zone/n*.86,r:[4,-5,3][i]+A(1.5),z:i+1,lab:[[622,30,622][i],y0+zone/n*(i+.3),i===1?300:290]}))
    :[{x:325,y:y0+zone*.28,w:600,h:zone*.57,r:-4+A(1.5),lab:[628,y0+zone*.06,285],scotch:'g'},{x:625,y:y0+zone*.75,w:580,h:zone*.55,r:4+A(1.5),z:2,lab:[26,y0+zone*.66,310],scotch:'d'}];
  await Promise.all(p.items.map(async(it,i)=>{const q=R[i];let d;try{d=await decoupe(O().src(it),760)}catch{}if(!frais())return;
    const t=p.cat==='vendre'?(it.enligne?'EN LIGNE':''):sale(it),ouvre=()=>O().ouvre(O().get(it.id)||it);if(d){const b=colle(it,d,q,t&&el('em',{className:'tampon'+(t==='RANGÉ'?' gris':''),textContent:t}));b.ariaLabel=it.nom+(t?', '+t.toLowerCase():'');b.onclick=ouvre;b.style.setProperty('--i',i);if(t)b.classList.add('absent');e.append(b)}
    const de=p.cat==='vendre'?QG.garde.etiquette(it):[it.couleur,it.taille,QG.garde.hors(it)?QG.garde.lieu(it):it.marque&&!it.nom.toLowerCase().includes(it.marque.toLowerCase())?it.marque:''].filter(Boolean).join(' · ')||'à compléter';e.append(etiq(p.debut+i+1,it.nom,de,[c,a2,'#34547a'][i%3]===base?N:[c,a2,'#34547a'][i%3],q.lab[0],Math.min(HP-215,q.lab[1]),(i%2?-1:1)*2+A(1),ouvre,q.lab[2]))}))
}
$('dun').addEventListener('close',()=>{tourU++;$('unp').replaceChildren()}); // rend la mémoire des images
$('vuem').onclick=()=>{liste=!liste;try{localStorage.setItem('qg-dressing',liste?'liste':'magazine')}catch{}sigM='';O().redessine();QG.haut(0)};
let dl=0;const mesureP=()=>{clearTimeout(dl);dl=setTimeout(()=>{if(!document.documentElement.classList.contains('clavier')&&!document.body.classList.contains('clavier'))magazine()},200)};addEventListener('resize',mesureP);for(const i of['prog','msg'])if($(i))new ResizeObserver(mesureP).observe($(i)); // un message au-dessus change la place disponible
QG.papier={ouvreUne,vignette,monte,vide,magazine,PAPIERS,apercu(k,c){peintFond(c,{...k,ids:k.ids||[],titre:''},[],null)}};
}
