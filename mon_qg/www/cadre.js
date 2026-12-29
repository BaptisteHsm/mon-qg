// Recadrer une photo : quatre coins qu'on déplace au doigt, bords trouvés tout seuls, image redressée. La photo entière ne quitte pas le téléphone.
{
const $=i=>document.getElementById(i),B=(a,b,t)=>a+(b-a)*t;
let S=null; // {img,w,h,g (contrastes),p: coins puis milieux haut et bas, courbe, fini}
async function lit(f){const u=URL.createObjectURL(f),i=new Image();try{i.src=u;await i.decode()}catch{URL.revokeObjectURL(u);throw Error("cette image ne peut pas être lue. Essaie avec une photo JPEG ou PNG")}
  const k=Math.min(1,2200/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);return c}
// Contrastes horizontaux et verticaux, sur une petite copie
function bords(c){const k=Math.min(1,640/Math.max(c.width,c.height)),w=Math.round(c.width*k),h=Math.round(c.height*k),t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,w,h);const d=x.getImageData(0,0,w,h).data,gx=new Float32Array(w*h),gy=new Float32Array(w*h);
  for(let y=2;y<h-2;y++)for(let i=2;i<w-2;i++){let a=0,b=0;for(let q=0;q<3;q++){let u=0,v=0;for(let e=-1;e<2;e++){u+=d[((y+e)*w+i+1)*4+q]+d[((y+e)*w+i+2)*4+q]-d[((y+e)*w+i-1)*4+q]-d[((y+e)*w+i-2)*4+q];v+=d[((y+1)*w+i+e)*4+q]+d[((y+2)*w+i+e)*4+q]-d[((y-1)*w+i+e)*4+q]-d[((y-2)*w+i+e)*4+q]}a=Math.max(a,Math.abs(u));b=Math.max(b,Math.abs(v))}gx[y*w+i]=Math.min(a,300);gy[y*w+i]=Math.min(b,300)}
  return{w,h,gx,gy,d}}
// Glisse un côté jusqu'à la ligne (ou l'arrondi) la plus nette autour de lui
function cale(G,a,b,m,R){
  const X=G.w,Y=G.h,ax=a[0]*X,ay=a[1]*Y,bx=b[0]*X,by=b[1]*Y,L=Math.hypot(bx-ax,by-ay)||1,nx=-(by-ay)/L,ny=(bx-ax)/L,g=Math.abs(nx)>Math.abs(ny)?G.gx:G.gy,r=R*Math.min(X,Y),pas=Math.max(1,r/11);
  const c0=m?((m[0]*X-(ax+bx)/2)*nx+(m[1]*Y-(ay+by)/2)*ny):0,N=34,T=[];for(let i=0;i<N;i++)T.push(.05+.9*i/(N-1));let top=-1,o=[0,0,c0];const cs=m?[-1,-.75,-.5,-.25,0,.25,.5,.75,1].map(q=>c0+q*r*1.2):[0];
  for(let u=-r;u<=r;u+=pas)for(let v=-r;v<=r;v+=pas)for(const c of cs){let s=0;for(const t of T){const e=B(u,v,t)+4*c*t*(1-t),x=B(ax,bx,t)+nx*e|0,y=B(ay,by,t)+ny*e|0;if(x>1&&y>1&&x<X-2&&y<Y-2)s+=Math.min(g[y*X+x],150)}s*=1-.14*(Math.abs(u)+Math.abs(v))/(2*r);if(s>top){top=s;o=[u,v,c]}}
  return{a:[(ax+nx*o[0])/X,(ay+ny*o[0])/Y],b:[(bx+nx*o[1])/X,(by+ny*o[1])/Y],c:o[2],n:[nx/X,ny/Y],force:top/N/150}
}
const croise=(p,q,r,s)=>{const d=(p[0]-q[0])*(r[1]-s[1])-(p[1]-q[1])*(r[0]-s[0]);if(Math.abs(d)<1e-9)return q;const a=p[0]*q[1]-p[1]*q[0],b=r[0]*s[1]-r[1]*s[0];return[(a*(r[0]-s[0])-(p[0]-q[0])*b)/d,(a*(r[1]-s[1])-(p[1]-q[1])*b)/d]};
const serre=p=>p.map(v=>Math.max(0,Math.min(1,v)));
function ajuste(G,P,courbe,R){ // P : hg, hd, bd, bg, milieu haut, milieu bas
  const h=cale(G,P[0],P[1],courbe&&P[4],R),d=cale(G,P[1],P[2],null,R),b=cale(G,P[3],P[2],courbe&&P[5],R),g=cale(G,P[0],P[3],null,R),q=[croise(g.a,g.b,h.a,h.b),croise(h.a,h.b,d.a,d.b),croise(d.a,d.b,b.a,b.b),croise(b.a,b.b,g.a,g.b)].map(serre);
  const mil=(u,v,s)=>serre([(u[0]+v[0])/2+s.n[0]*s.c,(u[1]+v[1])/2+s.n[1]*s.c]);const r=[...q,mil(q[0],q[1],h),mil(q[3],q[2],b)];r.f=h.force+d.force+b.force+g.force;return r}
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1],[(x0+x1)/2,y0],[(x0+x1)/2,y1]];
// Sans silhouette : plusieurs cadres de départ, on garde celui dont les quatre bords sont les plus nets
function seul(G,courbe,mince){let t=null;const X=courbe?[.2,.27,.34]:mince?[.2,.3,.4]:[.08,.18,.28],Y=courbe?[[.2,.62],[.3,.75],[.4,.85]]:[[.05,.95],[.1,.8],[.14,.88],[.22,.78]];for(const a of X)for(const b of X)for(const[c,d]of Y){const p=rect(a,c,1-b,d);if(courbe){p[4][1]-=.012;p[5][1]+=.018}const r=ajuste(G,p,courbe,.07),w=r[1][0]-r[0][0],h=r[3][1]-r[0][1];if(w<.12||h<.12||r[2][0]-r[3][0]<.12||r[2][1]-r[1][1]<.12)continue;const s=r.f*(1+.35*Math.sqrt(w*h));if(!t||s>t.s)t={s,r}}return t?ajuste(G,t.r,courbe,.018):null}
// Étiquette : entre les deux flancs de la bouteille, on cherche les deux arrondis les plus nets et ce qui les sépare du verre
function etiq(G,x0,x1,a,b){const X=G.w,Y=G.h,w=(x1-x0)*X,P=[],lum=(x,y)=>{const n=((y|0)*X+(x|0))*4;return G.d[n]*.3+G.d[n+1]*.59+G.d[n+2]*.11},N=26;
  for(let y=a;y<=b;y+=.006){let t={s:0,c:0,i:0};for(let c=-.12;c<=.121;c+=.02){let s=0,i=0;for(let k=0;k<N;k++){const u=.08+.84*k/(N-1),x=x0*X+u*w,q=y*Y+4*c*w*u*(1-u);if(q<8||q>Y-9)continue;let m=0;for(let e=-1;e<2;e++)m=Math.max(m,G.gy[((q|0)+e)*X+(x|0)]);s+=Math.min(m,160);i+=lum(x,q+6)-lum(x,q-6)}s/=N;if(s>t.s)t={s,c,i:i/N}}P.push([y,t])}
  let o=null;for(const[y,h]of P)for(const[z,l]of P){const H=(z-y)*Y;if(H<w*.45||H>w*1.9)continue;const net=h.i*l.i<0?1.35:.8,s=(h.s+l.s)*net+Math.min(h.s,l.s)*.8+20*Math.min(1,H/w);if(!o||s>o.s)o={s,y,z,h:h.c,l:l.c}}
  if(!o)return null;const p=rect(x0,o.y,x1,o.z);p[4][1]=o.y+o.h*w/Y;p[5][1]=o.z+o.l*w/Y;return p}
function depuisMasque(m,N,courbe,G){let n=0,t=[[9,9],[-9,9],[-9,-9],[9,-9]],s=[9,9,9,9];const v=(x,y)=>m[y*N+x]>.5;
  if(courbe){let a=N,b=0;for(let y=0;y<N;y++)for(let x=0;x<N;x+=2)if(v(x,y)){a=Math.min(a,y);b=Math.max(b,y);n++}if(n<N*2)return null;let L=[];for(let y=a;y<=b;y++){let i=N,j=-1;for(let x=0;x<N;x++)if(v(x,y)){i=Math.min(i,x);j=Math.max(j,x)}if(j>i)L.push([j-i,i/N,j/N])}L.sort((p,q)=>q[0]-p[0]);const m=L[L.length>>2];return m&&etiq(G,m[1]+(m[2]-m[1])*.03,m[2]-(m[2]-m[1])*.03,Math.max(.01,a/N),Math.min(.99,b/N))}
  for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(v(x,y)&&v(x+1,y)&&v(x,y+1)&&v(x-1,y)&&v(x,y-1)){n++;[x+y,-x+y,-x-y,x-y].forEach((q,i)=>{if(q<(s[i]===9?1e9:s[i])){s[i]=q;t[i]=[x/N,y/N]}})}
  return n>N*N*.02?[...t,[(t[0][0]+t[1][0])/2,(t[0][1]+t[1][1])/2],[(t[3][0]+t[2][0])/2,(t[3][1]+t[2][1])/2]]:null}
// Proportions réelles d'un rectangle vu de biais (centre de l'image pris comme axe de l'objectif)
function proportion(P,w,h){const c=(p)=>[p[0]*w-w/2,p[1]*h-h/2,1],[m1,m2,m4,m3]=P.slice(0,4).map(c),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],d=(a,b)=>Math.hypot((a[0]-b[0])*w,(a[1]-b[1])*h);
  const simple=(d(P[0],P[1])+d(P[3],P[2]))/(d(P[0],P[3])+d(P[1],P[2]));const k2=D(X(m1,m4),m3)/D(X(m2,m4),m3),k3=D(X(m1,m4),m2)/D(X(m3,m4),m2),n2=m2.map((v,i)=>k2*v-m1[i]),n3=m3.map((v,i)=>k3*v-m1[i]);if(Math.abs(n2[2]*n3[2])<1e-4)return simple;
  const f2=-(n2[0]*n3[0]+n2[1]*n3[1])/(n2[2]*n3[2]),M=Math.max(w,h);if(!(f2>M*M*.35&&f2<M*M*9))return simple;const N=n=>(n[0]*n[0]+n[1]*n[1])/f2+n[2]*n[2],r=Math.sqrt(N(n2)/N(n3));return r>simple*.7&&r<simple*1.45?r:simple}
function redresse(c,P,courbe,max){
  const w=c.width,h=c.height,dd=(a,b)=>Math.hypot((a[0]-b[0])*w,(a[1]-b[1])*h),r=courbe?dd(P[0],P[1])*1.16/((dd(P[0],P[3])+dd(P[1],P[2]))/2):proportion(P,w,h),H=Math.round(Math.min(max,Math.max(dd(P[0],P[3]),dd(P[1],P[2])),r>1?max/r:1e9)),W=Math.max(8,Math.round(H*r)),s=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d'),im=x.createImageData(W,H),Q=P.map(p=>[p[0]*w,p[1]*h]);
  // projection du carré unité vers la photo
  const[a,b,cc,d]=Q,dx1=b[0]-cc[0],dx2=d[0]-cc[0],dx3=a[0]-b[0]+cc[0]-d[0],dy1=b[1]-cc[1],dy2=d[1]-cc[1],dy3=a[1]-b[1]+cc[1]-d[1],z=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/z,q=(dx1*dy3-dx3*dy1)/z,m=[b[0]-a[0]+g*b[0],d[0]-a[0]+q*d[0],a[0],b[1]-a[1]+g*b[1],d[1]-a[1]+q*d[1],a[1]];
  const arc=(p,n,e,t)=>{const c=n[1]-(p[1]+e[1])/2;return B(p[1],e[1],t)+4*c*t*(1-t)};
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=.004+.992*i/(W-1),v=.004+.992*j/(H-1);let X,Y;
    if(courbe){const t=.5+Math.sin((u-.5)*2*1.19)/(2*Math.sin(1.19));X=B(B(a[0],d[0],v),B(b[0],cc[0],v),t);Y=B(arc(a,Q[4],b,t),arc(d,Q[5],cc,t),v)}else{const k=g*u+q*v+1;X=(m[0]*u+m[1]*v+m[2])/k;Y=(m[3]*u+m[4]*v+m[5])/k}
    X=Math.max(0,Math.min(w-1.01,X));Y=Math.max(0,Math.min(h-1.01,Y));const x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,n=(y0*w+x0)*4,l=(j*W+i)*4;for(let e=0;e<3;e++)im.data[l+e]=(s[n+e]*(1-fx)+s[n+4+e]*fx)*(1-fy)+(s[n+w*4+e]*(1-fx)+s[n+w*4+4+e]*fx)*fy;im.data[l+3]=255}
  x.putImageData(im,0,0);return o}
// Couleurs du bord et de l'écriture, pour dessiner ce que la photo ne montre pas
function couleurs(c){const t=document.createElement('canvas');t.width=40;t.height=60;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,40,60);const d=x.getImageData(0,0,40,60).data,bord=[],T=new Map();for(let y=0;y<60;y++)for(let i=0;i<40;i++){const n=(y*40+i)*4,p=[d[n],d[n+1],d[n+2]];if(i<3||i>36)bord.push(p);const k=p.map(v=>v>>5).join();const e=T.get(k)||[0,0,0,0];e[0]++;for(let q=0;q<3;q++)e[q+1]+=p[q];T.set(k,e)}
  const med=[0,1,2].map(q=>bord.map(p=>p[q]).sort((a,b)=>a-b)[bord.length>>1]),lum=p=>.3*p[0]+.59*p[1]+.11*p[2],hex=p=>'#'+p.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');let top=0,en=lum(med)>140?[26,24,22]:[244,240,232];for(const e of T.values()){const p=[1,2,3].map(q=>e[q]/e[0]),k=Math.abs(lum(p)-lum(med)),vif=Math.max(...p)-Math.min(...p);if(e[0]<12||k<85)continue;const s=Math.sqrt(e[0])*(k+vif);if(s>top){top=s;en=p}}return{fond:hex(med),encre:hex(en)}}
// ---- La feuille
function dessine(){if(!S)return;const c=$('cac'),z=S.z,D=S.dpr,x=c.getContext('2d');x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,z.w,z.h);x.drawImage(S.img,0,0,z.w,z.h);const P=S.p.map(p=>[p[0]*z.w,p[1]*z.h]),trace=()=>{x.beginPath();x.moveTo(...P[0]);const co=(a,m,b)=>[2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2];if(S.courbe){x.quadraticCurveTo(...co(P[0],P[4],P[1]),...P[1]);x.lineTo(...P[2]);x.quadraticCurveTo(...co(P[2],P[5],P[3]),...P[3])}else for(const i of[1,2,3])x.lineTo(...P[i]);x.closePath()};
  x.save();x.beginPath();x.rect(0,0,z.w,z.h);x.fillStyle='#000a';x.save();trace();x.restore();x.rect(0,0,z.w,z.h);x.fill('evenodd');x.restore();trace();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();
  const acc=getComputedStyle(document.documentElement).getPropertyValue('--acc')||'#64d2ff';(S.courbe?P:P.slice(0,4)).forEach((p,i)=>{x.beginPath();x.arc(p[0],p[1],i>3?8:11,0,7);x.fillStyle=S.pris===i?'#fff':acc;x.fill();x.lineWidth=2.5;x.strokeStyle='#fff';x.stroke()});
  if(S.pris!=null){const p=P[S.pris],r=46,cx=p[0]<z.w/2?z.w-r-8:r+8,cy=r+8,k=2.6;x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle='#000';x.fill();x.clip();x.drawImage(S.img,cx-p[0]*k,cy-p[1]*k,z.w*k,z.h*k);x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-10,cy);x.lineTo(cx+10,cy);x.moveTo(cx,cy-10);x.lineTo(cx,cy+10);x.stroke();x.restore();x.beginPath();x.arc(cx,cy,r,0,7);x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}}
function taille(){const c=$('cac'),l=c.parentElement.clientWidth,k=Math.min(l/S.img.width,innerHeight*.56/S.img.height),w=Math.round(S.img.width*k),h=Math.round(S.img.height*k),D=Math.min(3,devicePixelRatio||1);S.z={w,h};S.dpr=D;c.style.width=w+'px';c.style.height=h+'px';c.width=w*D;c.height=h*D;dessine()}
async function devine(s){const G=s.g=bords(s.img);s.p=rect(...(s.courbe?[.25,.3,.75,.78]:s.mince?[.3,.12,.7,.88]:[.14,.1,.86,.9]));if(s.courbe){s.p[4][1]-=.01;s.p[5][1]+=.02}dessine();
  // La silhouette donne une première idée, les contrastes calent les bords. Le doigt a toujours le dernier mot
  if(QG.silhouette){$('cam').textContent='Je cherche les bords…';try{const N=320,t=document.createElement('canvas');t.width=t.height=N;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(s.img,0,0,N,N);const d=x.getImageData(0,0,N,N).data,b=new Uint8Array(N*N*3);for(let i=0;i<N*N;i++)for(let k=0;k<3;k++)b[i*3+k]=d[i*4+k];const m=await Promise.race([QG.silhouette(b),new Promise((_,ko)=>setTimeout(()=>ko(0),20000))]),p=depuisMasque(m,N,s.courbe,G);if(S!==s||s.touche)return;if(p){let r=ajuste(G,ajuste(G,p,s.courbe,.05),s.courbe,.018);if(!s.courbe){const q=seul(G,false,s.mince),n=r=>r.f*(1+.2*Math.sqrt(Math.max(0,(r[1][0]-r[0][0])*(r[3][1]-r[0][1]))));if(q&&n(q)>n(r)*1.05)r=q}s.p=r;s.trouve=true}}catch{}}
  if(S===s&&!s.trouve&&!s.touche){const p=seul(G,s.courbe,s.mince);if(p){s.p=p;s.trouve=true}}
  if(S===s){$('cam').textContent=s.trouve?'Vérifie les coins, déplace-les si besoin.':'Place les coins sur les bords.';dessine()}}
const c=$('cac');
c.addEventListener('pointerdown',e=>{if(!S)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/S.z.w,y=(e.clientY-r.top)/S.z.h,n=S.courbe?6:4;let k=null,d=1e9;for(let i=0;i<n;i++){const q=Math.hypot((S.p[i][0]-x)*S.z.w,(S.p[i][1]-y)*S.z.h);if(q<d){d=q;k=i}}if(d>70)return;e.preventDefault();S.pris=k;S.touche=true;S.e=[S.p[k][0]-x,S.p[k][1]-y];try{c.setPointerCapture(e.pointerId)}catch{}dessine()});
c.addEventListener('pointermove',e=>{if(S?.pris==null)return;const r=c.getBoundingClientRect(),k=S.pris,a=S.p[k],n=serre([(e.clientX-r.left)/S.z.w+S.e[0],(e.clientY-r.top)/S.z.h+S.e[1]]),dx=(n[0]-a[0])/2,dy=(n[1]-a[1])/2;S.p[k]=n;if(k<2)S.p[4]=serre([S.p[4][0]+dx,S.p[4][1]+dy]);else if(k<4)S.p[5]=serre([S.p[5][0]+dx,S.p[5][1]+dy]);dessine()});
for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>{if(S){S.pris=null;dessine()}});
$('cat').onclick=()=>{if(!S)return;const t=document.createElement('canvas');t.width=S.img.height;t.height=S.img.width;const x=t.getContext('2d');x.translate(t.width,0);x.rotate(Math.PI/2);x.drawImage(S.img,0,0);S.img=t;S.touche=false;S.trouve=false;S.p=rect(.1,.1,.9,.9);taille();devine(S)};
$('caa').onclick=()=>{if(!S?.g)return;S.p=ajuste(S.g,S.p,S.courbe,.045);S.touche=true;dessine()};
$('cao').onclick=()=>{const s=S;if(!s)return;try{const o=redresse(s.img,s.p,s.courbe,s.max);if(o.width<40||o.height<40){$('cam').textContent='Le cadre est trop petit.';return}o.toBlob(b=>{S=null;$('dcad').close();s.ok({blob:b,r:o.height/o.width,...couleurs(o)})},'image/jpeg',.88)}catch(e){$('cam').textContent="Ça n'a pas marché : "+(e?.message||'erreur inconnue')+'.'}};
$('dcad').addEventListener('close',()=>{if(S){const s=S;S=null;s.ok(null)}});addEventListener('resize',()=>{if(S)taille()});
QG.cadre=async(f,{titre,courbe=false,mince=false,max=1100}={})=>{const img=await lit(f);return new Promise(ok=>{S={img,courbe,mince,max,ok,p:rect(.1,.1,.9,.9)};$('cah').textContent=titre||'Recadrer';$('dcad').showModal();taille();devine(S)})};
QG.reduit=async(f,m=1600)=>{const c=await lit(f),k=Math.min(1,m/Math.max(c.width,c.height)),t=document.createElement('canvas');t.width=Math.round(c.width*k);t.height=Math.round(c.height*k);t.getContext('2d').drawImage(c,0,0,t.width,t.height);return new Promise(r=>t.toBlob(r,'image/jpeg',.85))};
// Image de boutique : boîte posée sur un fond uni. droit = quatre bords bien droits, la boîte est vue de face
function surFond(c){const k=Math.min(1,480/Math.max(c.width,c.height)),w=Math.round(c.width*k),h=Math.round(c.height*k),t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,w,h);const d=x.getImageData(0,0,w,h).data,B=[];
  for(let i=0;i<w;i++)B.push(i*4,((h-1)*w+i)*4);for(let i=0;i<h;i++)B.push(i*w*4,(i*w+w-1)*4);const f=[0,1,2].map(q=>B.map(n=>d[n+q]).sort((a,b)=>a-b)[B.length>>1]),e=n=>Math.max(Math.abs(d[n]-f[0]),Math.abs(d[n+1]-f[1]),Math.abs(d[n+2]-f[2]));
  if(B.filter(n=>e(n)<20).length<B.length*.85)return null;const G=[],D=[],H=[],L=[];for(let y=0;y<h;y++){let a=-1,b=-1;for(let i=0;i<w;i++)if(e((y*w+i)*4)>26){if(a<0)a=i;b=i}if(b-a>w*.12){G.push(a);D.push(b)}}for(let i=0;i<w;i++){let a=-1,b=-1;for(let y=0;y<h;y++)if(e((y*w+i)*4)>26){if(a<0)a=y;b=y}if(b-a>h*.12){H.push(a);L.push(b)}}
  if(G.length<h*.15||H.length<w*.15)return null;const med=l=>[...l].sort((a,b)=>a-b)[l.length>>1],m=[med(G),med(H),med(D),med(L)],tol=Math.max(2,Math.min(w,h)*.012),part=(l,v)=>l.filter(q=>Math.abs(q-v)<=tol).length/l.length,net=Math.min(part(G,m[0]),part(H,m[1]),part(D,m[2]),part(L,m[3]));
  return{p:rect(m[0]/w,m[1]/h,(m[2]+1)/w,(m[3]+1)/h),droit:net>.86,net}}
const sort=async(o)=>({blob:await new Promise(k=>o.toBlob(k,'image/jpeg',.9)),r:o.height/o.width,...couleurs(o)});
// vue : plein (l'image est la boîte), face ou biais. sur = pas besoin de vérifier
QG.boiteSeule=async(f,vue)=>{const c=await lit(f),u=surFond(c);if(u?.droit)return{...await sort(redresse(c,u.p,false,1000)),sur:true};if(vue==='plein'&&!u)return{...await sort(redresse(c,rect(0,0,1,1),false,1000)),sur:true};
  let p=seul(bords(c),false);if(!p)return null;const a=[0,1,2,3].reduce((s,i)=>s+p[i][0]*p[(i+1)%4][1]-p[(i+1)%4][0]*p[i][1],0)/2;if(Math.abs(a)<.08)return null;return{...await sort(redresse(c,p,false,1000)),sur:false}};
QG.essaiCadre={surFond,etiq,seul,bords,ajuste,depuisMasque,redresse,lit,proportion};
}
