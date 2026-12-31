// Chargé dans la maquette 3D : les mêmes fonctions que dans Claude, mais par le serveur du QG
{
const api=async(u,o)=>{let r;try{r=await fetch(u,{method:'POST',headers:{'X-QG':'1','Content-Type':'application/json'},body:JSON.stringify(o)})}catch{throw{code:'server_unavailable'}}
  const j=await r.json().catch(()=>({}));if(!r.ok)throw{code:j.code==='unavailable'?'server_unavailable':j.code,message:j.message||'erreur '+r.status};return j};
window.MAISON_HA={integre:true,
  lire:t=>api('etats',{ids:JSON.parse(t.match(/set ids=(\[.*?\]) %/)[1])}),
  agir:(action,ids,data)=>api('agir',{action,ids,data}),
  image:id=>'camera/'+id+'?t='+Date.now(),
  plein:()=>parent.QG?.maquette?.plein(),pret:()=>parent.QG?.maquette?.pret()};
}
