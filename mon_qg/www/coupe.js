// Détourage du seul vêtement et charte des tailles
{
const O=()=>QG.outil,G=768,HABITS=['haut','pull','veste','bas','robe'];
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return[c,c.getContext('2d',{willReadFrequently:true})]};
const cadre=(A,w,h,s=127)=>{let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A(y*w+x)>s){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return x1<0?null:[x0,y0,x1,y1]};
// Garde les zones de plus de `part` de la plus grande
function zones(M,part,plus){const v=new Int32Array(G*G),t=[0];for(let i=0;i<G*G;i++)if(M[i]&&!v[i]){const id=t.length,q=[i];v[i]=id;let n=0;while(q.length){const j=q.pop(),x=j%G;n++;for(const k of[x?j-1:-1,x<G-1?j+1:-1,j-G,j+G])if(k>=0&&k<G*G&&M[k]&&!v[k]){v[k]=id;q.push(k)}}t.push(n)}
  const g=Math.max(...t),r=new Uint8Array(G*G);for(let i=0;i<G*G;i++)if(v[i]&&t[v[i]]>=(plus?Math.min(plus,g):g*part))r[i]=1;return r}
// Vote des voisins : lisse les bords et bouche les petits trous
function vote(M,R,s=.5){const S=new Int32Array((G+1)*(G+1));for(let y=0;y<G;y++){let l=0;for(let x=0;x<G;x++){l+=M[y*G+x];S[(y+1)*(G+1)+x+1]=S[y*(G+1)+x+1]+l}}const r=new Uint8Array(G*G);
  for(let y=0;y<G;y++)for(let x=0;x<G;x++){const a=Math.max(0,x-R),b=Math.min(G,x+R+1),c=Math.max(0,y-R),d=Math.min(G,y+R+1);r[y*G+x]=S[d*(G+1)+b]-S[c*(G+1)+b]-S[d*(G+1)+a]+S[c*(G+1)+a]>(b-a)*(d-c)*s?1:0}return r}
const moyenne=(px,l)=>{const m=[0,0,0],v=[0,0,0];for(const i of l)for(let k=0;k<3;k++)m[k]+=px[i*4+k];for(let k=0;k<3;k++)m[k]/=l.length;for(const i of l)for(let k=0;k<3;k++)v[k]+=(px[i*4+k]-m[k])**2;return{m,s:v.map(x=>Math.sqrt(x/l.length)+5)}};
const loin=(px,i,c)=>c.m.reduce((t,m,k)=>t+((px[i*4+k]-m)/c.s[k])**2,0)+2*c.s.reduce((t,s)=>t+Math.log(s),0);
async function isole(m,cat){ // m = {im, mc} du détourage simple. Rend le masque du vêtement s'il est porté, null s'il est seul
  const w=m.mc.width,h=m.mc.height,A=m.mc.getContext('2d').getImageData(0,0,w,h).data,b=cadre(i=>A[i*4+3],w,h);if(!b)return null;
  const c=Math.max(b[2]-b[0],b[3]-b[1])*1.08,ox=(b[0]+b[2])/2-c/2,oy=(b[1]+b[3])/2-c/2,k=G/c,[a,x]=cv(G,G),[s,y]=cv(G,G);
  x.imageSmoothingQuality=y.imageSmoothingQuality='high';y.drawImage(m.mc,-ox*k,-oy*k,w*k,h*k);const S=y.getImageData(0,0,G,G).data;
  x.drawImage(m.im,-ox*k,-oy*k,w*k,h*k);x.globalCompositeOperation='destination-in';x.drawImage(s,0,0);x.globalCompositeOperation='destination-over';x.fillStyle='#ebebeb';x.fillRect(0,0,G,G);
  const px=x.getImageData(0,0,G,G).data,rvb=new Uint8Array(G*G*3);for(let i=0;i<G*G;i++)for(let j=0;j<3;j++)rvb[i*3+j]=px[i*4+j];
  const K=await QG.vetement(rvb),haut=cat!=='bas',n=[0,0,0,0];let corps=0;for(let i=0;i<G*G;i++)if(S[i*4+3]>127){corps++;n[K[i]]++}else K[i]=0;
  // Robe et haut se confondent parfois : la catégorie tranche
  const cible=cat==='robe'?(n[3]>corps*.15?[3]:[1,2,3]):haut?[1,3]:[2],autre=cat==='robe'?[]:haut?[2]:[1,3];if(cat==='bas'&&n[2]<corps*.08&&n[3]>corps*.2){cible.push(3);autre.pop()}
  const est=l=>i=>l.includes(K[i]),T=est(cible),L=est(autre);let nt=0,nl=0,y0=G;for(let i=0;i<G*G;i++){if(T(i)){nt++}if(L(i))nl++}
  if(nt<corps*.05)return{doute:true};
  const lignes=new Int32Array(G);for(let i=0;i<G*G;i++)if(T(i))lignes[i/G|0]++;y0=lignes.findIndex(v=>v>G*.02);let dessus=0;for(let i=0;i<Math.max(0,y0-2)*G;i++)if(S[i*4+3]>127&&!K[i])dessus++;
  // Le modèle laisse parfois un coin de tissu : il faut de la peau au-dessus, ou un autre vêtement bien visible
  const porte=haut?dessus>corps*.025||nl>corps*.18:dessus>corps*.03||nl>corps*.12;if(!porte)return null;
  let M=new Uint8Array(G*G);for(let i=0;i<G*G;i++)M[i]=T(i)?1:0;
  // Pull et pantalon foncés : le modèle voit parfois un seul vêtement. Le bas de l'image sert alors de témoin de couleur
  if(haut&&cat!=='robe'&&nl<nt*.05){const bt=cadre(i=>T(i)?255:0,G,G),h=bt[3]-bt[1],a=[],b=[];for(let i=0;i<G*G;i+=3){const Y=i/G|0;if(!T(i)||S[i*4+3]<240)continue;if(Y>bt[1]+h*.15&&Y<bt[1]+h*.5)a.push(i);else if(Y>bt[3]-h*.12)b.push(i)}
    if(a.length>200&&b.length>100){const ca=moyenne(px,a),cb=moyenne(px,b),d=Math.max(...ca.m.map((m,k)=>Math.abs(m-cb.m[k])/Math.max(6,(ca.s[k]+cb.s[k])/2)));let n=0;const p=new Uint8Array(G*G);for(let i=0;i<G*G;i++)if(T(i)&&(i/G|0)>bt[1]+h*.5&&loin(px,i,cb)<loin(px,i,ca))p[i]=1;const z=zones(vote(p,6),.5);for(let i=0;i<G*G;i++)n+=z[i];
      QG.coupe.dernier={ecart:+d.toFixed(2),part:+(n/nt).toFixed(3)};if(d>1.4&&n>nt*.06&&n<nt*.45)for(let i=0;i<G*G;i++)if(z[i]){K[i]=2;M[i]=0;nl++}}}
  const M0=M.slice(); // avis du modèle, avant la couleur
  if(nl>corps*.02){ // deux vêtements qui se touchent : la couleur départage la zone de contact
    const bt=cadre(i=>T(i)?255:0,G,G),mi=haut?bt[1]+(bt[3]-bt[1])*.5:bt[1]+(bt[3]-bt[1])*.4,a=[],b=[];for(let i=0;i<G*G;i+=3){const Y=i/G|0;if(S[i*4+3]<240)continue;if(T(i)&&(haut?Y<mi:Y>mi))a.push(i);if(L(i))b.push(i)}
    if(a.length>200&&b.length>200){const ca=moyenne(px,a),cb=moyenne(px,b),ecart=Math.max(...ca.m.map((m,k)=>Math.abs(m-cb.m[k])/Math.max(6,(ca.s[k]+cb.s[k])/2)));
      if(ecart>.8){const p=new Uint8Array(G*G),z=(i,Y)=>haut?Y>mi:Y<mi;for(let i=0;i<G*G;i++){const Y=i/G|0;if((T(i)||L(i)||!K[i]&&S[i*4+3]>200&&z(i,Y)&&loinPeau(px,i))&&z(i,Y))p[i]=loin(px,i,ca)+(T(i)?0:4)<loin(px,i,cb)+(L(i)?0:4)?1:0;else p[i]=M[i]}M=vote(p,9);for(let i=0;i<G*G;i++)if(S[i*4+3]<60)M[i]=0;else if(M0[i]&&p[i])M[i]=1}}
    // Au-delà de l'ourlet, plus rien : première ligne où l'autre vêtement domine au milieu du corps
    const cx=(bt[0]+bt[2])/2,dw=(bt[2]-bt[0])*.22,dom=Y=>{let t=0,l=0;for(let X=Math.round(cx-dw);X<cx+dw;X++){const i=Y*G+X;if(M[i])t++;else if(S[i*4+3]>127)l++}return l>t*1.2&&l>dw*.5};
    if(haut)for(let Y=Math.round(mi);Y<G-8;Y++)if([0,3,6,8].every(d=>dom(Y+d))){for(let i=Y*G;i<G*G;i++)M[i]=0;break}
    if(!haut)for(let Y=Math.round(mi);Y>8;Y--)if([0,3,6,8].every(d=>dom(Y-d))){for(let i=0;i<=Y*G;i++)M[i]=0;break}
  }
  // Morceaux oubliés par le modèle : même couleur, dans la silhouette, à la hauteur du vêtement et reliés à lui
  {const a=[];for(let i=0;i<G*G;i+=5)if(M[i]&&S[i*4+3]>240)a.push(i);const bt=cadre(i=>M[i]?255:0,G,G);if(a.length>300&&bt){const c=moyenne(px,a),q=new Uint8Array(G*G),h0=Math.max(0,bt[1]-(haut?0:8)),h1=bt[3];
    for(let i=h0*G;i<(h1+1)*G;i++)q[i]=M[i]||(!K[i]&&S[i*4+3]>140&&loinPeau(px,i)&&c.m.every((m,k)=>Math.abs(px[i*4+k]-m)<Math.max(20,c.s[k]*2.2)))?1:0;
    const o=vote(q,3),z=zones(o.map((v,i)=>v||M[i]?1:0),.5);let n=0,t=0;for(let i=0;i<G*G;i++){if(z[i]&&!M[i])n++;t+=M[i]}if(n<t*.8)for(let i=0;i<G*G;i++)if(z[i])M[i]=1}}
  // Mains et cou pris dans le vêtement, sauf si le tissu a lui-même une couleur de peau
  {const a=[];for(let i=0;i<G*G;i+=5)if(M[i]&&S[i*4+3]>240)a.push(i);if(a.length>200){const c=moyenne(px,a),t=new Uint8ClampedArray([...c.m,255]);if(loinPeau(t,0)){const p=vote(M.map((v,i)=>v&&!loinPeau(px,i)?1:0),2,.45);for(let i=0;i<G*G;i++)if(p[i])M[i]=0}}}
  M=zones(vote(M,2),.06);const V=zones(M.map(v=>1-v),0,800);for(let i=0;i<G*G;i++)if(!V[i])M[i]=1;
  const[mk,mx]=cv(G,G),o=mx.createImageData(G,G);for(let i=0;i<G*G;i++)o.data[i*4+3]=M[i]*255;mx.putImageData(o,0,0);
  const[bl,bx]=cv(G,G);bx.globalCompositeOperation='lighter';bx.globalAlpha=1/9;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)bx.drawImage(mk,i*1.3,j*1.3);
  const[r,rx]=cv(w,h);rx.imageSmoothingQuality='high';rx.drawImage(bl,ox,oy,c,c);const d=rx.getImageData(0,0,w,h);for(let i=0;i<w*h;i++)d.data[i*4+3]=Math.min(A[i*4+3],Math.max(0,Math.min(255,(d.data[i*4+3]/255-.42)/.3*255)));rx.putImageData(d,0,0);
  return{mc:r}
}
const loinPeau=(px,i)=>{const r=px[i*4],g=px[i*4+1],b=px[i*4+2],y=.3*r+.59*g+.11*b,cr=(r-y)*.713+128,cb=(b-y)*.564+128;return!(cr>138&&cr<175&&cb>85&&cb<125&&y>60)};

// ---- Mesures : tout se lit sur la silhouette, en fraction de la hauteur de l'image détourée
async function mesure(blob,cat){
  const im=await createImageBitmap(blob),H=240,W=Math.max(8,Math.round(im.width/im.height*H)),[c,x]=cv(W,H);x.drawImage(im,0,0,W,H);const d=x.getImageData(0,0,W,H).data,A=(X,Y)=>d[(Y*W+X)*4+3]>110;
  const runs=Y=>{const l=[];let a=-1;for(let X=0;X<=W;X++){const o=X<W&&A(X,Y);if(o&&a<0)a=X;if(!o&&a>=0){l.push([a,X]);a=-1}}return l},med=l=>l.sort((a,b)=>a-b)[l.length>>1];
  const r=W/H,m={v:3,r:+r.toFixed(3)};
  if(cat==='bas'){const l=[];for(let Y=6;Y<20;Y++){const q=runs(Y);if(q.length)l.push([q[0][0],q.at(-1)[1]])}if(!l.length)return m;m.t=+(med(l.map(q=>q[1]-q[0]))/H).toFixed(3);m.x=+(med(l.map(q=>(q[0]+q[1])/2))/W).toFixed(3);return m}
  // Tronc : la bande la plus large au centre, entre la poitrine et l'ourlet
  // Encolure vide (vêtement porté) : creux entre les deux pointes du col
  let creux=null;for(let Y=0;Y<H*.3;Y++){const q=runs(Y).filter(q=>q[1]-q[0]>1);for(let i=1;i<q.length;i++){const a=q[i-1][1],b=q[i][0],mi=(a+b)/2;if(b-a>W*.05&&mi>W*.26&&mi<W*.74){creux={y:Y,x:mi/W,l:Math.max(creux?.l||0,b-a)};break}}}
  if(creux&&!(creux.y>H*.04))creux=null;
  // Tronc : la bande qui passe par l'axe, entre la poitrine et l'ourlet
  const ax=(creux?.x??.5)*W,l=[];for(let Y=Math.round(H*.5);Y<H*.86;Y++){const q=runs(Y).find(q=>q[0]<=ax&&q[1]>=ax);if(q&&q[1]-q[0]>W*.2)l.push(q)}
  if(l.length>8){l.sort((a,b)=>a[1]-a[0]-b[1]+b[0]);l.length=Math.max(4,Math.round(l.length*.3));m.t=+(med(l.map(q=>q[1]-q[0]))/H).toFixed(3);m.x=+(med(l.map(q=>(q[0]+q[1])/2))/W).toFixed(3)}else{m.t=+Math.min(.9,r*.7).toFixed(3);m.x=.5}
  if(creux){m.c=+((creux.y+1)/H).toFixed(3);m.cx=+creux.x.toFixed(3);m.cl=+(creux.l/H).toFixed(3);if(Math.abs(m.x-m.cx)>.08)m.x=m.cx}
  if(m.t>.62)m.x=+(((m.cx??.5)+.5)/2).toFixed(3); // manches collées au corps : le col donne l'axe
  return m
}
// ---- Charte, en unités de 1 cm environ : épaules à 0, taille à 45, chevilles à 149
const borne=(v,a,b)=>Math.max(a,Math.min(b,v)),capuche=p=>/capuche|hood/i.test((p.nom||'')+' '+(p.notes||''));
const TAILLE=45,JAMBE=104;
function charte(p){ // hauteur affichée du vêtement
  const m=p.mes,t=(p.nom||'')+' '+(p.notes||'');if(!m?.t)return null;
  if(p.cat==='bas'){const h=35/m.t;return/short|bermuda/i.test(t)?borne(h,38,64):/jupe/i.test(t)?borne(h,34,96):Math.min(borne(h,99,108),62/m.r)}
  if(p.cat==='robe')return borne(38/m.t,86,132);
  const h=m.t<.68?40/m.t:57/m.t; // au-delà, les manches sont collées au corps
  if(p.cat==='veste')return/manteau|parka|trench|long/i.test(t)?borne(h,84,108):capuche(p)?borne(h,78,96):borne(h,66,80);
  return capuche(p)&&!m.c?borne(h,84,96):/court|crop|brassière|top\b/i.test(t)?borne(h,42,66):borne(h,67,77)
}
const epaule=(p,h)=>capuche(p)&&!p.mes?.c?h*.27:0;
function taille(e,p,top){ // applique la charte à une image de la tenue ; top = pièce du haut
  const h=charte(p);if(!h)return;const u=n=>`calc(var(--u)*${n.toFixed(2)})`,w=h*p.mes.r;
  e.style.height=u(h);e.style.width=u(w);e.style.maxWidth='none';const x=(.5-(p.mes.x??.5))*w;if(Math.abs(x)>.3)e.style.transform=`translateX(${u(x)})`;
  if(p.cat==='bas'&&top&&top!==p){const H=charte(top)||70;e.style.marginTop=u(epaule(top,H)+TAILLE-H)}
}
QG.coupe={isole,mesure,charte,taille,epaule,habit:p=>HABITS.includes(p.cat)};
}
