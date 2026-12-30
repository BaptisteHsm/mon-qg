// Rappels et widgets : réglages du compte (reglages/rappels)
if(QG.rappels){
const $=i=>document.getElementById(i),dit=(t,mal)=>{$('rapm').textContent=t||'';$('rapm').className=mal?'alt0':'soft'},why=e=>(e?.message||'erreur inconnue').replace(/^./,x=>x.toUpperCase())+'.';
let db=null,V={actif:false,widgets:false,tel:'',heure:9,anniv:true,diner:true,pret:true},tels=null,file=Promise.resolve();
$('raph').append(...Array.from({length:16},(_,i)=>Object.assign(document.createElement('option'),{value:i+7,textContent:i+7+' h'})));
const montre=()=>{$('rapa').checked=!!V.actif;$('rapw').checked=!!V.widgets;$('raph').value=V.heure??9;for(const i of $('drap').querySelectorAll('[data-r]'))i.checked=V[i.dataset.r]!==false;$('rapd').hidden=!V.actif;
  const l=tels||[],o=l.map(t=>Object.assign(document.createElement('option'),{value:t.id,textContent:t.nom}));if(!l.some(t=>t.id===V.tel))o.unshift(Object.assign(document.createElement('option'),{value:V.tel||'',textContent:V.tel?V.tel.replace('mobile_app_','').replace(/_/g,' '):'Choisis'}));$('rapp').replaceChildren(...o);$('rapp').value=V.tel||'';$('rape').disabled=!V.tel};
const garde=(v,suite)=>{const av=V;V={...V,...v};montre();file=file.then(async()=>{try{await db.doc('reglages/rappels').set(V);await suite?.()}catch(e){V=av;montre();dit(why(e),1)}});return file};
async function cherche(){try{tels=await QG.rappels.tels();if(!tels.length)dit("Aucun téléphone trouvé. Ouvre l'application Home Assistant sur ton iPhone et autorise les notifications.",1);montre()}catch(e){dit(why(e),1)}}
$('rapa').onchange=async e=>{dit('');if(!e.target.checked)return garde({actif:false});if(!tels)await cherche();garde({actif:true,...(!V.tel&&tels?.length===1?{tel:tels[0].id}:{})})};
$('rapp').onchange=e=>garde({tel:e.target.value});$('raph').onchange=e=>garde({heure:+e.target.value});for(const i of $('drap').querySelectorAll('[data-r]'))i.onchange=()=>garde({[i.dataset.r]:i.checked});
$('rapw').onchange=e=>{const oui=e.target.checked;dit('Un instant…');garde({widgets:oui},async()=>{await QG.rappels.widgets();dit(oui?'Valeurs publiées. Elles se mettent à jour toutes les dix minutes.':'Valeurs retirées de Home Assistant.')})};
$('rape').onclick=async()=>{$('rape').disabled=true;dit('J\'envoie…');try{await file;await QG.rappels.essai();dit('Envoyé. Regarde ton téléphone.')}catch(e){dit(why(e),1)}$('rape').disabled=!V.tel};
$('rapb').onclick=()=>{dit('');montre();$('drap').showModal();$('drap').scrollTop=0;if(V.actif)cherche()};
window.claude?.use('db').then(d=>{db=d;d.doc('reglages/rappels').onSnapshot(s=>{if(s.exists){V={...V,...s.data()};if(!$('drap').open)montre()}},()=>{})}).catch(()=>{});
}else document.getElementById('rapb').hidden=true;
