// Scores des jeux : compteur de plus de soixante jeux, isolé du reste de la page
{
const GABARIT="<style>\n/* Charte actuelle de Mon QG : noir, halo bleu nuit, cartes grises très arrondies, bleu clair, ambre pour ce qui presse */\n:host{color-scheme:dark;--bg:#000;--card:#18191d;--up:#2a2c31;--fin:#2c2d32;--ink:#f5f6f8;--soft:#9a9ca3;--hot:#fdb94f;--err:#ff8f80;--r:26px}\n*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}\n.fond{position:absolute;inset:0;overflow:hidden;background:radial-gradient(760px 620px at 50% 60px,var(--halo),transparent) no-repeat var(--bg);color:var(--ink);font:400 17px/1.4 -apple-system,BlinkMacSystemFont,\"SF Pro Text\",Inter,system-ui,sans-serif;overflow-x:clip;-webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased}\nh1,h2,h3,p{margin:0}h1{font-size:34px;font-weight:700;line-height:1.1;letter-spacing:-.02em}h2{font-size:24px;font-weight:700;line-height:1.15;letter-spacing:-.02em}h3{font-size:18px;font-weight:600;line-height:1.25;margin:28px 4px 10px}b{font-weight:600}\nsmall{font-size:15px;color:var(--soft);font-weight:400}.dim{color:var(--soft)}.ac,.ok{color:var(--acc)}.ko{color:var(--err)}.hot{color:var(--hot)}.vert,.cnt.vert .num{color:#4fd88b}.rouge,.cnt.rouge .num{color:#ff6257}.recap{display:flex;align-items:center;gap:18px;margin:6px 6px 18px}.recap .num{font-size:64px;font-weight:700;line-height:1}.recap .num small{font-size:22px}.recap p{margin:0}.rk .num.mise{width:auto;font-size:34px;font-weight:700;color:var(--acc)}.bn{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--fin)}.dit+.bn,.lk+.bn{border-top:0}.bn>.g{flex:1}.bn b{font-weight:600}.bn .nb{width:24px;text-align:center}.bn.non{opacity:.38}.dit{margin:10px 0 4px;padding:12px 16px;border-radius:16px;background:#0c0d10}.box.vert,.box.rouge{color:inherit;box-shadow:inset 0 0 0 1.5px #4fd88b99}.box.rouge{box-shadow:inset 0 0 0 1.5px #ff625799}.sub{font-size:15px;color:var(--soft);margin:-5px 4px 12px}\nbutton,input{font:inherit;color:inherit}\nbutton{min-height:44px;padding:8px 16px;border:0;border-radius:22px;background:var(--up);cursor:pointer;font-weight:500;touch-action:manipulation;transition:background .15s,transform .1s}\nbutton:hover{background:#363940}button:active{transform:scale(.97)}button:disabled{opacity:.35;cursor:default;transform:none}\n:focus-visible{outline:2px solid var(--acc);outline-offset:2px}\ninput{width:100%;min-height:46px;padding:9px 16px;border:0;border-radius:23px;background:#0c0d10}::placeholder{color:#8a8d95;opacity:1}\ninput[type=number]{text-align:center;font-weight:600}input[type=range]{padding:0;background:none;accent-color:var(--acc);margin:0}\n.ic{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}\nmain{height:100%;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none;padding:calc(14px + var(--haut,0px)) max(16px,calc((100% - 608px)/2)) calc(120px + var(--bas,0px) + var(--clavier,0px))}\nmain.foot{padding-bottom:calc(200px + var(--bas,0px) + var(--clavier,0px))}\n.lk,.lk:hover{background:none;font-weight:500;color:var(--acc)}\nheader{display:flex;align-items:center;gap:12px;margin-bottom:18px}header h2{flex:1}header .bk{width:44px;padding:0;flex:none}header .bk svg{display:block;margin:auto}\n.top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0 4px}\n/* Barre du bas */\n#nav{position:absolute;z-index:6;left:0;right:0;bottom:calc(10px + max(0px,var(--bas,0px) - 12px));margin:auto;width:min(420px,calc(100vw - 48px));display:flex;padding:5px;background:#1d2126f2;border:1px solid #474a50;border-radius:38px}\n#nav button{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:60px;padding:4px 0;border-radius:32px;background:none;transition:none;font-size:13px;font-weight:500;line-height:1.1}\n#nav button[aria-current]{color:var(--acc);background:#3a3d42}\n/* Cadran */\n.cadran{position:relative;width:100%;max-width:500px;margin:18px auto 0}.cadran>svg{display:block;width:100%;overflow:visible}\n.tourne{transform-origin:200px 200px;animation:tourne 90s linear infinite}.inv{animation-direction:reverse;animation-duration:140s}@keyframes tourne{to{transform:rotate(360deg)}}\n.coeur,.coeur:hover{position:absolute;inset:31%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;border-radius:50%;background:none;line-height:1.15;text-align:center;font-weight:400}\n.coeur b{font-size:clamp(44px,13vw,70px);font-weight:700;line-height:1;letter-spacing:-.03em}.coeur span{font-size:15px;color:var(--soft)}.coeur strong{font-size:18px;font-weight:600;overflow-wrap:anywhere}\n#cote{display:grid;gap:28px;margin-top:26px}#cote h2{margin:0 4px 14px}\n/* Listes groupées : une carte, des filets en retrait */\n.list{background:var(--card);border-radius:var(--r);overflow:hidden;margin-bottom:12px}\n.lig{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:16px;align-items:center;width:100%;padding:13px 18px;border-radius:0;background:none;text-align:left;font-weight:400;position:relative}\n.lig:active{transform:none;background:var(--up)}.li+.li .lig::before,.rk+.rk::before,.pj+.pj::before{content:\"\";position:absolute;top:0;right:0;left:86px;height:1px;background:var(--fin)}\n.li{display:flex;align-items:center}.li .lig{flex:1;padding-right:6px}.del,.del:hover{flex:none;width:48px;height:48px;padding:0;margin-right:6px;background:none;color:var(--soft)}.del svg{display:block;margin:auto;width:21px}\n#toast{position:absolute;z-index:9;left:16px;right:16px;bottom:calc(100px + max(0px,var(--bas,0px) - 12px));max-width:420px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 6px 6px 20px;border-radius:30px;background:#35383d;font-weight:500}#toast button{background:none;color:var(--acc);font-weight:600}#toast.haut{bottom:calc(190px + max(0px,var(--bas,0px) - 12px))}\n.rond{width:52px;height:52px;display:block}.vig{display:block;width:100%;height:100%;border-radius:14px}header>.vig{width:40px;height:40px;flex:none;border-radius:11px}\n.lig small{display:block;line-height:1.35}.lig b{font-size:18px}.lig em{font-style:normal;font-size:17px;text-align:right;max-width:92px;overflow-wrap:anywhere;line-height:1.2;color:var(--soft)}.lig.vite em{color:var(--hot);font-weight:600}.lig.vite .vig{box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--hot)}\n/* Cartes */\n.row{display:flex;align-items:center;gap:12px}.row>button{flex:none}.row>.alt{flex:1}.g{flex:1}\n.box{position:relative;background:var(--card);border-radius:var(--r);padding:18px;margin-bottom:12px}.box.hot{color:inherit}\n.nm{font-weight:600;font-size:18px;line-height:1.25;overflow-wrap:anywhere}\n.av,button.av:hover{width:46px;height:46px;min-height:0;flex:none;padding:0;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--acc);background:#0c0d10;color:var(--acc);display:grid;place-items:center}\n.av svg{width:22px;height:22px}.av.s{width:32px;height:32px}.av.s svg{width:16px;height:16px}.av.li>*{grid-area:1/1}.av.li svg{width:34px;height:34px;opacity:.3}.av.li.s svg{width:24px;height:24px}.av .ini{font-size:21px;font-weight:700;line-height:1;color:#fff}.av .ini.d{font-size:17px}.av.s .ini{font-size:16px}.av.s .ini.d{font-size:13px}.hot>.row>.av,.pj.hot .av,.rk.un .av{box-shadow:inset 0 0 0 1.5px var(--hot);color:var(--hot)}\n.pj{position:relative;display:flex;align-items:center;gap:8px;padding:10px 14px;color:inherit}.pj+.pj::before{left:70px}.pj button{flex:none}\n.pj .dn{padding:0 13px;font-size:15px;color:var(--soft)}.pj .dn[aria-pressed=true]{background:#fdb94f2e;color:var(--hot);font-weight:600}.pj .up{width:44px;padding:0;background:none;color:var(--soft)}.pj .up svg{display:block;margin:auto;width:20px}\n.cta,.cta:hover{background:var(--acc);color:var(--on);font-weight:600;font-size:18px;min-height:54px;border-radius:27px;width:100%}.alt{width:100%;min-height:48px;border-radius:24px}\n.bar{position:absolute;inset:auto 0 0;background:#101114;border-top:1px solid var(--fin);border-radius:var(--r) var(--r) 0 0;padding:14px 16px calc(12px + max(0px,var(--bas,0px) - 12px));z-index:4}\n.bar>div{max-width:608px;margin:auto;display:grid;gap:8px;text-align:center}\n.seg{display:flex;flex-wrap:wrap;gap:4px;background:var(--card);border-radius:26px;padding:4px}.seg button{flex:1 1 auto;background:none}.seg button:hover{background:var(--up)}.box .seg{background:#0c0d10}\n.chips{display:flex;flex-wrap:wrap;gap:8px}.box .chips{margin-top:14px}.chips button{min-width:44px;padding:4px 8px}.chips button.at{color:#f6c445;font-weight:700;box-shadow:inset 0 0 0 1.5px #f6c445}\n.seg button[aria-pressed=true],.chips button[aria-pressed=true]{background:var(--acc);color:var(--on);font-weight:600}\n.cnt{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}\n.rd{width:54px;height:54px;border-radius:50%;flex:none;font-size:26px;font-weight:400;padding:0;line-height:1}.rd.s{width:44px;height:44px;font-size:22px}\n.num{font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em}.cnt .num{font-size:42px;font-weight:700;line-height:1;text-align:center;color:var(--ink)}.cnt small{display:block;letter-spacing:0;margin-top:4px}\n.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}.steps i{font-style:normal;font-size:15px;color:var(--soft)}.steps i::before{content:\"\";display:block;height:5px;border-radius:3px;background:var(--up);margin-bottom:7px}\n.steps i.on{color:var(--acc)}.steps i.on::before{background:var(--acc)}.steps i.now{font-weight:600}\n.pv{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 14px;font-size:14px}\n.rk{position:relative;display:flex;align-items:center;gap:12px;padding:12px 18px}.rk+.rk::before{left:96px}.rk .num{font-size:26px}.rk.un{color:var(--hot)}.rk>b{width:20px}\n.scroll{overflow-x:auto;background:var(--card);border-radius:var(--r);padding:6px 8px}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}td,th{padding:4px 8px;text-align:center;border-bottom:1px solid var(--fin);white-space:nowrap}tbody tr:last-child td{border:0;padding:12px 8px}th .av{margin:4px auto}td:first-child{width:56px}td .lk{padding:0 14px;font-weight:600}\n.win .coeur strong{color:var(--hot)}.win.cadran{max-width:300px;margin:0 auto 18px}.win .coeur{inset:24%}.win .coeur b{font-size:54px}\n.k3{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;margin:16px 0 10px}.k3 .num{font-size:28px;font-weight:700;line-height:1.2}\n.pb{height:7px;border-radius:4px;background:var(--up);overflow:hidden;margin-top:8px}.pb i{display:block;height:100%;border-radius:4px;background:var(--acc)}\n.note{font-size:15px;color:var(--soft);margin-top:12px}.empty{padding:40px 16px;text-align:center;color:var(--soft)}\n@media(max-width:374px){.pj{gap:6px;padding:10px}.pj .dn{padding:0 9px}}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n/* Recherche */\n.find{position:relative;margin-top:16px}.find input{min-height:54px;border-radius:27px;padding:0 52px;background:#1e2327;font-size:17px}.find .ic{position:absolute;left:18px;top:15px;color:var(--soft);pointer-events:none}.find button,.find button:hover{position:absolute;right:5px;top:5px;width:44px;padding:0;background:none;color:var(--soft);font-size:24px;line-height:1}\n.find input::-webkit-search-cancel-button{display:none}\n#cote .seg{margin-bottom:12px;flex-wrap:nowrap}#cote .seg button{padding:8px 4px;font-size:15px}#res{margin-top:16px}.lig .cnt2{color:var(--hot)}\n/* Règles */\n.regle h3{color:var(--acc);margin:26px 0 8px}.regle h3:first-child{margin-top:0}.regle p{margin:0 0 8px;max-width:66ch}.regle ul{margin:0 0 8px;padding-left:20px}.regle li{margin:7px 0;max-width:62ch}.regle li::marker{color:var(--acc)}.regle.box{padding:22px 20px}.note a{color:var(--acc)}header .lk{min-height:44px;padding:0 4px}\n/* On touche qui marque */\n.taps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tap{display:flex;flex-direction:column;align-items:center;gap:6px;padding:20px 10px;border-radius:var(--r);background:var(--card)}.tap .num{font-size:46px;font-weight:700;line-height:1.05}.tap:active{background:#24435a}\n.fr{display:grid;grid-template-columns:minmax(0,1fr) 44px 64px 44px;gap:6px;align-items:center;padding:7px 0;border-top:1px solid var(--fin)}.fr input{padding:0 4px;min-height:44px}.fr .rd{width:44px;height:44px;font-size:22px}.fr b{font-weight:500}\n.duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.duo .cta,.duo .alt{font-size:16px;min-height:48px}\n</style><div class=\"fond\"><nav id=\"nav\" aria-label=\"Pages\">\n<button data-a=\"home\" data-v=\"home\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.500\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4\"/></svg>Jouer</button>\n<button data-a=\"hist\" data-v=\"hist\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 7.500V12l3 2\"/></svg>Historique</button>\n<button data-a=\"regles\" data-v=\"regles\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.500 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500zM12 6.500V20\"/></svg>Règles</button>\n<button data-a=\"stats\" data-v=\"stats\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20V11h4v9M10 20V4h4v16M16 20v-6h4v6M2.500 20h19\"/></svg>Stats</button>\n</nav>\n<main id=\"app\"></main>\n<div id=\"toast\" role=\"status\" hidden><span></span><button data-a=\"undo\">Rétablir</button></div>\n</div>";
/* Catalogue des jeux. Chaque jeu choisit un type de feuille (e) :
   pts   des points par joueur à chaque manche      win   on touche qui marque
   hand  un joueur finit, les autres comptent       fiche une feuille par catégories en fin de partie
   coop  toute la table gagne ou perd               rang  ordre d'arrivée
   phase, dart, bowl, belote, skull, tarot, flip, lobo : calcul propre au jeu */
const fin=(vals,def,sub='Points à atteindre')=>['t','Fin de partie',sub,vals.map(v=>[v,v===0?'Libre':v==='n'?'Une par joueur':v==='auto'?'Règle officielle':''+v]),def];
const nbr=(vals,def,sub='Nombre de manches')=>fin(vals,def,sub);
const jq=(a,b)=>a===b?`${a} joueurs`:`${a} à ${b} joueurs`;
const tri=v=>v*(v+1)/2;
/* Cascadia : majorité par habitat, selon la table */
function majorite(all,from,to){
 const n=all.length,out=all.map(()=>0);if(n<2)return out;
 for(let c=from;c<=to;c++){
  const v=all.map(x=>x[c]),mx=Math.max(...v);if(!mx)continue;
  const top=v.filter(x=>x===mx).length,sec=Math.max(0,...v.filter(x=>x<mx)),ns=v.filter(x=>x===sec).length;
  v.forEach((x,i)=>{if(x===mx)out[i]+=n===2?(top===1?2:1):top===1?3:top===2?2:1;else if(n>2&&top===1&&x===sec&&sec>0&&ns===1)out[i]+=1});
 }
 return out;
}
const CATS=[['c','Cartes'],['a','Ambiance'],['p','Plateau'],['t','Traditionnels']];
const half=[['0','Non'],['1','Oui']];
const HANDO=(m,t,vals)=>[['m','Comptage','Le total le plus bas gagne si chacun garde ses points.',[['g','Le gagnant marque'],['c','Chacun ses points']],m],fin(vals,t)];
const CATALOG={
/* ---------- cartes ---------- */
skyjo:{n:'Skyjo',cat:'c',e:'pts',min:2,max:8,low:1,neg:1,deal:1,close:'Qui a retourné toutes ses cartes en premier ?',rule:'double',hint:'Si ce joueur n’a pas le plus petit score à lui seul, ses points sont doublés.',o:[fin([50,100,150],100)]},
skyjoaction:{n:'Skyjo Action',cat:'c',e:'pts',min:2,max:8,low:1,neg:1,deal:1,close:'Qui a retourné toutes ses cartes en premier ?',rule:'double',hint:'Carte Action : 10. Étoile : 0. Le score est doublé si ce joueur n’a pas le plus petit.',o:[fin([50,100,150],100)]},
skull:{n:'Skull King',cat:'c',min:2,max:10,deal:1,o:[['bon','Bonus','Quand les bonus de capture comptent',[['tj','Toujours'],['ok','Si mise réussie']],'ok'],['mal','Pénalité','Quand le pari de Rascal perdu coûte des points',[['tj','Toujours'],['no','Jamais']],'tj'],nbr([5,8,9,10],10),['ext','Extension','Kraken et butin',[[0,'Sans'],[1,'Avec']],1]]},
flip:{n:'Flip 7',cat:'c',min:3,max:12,deal:1,o:[fin([100,200,300],200)]},
six:{n:'6 qui prend !',cat:'c',al:'6 nimmt take 5 tete de boeuf',e:'pts',min:2,max:10,low:1,deal:1,chips:[1,2,3,5,7],hint:'Compte les têtes de bœuf ramassées.',o:[fin([33,66,99],66)]},
take5:{n:'Take 5 !',cat:'c',al:'6 qui prend nimmt',e:'pts',min:2,max:10,low:1,deal:1,chips:[1,2,3,5,7],hint:'Compte les têtes de bœuf ramassées.',o:[fin([33,66,99],66)]},
phase10:{n:'Phase 10',cat:'c',e:'phase',min:2,max:6,low:1,deal:1,chips:[5,10,15,25],hint:'1 à 9 : 5. 10 à 12 : 10. Passer : 15. Joker : 25.',o:[]},
uno:{n:'UNO',cat:'c',e:'hand',min:2,max:10,deal:1,chips:[1,2,3,4,5,6,7,8,9,20,50],hint:'Chiffre : sa valeur. +2, inversion, passe : 20. Joker et +4 : 50.',o:HANDO('g',500,[200,300,500])},
unoflip:{n:'UNO Flip',cat:'c',e:'hand',min:2,max:10,deal:1,chips:[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60],hint:'+1 : 10. +5, inversion, passe, flip : 20. Passe à tous : 30. Joker : 40. Joker +2 : 50. Joker couleur : 60.',o:HANDO('g',500,[200,300,500])},
unowild:{n:'UNO All Wild',cat:'c',e:'hand',min:2,max:10,deal:1,chips:[20,50],hint:'Joker simple : 20. Joker avec action : 50.',o:HANDO('g',500,[200,300,500])},
cinqrois:{n:'Les Cinq Rois',cat:'c',al:'five crowns 5 rois cinq rois 5 couronnes',e:'pts',min:2,max:7,low:1,deal:1,ro:1,zero:'Tout posé',chips:(r,g)=>{const n=r+14-(g.o.t||11);return[3,4,5,6,7,8,9,10,11,12,13].map(v=>[v===n?20:v,({11:'V',12:'D',13:'R'})[v]||''+v,v===n?'at':'']).concat([[50,'Joker','']])},hint:(r,g)=>{const n=r+14-(g.o.t||11);return n>13?'':`${n} cartes chacun. Atout : les ${n===11?'valets':n===12?'dames':n===13?'rois':n}, 20 points l’un (en doré). Plusieurs joueurs peuvent tout poser et marquer 0.`},o:[['t','Partie','',[[11,'Complète, 11 manches'],[6,'Express, 6 manches']],11]]},
papayoo:{n:'Papayoo',cat:'c',al:'papayou papayo payoo',e:'pts',min:3,max:8,low:1,deal:1,ro:1,entame:1,total:250,cartes:[...Array.from({length:20},(_,i)=>[i+1,''+(i+1)]),[40,'Papayoo 40','at']],hint:'Touche les cartes que chacun a ramassées. Le Papayoo est le 7 de la couleur du dé.',o:[nbr([3,4,5,6,8,'n',0],4)]},
rami:{n:'Rami',cat:'c',e:'hand',min:2,max:6,deal:1,chips:[1,2,3,4,5,6,7,8,9,10,11,20],fixed:[100,200],hint:'Figures : 10. As : 1 ou 11. Joker : 20. Rien posé : 100. Rami sec : 200.',o:HANDO('c',500,[200,500,1000])},
belote:{n:'Belote',cat:'c',min:4,max:4,team:1,deal:1,r:'Donne',fix:{v:'b'},o:[fin([501,1000,1500,2000],1000),['eg','Égalité','Quand les deux équipes ont le même total',[['l','Litige'],['d','Preneur dedans']],'l'],['an','Annonces','Tierce, cinquante, cent, carré',half,'0'],['ar','Arrondir à la dizaine','',half,'0']]},
coinche:{n:'Coinche',cat:'c',al:'contree belote',e:'belote',min:4,max:4,team:1,deal:1,r:'Donne',fix:{v:'c'},o:[fin([501,1000,1500,2000],1000),['pt','Points marqués','Contrat seul, ou contrat plus points faits',[['f','Demandés + faits'],['d','Demandés']],'f'],['ar','Arrondir à la dizaine','',half,'0']]},
tarot:{n:'Tarot',cat:'c',min:3,max:5,deal:1,r:'Donne',ro:1,o:[nbr([0,5,10,20],0,'Nombre de donnes')]},
canasta:{n:'Canasta',cat:'c',e:'pts',min:2,max:6,def:2,camp:1,deal:1,neg:1,chips:[5,10,20,50,100,300,500],hint:'Canasta pure : 500. Mélangée : 300. Trois rouge : 100. Sortie : 100. Retire les cartes restées en main.',o:[fin([3000,5000,0],5000)]},
president:{n:'Président',cat:'c',al:'trou du cul',e:'rang',min:3,max:10,ro:1,hint:'Président +2, vice-président +1, vice-trou −1, trou −2.',o:[nbr([0,5,10],0)]},
rummikub:{n:'Rummikub',cat:'c',e:'hand',min:2,max:4,ro:1,chips:[1,2,3,4,5,6,7,8,9,10,11,12,13,30],hint:'Tuile : sa valeur. Joker : 30. Le gagnant reçoit le total des autres, qui le perdent.',fix:{m:'k'},o:[nbr([0,3,4,5],0)]},
mito:{n:'Mito',cat:'c',e:'pts',min:3,max:5,low:1,deal:1,ro:1,chips:[1,5,10],hint:'Nombre : 1. Action : 5. Mito : 10.',o:[nbr(['n',3,5,0],'n')]},
trio:{n:'Trio',cat:'c',e:'win',min:3,max:6,u:'trio',r:'Trio',vals:[[1,'Trio'],[3,'Trio de 7']],q:'Quel trio ?',o:[fin([3],3,'Trois trios, ou le trio de 7')]},
pili:{n:'Pili Pili',cat:'c',e:'pts',min:3,max:8,low:1,deal:1,chips:[1,2,3],u:'pili',hint:'Un pili par pli d’écart avec le pari.',o:[fin([5,7,10],7,'Pilis qui arrêtent la partie')]},
cabo:{n:'Cabo',cat:'c',e:'pts',min:2,max:5,low:1,deal:1,close:'Qui a dit Cabo ?',none:1,rule:'cabo',hint:'Le plus petit score : 0 point. Sinon, ses cartes plus la pénalité.',o:[fin([50,100],100),['pe','Pénalité d’un Cabo raté','',[[5,'5'],[10,'10']],10],['re','Pile à 100','Le score retombe à 50, une fois par joueur',half,'1']]},
scout:{n:'Scout',cat:'c',e:'pts',min:2,max:5,neg:1,ro:1,deal:1,hint:'Cartes gagnées et jetons, moins les cartes restées en main.',o:[nbr(['n',2,3,0],'n')]},
thegame:{n:'The Game',cat:'c',e:'coop',min:1,max:5,lab:'cartes restantes',q:'Cartes restantes',top:98,best:'low'},
themind:{n:'The Mind',cat:'c',e:'coop',min:2,max:4,lab:'niveaux atteints',q:'Niveau atteint',top:12,start:1},
schotten:{n:'Schotten Totten',cat:'c',al:'schottentotten',e:'pts',min:2,max:2,ro:1,deal:1,chips:[1,2,3,4,5],hint:'Le vainqueur marque 5 points, le perdant 1 point par borne contrôlée.',o:[nbr([1,2,3,5,0],3)]},
sushi:{n:'Sushi Go!',cat:'c',e:'pts',min:2,max:5,neg:1,ro:1,hint:'À la dernière manche, ajoute les puddings : +6 pour le plus, −6 pour le moins (pas de malus à deux).',o:[nbr([3],3)]},
monopolydeal:{n:'Monopoly Deal',cat:'c',e:'win',min:2,max:5,u:'victoire',o:[fin([0,1,3,5],1,'Manches à gagner')]},
loveletter:{n:'Love Letter',cat:'c',e:'win',min:2,max:6,u:'faveur',auto:{2:7,3:5,4:4,5:4,6:4},o:[fin(['auto',3,4,5,6,7],'auto','Faveurs à obtenir : 7 à deux, 5 à trois, 4 à partir de quatre')]},
kittens:{n:'Exploding Kittens',cat:'c',sh:'Exploding',e:'win',min:2,max:5,u:'victoire',o:[fin([0,1,3,5],1,'Manches à gagner')]},
gangoffour:{n:'Gang of Four',cat:'c',e:'pts',min:3,max:4,low:1,deal:1,rule:'gang',unit:'cartes',top:16,chips:[1,2,5],hint:'Entre le nombre de cartes restées en main : elles comptent double dès 8, triple dès 11, quadruple dès 14, quintuple à 16.',o:[fin([50,100],100)]},
dutch:{n:'Dutch',cat:'c',e:'pts',min:2,max:8,low:1,deal:1,neg:1,close:'Qui a dit Dutch ?',none:1,rule:'dutch',hint:'La pénalité s’ajoute si ce joueur n’a pas le plus petit score.',o:[fin([50,100,0],100),['pe','Pénalité d’un Dutch raté','',[[0,'Aucune'],[5,'5'],[10,'10'],['x','Doublé']],10]]},
llama:{n:'Llama',cat:'c',al:'lama',e:'pts',min:2,max:6,low:1,neg:1,deal:1,chips:[1,2,3,4,5,6,10,-1,-10],hint:'Chaque valeur compte une seule fois. Lama : 10. Main vidée : rends un jeton de 1 ou de 10.',o:[fin([40],40)]},
lobo:{n:'LOBO 77',cat:'c',min:2,max:8,deal:1,base:g=>g.o.t,u:'jeton',o:[['t','Jetons au départ','À zéro jeton, on nage : une perte de plus et on est éliminé.',[[1,'1'],[2,'2'],[3,'3'],[5,'5']],3]]},
/* ---------- ambiance ---------- */
scrabble:{n:'Scrabble',cat:'a',e:'pts',min:2,max:4,neg:1,ro:1,r:'Tour',chips:[1,5,10,50],hint:'Scrabble (7 lettres) : +50. Au dernier tour, chacun retire ses lettres restantes et celui qui a fini les ajoute.',o:[nbr([0],0,'Tu termines la partie quand le sac est vide')]},
boggle:{n:'Boggle',cat:'a',e:'pts',min:2,max:8,chips:[[1,'3-4 lettres'],[2,'5 lettres'],[3,'6 lettres'],[5,'7 lettres'],[11,'8 et plus']],hint:'Touche la longueur de chaque mot trouvé par ce joueur seul.',o:[fin([50,100,0],100)]},
petitbac:{n:'Petit Bac',cat:'a',al:'baccalaureat',e:'pts',min:2,max:10,ro:1,chips:[1,2,5,10,15],o:[nbr([0,5,10],0)]},
timesup:{n:'Time’s Up!',cat:'a',al:'times up',e:'pts',min:2,max:6,def:2,camp:1,ro:1,chips:[1,5,10],hint:'Une carte devinée vaut 1 point.',o:[nbr([3,4],3)]},
blancmanger:{n:'Blanc-manger Coco',cat:'a',sh:'Blanc-manger',e:'win',min:3,max:12,u:'point',r:'Question',o:[fin([0,5,7,10],5)]},
ttmc:{n:'TTMC',cat:'a',al:'tu te mets combien',e:'pts',min:2,max:8,def:2,camp:1,r:'Tour',chips:[1,2,3,4,5,6,7,8,9,10],hint:'Bonne réponse : autant de cases que la difficulté choisie. Sinon, 0.',o:[fin([0,30,50,75],0,'Cases à parcourir, selon ton plateau')]},
topten:{n:'Top Ten',cat:'a',e:'coop',min:4,max:9,lab:'licornes restantes',q:'Licornes restantes',top:9},
burgerquiz:{n:'Burger Quiz',cat:'a',e:'pts',min:2,max:2,camp:1,noms:['Ketchup','Mayo'],r:'Épreuve',u:'miam',chips:[1,2,3,5],o:[fin([25,0],25,'Miams à atteindre')]},
hitster:{n:'Hitster',cat:'a',e:'win',min:2,max:10,u:'carte',r:'Chanson',base:()=>1,hint:'Chacun commence avec une carte. Touche qui place la sienne au bon endroit.',o:[fin([5,10,15],10,'Cartes à aligner')]},
codenames:{n:'Codenames',cat:'a',e:'win',min:2,max:2,camp:1,noms:['Rouges','Bleus'],u:'victoire',o:[fin([0,1,2,3],0,'Manches à gagner')]},
justone:{n:'Just One',cat:'a',e:'coop',min:3,max:7,lab:'cartes réussies sur 13',q:'Cartes réussies',top:13,only:1,say:v=>v>12?'Score parfait':v>11?'Incroyable':v>10?'Génial':v>8?'Pas mal du tout':v>6?'Dans la moyenne':v>3?'Un bon début':'À retenter'},
concept:{n:'Concept',cat:'a',e:'pts',min:2,max:12,chips:[1,2],hint:'Qui trouve : 2 points. Chacun des deux qui font deviner : 1 point.',o:[fin([0,10,12],0)]},
dobble:{n:'Dobble',cat:'a',e:'win',min:2,max:8,u:'victoire',o:[fin([0,3,5],3,'Manches à gagner')]},
/* ---------- plateau ---------- */
wonders:{n:'7 Wonders',cat:'p',e:'fiche',min:3,max:7,c:[['Conflits militaires',{neg:1}],['Pièces',{h:'1 point pour 3 pièces',f:v=>Math.floor(v/3)}],['Merveille'],['Bâtiments civils',{h:'Cartes bleues'}],['Commerce',{h:'Cartes jaunes'}],['Guildes',{h:'Cartes violettes'}],['Compas',{raw:1,h:'Nombre de symboles'}],['Rouages',{raw:1,h:'Nombre de symboles'}],['Tablettes',{raw:1,h:'Nombre de symboles'}]],plus:['Science',v=>v[6]**2+v[7]**2+v[8]**2+7*Math.min(v[6],v[7],v[8])]},
duel:{n:'7 Wonders Duel',cat:'p',sh:'7W Duel',e:'fiche',min:2,max:2,inst:'Suprématie militaire ou scientifique',c:[['Bâtiments civils',{h:'Cartes bleues'}],['Bâtiments scientifiques',{h:'Cartes vertes'}],['Commerce',{h:'Cartes jaunes'}],['Guildes',{h:'Cartes violettes'}],['Merveilles'],['Jetons Progrès'],['Militaire',{h:'0, 2, 5 ou 10',max:10}],['Pièces',{h:'1 point pour 3 pièces',f:v=>Math.floor(v/3)}]]},
azul:{n:'Azul',cat:'p',e:'fiche',min:2,max:4,c:[['Piste de score',{h:'Avant les bonus de fin'}],['Lignes complètes',{m:2,max:5}],['Colonnes complètes',{m:7,max:5}],['Couleurs complètes',{m:10,max:5}]]},
carcassonne:{n:'Carcassonne',cat:'p',e:'fiche',min:2,max:6,c:[['Points pendant la partie'],['Routes et villes inachevées'],['Abbayes inachevées'],['Champs',{h:'Nombre de villes nourries',m:3}]]},
kingdomino:{n:'Kingdomino',cat:'p',e:'fiche',min:2,max:4,c:[['Domaines',{h:'Cases × couronnes, additionnées'}],['Empire du Milieu',{h:'Variante : château au centre',m:10,max:1}],['Harmonie',{h:'Variante : royaume complet',m:5,max:1}]]},
rail:{n:'Les Aventuriers du Rail',cat:'p',sh:'Aventuriers',al:'ticket to ride train',e:'fiche',min:2,max:5,c:[['Routes'],['Billets destination',{h:'Réussis moins ratés',neg:1}],['Route la plus longue',{m:10,max:1}],['Gares restantes',{h:'Version Europe',m:4,max:3}]]},
splendor:{n:'Splendor',cat:'p',e:'fiche',min:2,max:4,c:[['Cartes développement'],['Nobles',{m:3,max:5}]]},
welcome:{n:'Welcome To...',cat:'p',e:'fiche',min:1,max:12,def:4,hint:'Recopie les totaux du bas de ta feuille.',c:[['Plans de ville'],['Parcs'],['Piscines'],['Intérim',{h:'7, 4 ou 1 selon le classement',max:7}],['Lotissements'],['Bis',{h:'Points perdus',m:-1}],['Refus de permis',{h:'Points perdus',m:-1}],['Ronds-points',{h:'Points perdus',m:-1}]]},
qwixx:{n:'Qwixx',cat:'p',al:'des',e:'fiche',min:2,max:5,hint:'Entre le nombre de croix par ligne, cadenas compris.',c:[['Ligne rouge',{f:tri,max:12}],['Ligne jaune',{f:tri,max:12}],['Ligne verte',{f:tri,max:12}],['Ligne bleue',{f:tri,max:12}],['Lancers ratés',{m:-5,max:4}]]},
qwinto:{n:'Qwinto',cat:'p',al:'des',e:'fiche',min:2,max:6,hint:'Rangée complète : son dernier nombre. Sinon, 1 point par nombre inscrit.',c:[['Rangée orange'],['Rangée jaune'],['Rangée violette'],['Colonnes complètes',{h:'Total des pentagones'}],['Lancers ratés',{m:-5,max:4}]]},
patchwork:{n:'Patchwork',cat:'p',e:'fiche',min:2,max:2,c:[['Boutons'],['Cases vides',{m:-2,max:81}],['Tuile 7 × 7',{m:7,max:1}]]},
takenoko:{n:'Takenoko',cat:'p',e:'fiche',min:2,max:4,c:[['Objectifs parcelles'],['Objectifs jardinier'],['Objectifs panda'],['Empereur',{m:2,max:1}]]},
kingdombuilder:{n:'Kingdom Builder',cat:'p',sh:'K. Builder',e:'fiche',min:2,max:5,def:4,c:[['Première carte Royaume'],['Deuxième carte Royaume'],['Troisième carte Royaume'],['Châteaux',{h:'Châteaux touchés',m:3}]]},
cascadia:{n:'Cascadia',cat:'p',e:'fiche',min:1,max:4,def:4,c:[['Ours'],['Wapitis'],['Saumons'],['Buses'],['Renards'],['Montagnes',{h:'Tuiles du plus grand habitat'}],['Forêts',{h:'Tuiles du plus grand habitat'}],['Prairies',{h:'Tuiles du plus grand habitat'}],['Marais',{h:'Tuiles du plus grand habitat'}],['Rivières',{h:'Tuiles du plus grand habitat'}],['Jetons Nature']],hint:'Les bonus de majorité des habitats se calculent tout seuls.',table:['Majorités',all=>majorite(all,5,9)]},
harmonies:{n:'Harmonies',cat:'p',e:'fiche',min:1,max:4,def:4,c:[['Arbres',{h:'1, 3 ou 5 selon la hauteur'}],['Montagnes',{h:'1, 3 ou 5, si deux se touchent'}],['Champs',{h:'Groupes de 2 jetons ou plus',m:5}],['Bâtiments',{h:'Entourés de 3 couleurs',m:5}],['Eau',{h:'Rivière ou îles'}],['Cartes Animaux'],['Esprit de la nature']]},
akropolis:{n:'Akropolis',cat:'p',e:'fiche',min:2,max:4,hint:'Pour chaque quartier : la valeur des cases valides, puis les étoiles des places.',c:[...['Habitations','Marchés','Casernes','Temples','Jardins'].flatMap(x=>[[x,{raw:1,h:'Valeur'}],[x,{raw:1,h:'Étoiles'}]]),['Pierres']],plus:['Quartiers',v=>[0,2,4,6,8].reduce((a,i)=>a+v[i]*v[i+1],0)]},
seasalt:{n:'Sea Salt & Paper',cat:'p',sh:'Sea Salt',e:'pts',min:2,max:4,deal:1,inst:'Quatre sirènes réunies',auto:{2:40,3:35,4:30},hint:'Dernière chance ratée : le joueur ne marque que son bonus de couleur.',o:[fin(['auto',30,35,40],'auto','40 points à deux, 35 à trois, 30 à quatre')]},
/* ---------- traditionnels ---------- */
flechettes:{n:'Fléchettes',cat:'t',al:'darts 501 301',e:'dart',min:1,max:8,def:2,low:1,r:'Volée',base:g=>g.o.t,u:'point',chips:[1,5,20,25,50,60,100],o:[['t','Départ','',[[301,'301'],[501,'501'],[701,'701']],501],['db','Sortie','Avec sortie double, rester à 1 annule la volée.',[['1','Double'],['0','Simple']],'1']]},
petanque:{n:'Pétanque',cat:'t',al:'boules',e:'win',min:2,max:2,camp:1,r:'Mène',u:'point',vals:[1,2,3,4,5,6].map(v=>[v,''+v]),q:'Points de la mène',o:[fin([7,11,13,15],13)]},
billard:{n:'Billard',cat:'t',al:'pool 8 blackball',e:'win',min:2,max:8,def:2,u:'partie',r:'Partie',o:[fin([0,1,3,5,7],3,'Parties à gagner')]},
bowling:{n:'Bowling',cat:'t',e:'bowl',min:1,max:8,def:4,r:'Jeu',ro:1,o:[]},
babyfoot:{n:'Baby-foot',cat:'t',al:'babyfoot',e:'win',min:2,max:2,camp:1,r:'But',u:'but',o:[fin([5,7,10],10,'Buts à marquer')]},
palets:{n:'Palets bretons',cat:'t',al:'palet',e:'win',min:2,max:2,camp:1,r:'Mène',u:'point',vals:[1,2,3,4,5,6].map(v=>[v,''+v]),q:'Points de la mène',o:[fin([12,15],12)]}
};
/* Icône de la recherche */
const ICONS={loupe:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21"/>'};

/* Règles des jeux, rédigées pour l'appli. "# " titre, "- " élément de liste, sinon paragraphe. */
const RULES={
skyjo:`# But du jeu
Avoir le moins de points quand la partie s'arrête.
# Mise en place
Chacun reçoit 12 cartes face cachée, posées en 3 lignes de 4, et en retourne 2. Le reste forme la pioche, une carte retournée lance la défausse. Le plus fort total visible commence.
# À ton tour
- Prends la carte de la défausse : elle remplace obligatoirement une de tes cartes, cachée ou visible.
- Ou pioche une carte : soit elle remplace une de tes cartes, soit tu la défausses et tu retournes une carte cachée.
- La carte remplacée va sur la défausse, face visible.
- Trois cartes identiques et visibles dans une même colonne sont retirées du jeu.
# Fin de manche
Dès qu'un joueur a retourné toutes ses cartes, les autres jouent un dernier tour. Tout le monde révèle ses cartes et les colonnes identiques sont encore retirées.
# Points
- On additionne ses cartes, de −2 à 12.
- Le joueur qui a terminé la manche doit avoir le plus petit score à lui seul. Sinon, ses points sont doublés, s'ils sont positifs.
- La partie s'arrête quand quelqu'un atteint 100 points. Le total le plus bas gagne.`,
skyjoaction:`# But du jeu
Comme à Skyjo : avoir le moins de points. Des cartes Action et Étoile s'ajoutent.
# Mise en place
Chacun reçoit 12 cartes cachées en 3 lignes de 4 et en retourne 2. On prépare la pioche, la défausse et une pioche de cartes Action, dont quelques-unes sont visibles.
# À ton tour
- Prends la carte de la défausse pour remplacer une des tiennes.
- Ou pioche : garde la carte pour remplacer une des tiennes, ou défausse-la et retourne une carte cachée.
- Ou joue une carte Action que tu possèdes et applique son texte : échanger, rejouer, regarder des cartes…
- Une carte Étoile est un joker. Quand tu la révèles, tu prends une carte Action visible ou tu en pioches une.
- Une ligne ou une colonne de cartes identiques est retirée du jeu.
# Fin de manche
Quand un joueur a tout retourné, les autres jouent encore un tour, puis on révèle tout.
# Points
- Chaque carte compte sa valeur, l'Étoile vaut 0.
- Une carte Action non jouée coûte 10 points.
- Celui qui a terminé la manche double son score s'il n'a pas le plus petit.
- Fin à 100 points, le plus petit total gagne.`,
skull:`# But du jeu
Annoncer exactement le nombre de plis que tu vas gagner, sur 10 manches.
# Mise en place
À la manche 1, chacun reçoit 1 carte, à la manche 2, 2 cartes, et ainsi de suite.
# Annonces
Tout le monde annonce en même temps, avec les doigts, au cri de « Yo-ho-ho ! ». Annoncer zéro est permis.
# Les plis
- On doit suivre la couleur demandée si on peut. La plus forte carte l'emporte.
- Le noir (drapeau pirate) est l'atout : il bat les trois autres couleurs.
- Les cartes spéciales se jouent à tout moment, même si on peut suivre.
# Cartes spéciales
- Fuite : perd toujours le pli.
- Pirate : bat toutes les cartes numérotées et les sirènes.
- Tigresse : au choix, pirate ou fuite.
- Skull King : bat tout, pirates compris, sauf les sirènes.
- Sirène : bat les cartes numérotées et le Skull King, perd contre les pirates.
- Pirate, sirène et Skull King dans le même pli : la sirène gagne.
- Entre deux pirates ou deux sirènes, la première jouée l'emporte.
# Extension
- Kraken : le pli est détruit, personne ne le gagne.
- Baleine blanche : les cartes spéciales n'ont plus d'effet, le plus grand numéro gagne.
- Butin : perd le pli, mais allie celui qui la joue et celui qui la ramasse. Si tous deux réussissent leur mise, chacun gagne 20 points.
# Points
- Mise réussie : 20 points par pli.
- Mise ratée : −10 points par pli d'écart.
- Mise de zéro : 10 points × numéro de la manche si elle réussit, autant en moins si elle échoue.
- Bonus : 14 de couleur +10, 14 noir +20, sirène prise par un pirate +20, pirate pris par le Skull King +30, Skull King pris par une sirène +40.`,
flip:`# But du jeu
Être le premier à atteindre 200 points en retournant des cartes sans tomber deux fois sur le même numéro.
# Le paquet
Il y a autant d'exemplaires de chaque carte que sa valeur : un seul 1, douze 12, et un seul 0.
# À ton tour
- Demande une carte, ou arrête-toi et mets tes points à l'abri.
- Si tu reçois un numéro que tu as déjà, tu es éliminé et tu marques 0 pour cette manche.
- Avec 7 numéros différents, tu réussis un Flip 7 : la manche s'arrête pour tout le monde.
# Cartes Action
- Stop : le joueur choisi s'arrête et garde ses points.
- Trois à la suite : le joueur choisi reçoit trois cartes d'affilée.
- Seconde chance : protège une fois contre un doublon.
# Points
- Additionne tes numéros.
- La carte ×2 double ce total.
- Ajoute ensuite les bonus de +2 à +10.
- Un Flip 7 rapporte 15 points de plus.
- La partie s'arrête à la fin de la manche où quelqu'un atteint 200. Le plus haut total gagne.`,
six:`# But du jeu
Ramasser le moins de têtes de bœuf possible.
# Mise en place
104 cartes numérotées de 1 à 104. Chacun en reçoit 10. On en pose 4 au centre pour commencer quatre rangées.
# Déroulement
- Chacun choisit une carte et la pose face cachée. On révèle tout en même temps.
- On place les cartes de la plus petite à la plus grande. Chacune va au bout de la rangée dont la dernière carte est inférieure et la plus proche.
- La sixième carte d'une rangée oblige son propriétaire à ramasser les cinq premières. Sa carte devient le début de la nouvelle rangée.
- Si ta carte est plus petite que toutes les fins de rangée, tu ramasses la rangée de ton choix et ta carte la remplace.
# Têtes de bœuf
- Cartes ordinaires : 1 tête.
- Finissant par 5 : 2 têtes.
- Finissant par 0 : 3 têtes.
- Doublets (11, 22, 33…) : 5 têtes. Le 55 en vaut 7.
# Fin
Après 10 cartes, on compte. La partie s'arrête quand un joueur atteint 66 têtes. Le plus petit total gagne.`,
phase10:`# But du jeu
Réussir les dix phases, dans l'ordre, avant les autres.
# Mise en place
Chacun reçoit 10 cartes. Une carte retournée lance la défausse.
# À ton tour
- Prends la carte de la pioche ou celle de la défausse.
- Si tu as ta phase complète, pose-la. Une seule phase par manche.
- Une fois ta phase posée, tu peux compléter celles de la table.
- Défausse une carte pour finir ton tour.
- Un joker remplace n'importe quelle carte. « Passer » fait sauter le tour d'un joueur.
# Les dix phases
- 1 : deux brelans.
- 2 : un brelan et une suite de 4.
- 3 : un carré et une suite de 4.
- 4 : une suite de 7.
- 5 : une suite de 8.
- 6 : une suite de 9.
- 7 : deux carrés.
- 8 : sept cartes de la même couleur.
- 9 : cinq cartes identiques et une paire.
- 10 : cinq cartes identiques et un brelan.
# Fin de manche
Quand un joueur n'a plus de cartes, les autres comptent leur main. Ceux qui ont posé leur phase passent à la suivante, les autres la recommencent.
# Points
1 à 9 : 5 points. 10 à 12 : 10. Passer : 15. Joker : 25.
Si plusieurs joueurs terminent la phase 10 dans la même manche, celui qui a le moins de points gagne.`,
uno:`# But du jeu
Se débarrasser de toutes ses cartes, et atteindre 500 points sur plusieurs manches.
# Mise en place
Chacun reçoit 7 cartes. Une carte retournée lance la défausse.
# À ton tour
- Joue une carte de la même couleur, du même chiffre ou du même symbole, ou un joker.
- Sinon, pioche une carte. Si elle convient, tu peux la jouer tout de suite.
- Quand il ne te reste qu'une carte, dis « UNO ! ». Si on te surprend avant le tour suivant, tu pioches 2 cartes.
# Cartes spéciales
- +2 : le joueur suivant pioche 2 cartes et passe son tour.
- Inversion : le sens change. À deux joueurs, elle fait passer un tour.
- Passe : le joueur suivant saute son tour.
- Joker : tu choisis la couleur.
- Joker +4 : tu choisis la couleur, le suivant pioche 4 cartes et passe. À jouer seulement si tu n'as pas la couleur demandée.
- Selon la règle officielle, les +2 et +4 ne se cumulent pas.
# Points
Le gagnant marque les cartes restées chez les autres : chiffres à leur valeur, +2, inversion et passe 20 points, jokers 50 points. Premier à 500.
Variante : chacun garde ses propres points, et le plus petit total gagne quand quelqu'un atteint la limite.`,
unoflip:`# But du jeu
Comme à UNO, vider sa main. Mais les cartes ont deux faces : une claire et une foncée, plus redoutable.
# Mise en place
Chacun reçoit 7 cartes, face claire vers soi. On commence du côté clair.
# À ton tour
Joue une carte de même couleur, chiffre ou symbole, ou un joker. Sinon, pioche une carte. Annonce « UNO ! » avec une seule carte en main.
# Côté clair
- +1 : le suivant pioche 1 carte et passe.
- Inversion et passe : comme à UNO.
- Joker : choix de la couleur.
- Joker +2 : choix de la couleur, le suivant pioche 2 cartes et passe.
- Flip : tout le monde retourne sa main, la pioche et la défausse. On joue du côté foncé.
# Côté foncé
- +5 : le suivant pioche 5 cartes et passe.
- Passe à tous : tu rejoues.
- Joker couleur : tu choisis une couleur, le suivant pioche jusqu'à la trouver.
- Flip : retour au côté clair.
# Points
Le gagnant marque les cartes des autres, sur la face en jeu : chiffres à leur valeur, +1 10 points, +5, inversion, passe et flip 20, passe à tous 30, joker 40, joker +2 50, joker couleur 60. Premier à 500.`,
unowild:`# But du jeu
Vider sa main le premier. Ici, il n'y a ni couleur ni chiffre : toutes les cartes sont des jokers, donc toutes sont jouables.
# Mise en place
Chacun reçoit 7 cartes. On retourne une carte pour lancer la défausse, sans appliquer son effet.
# À ton tour
Joue une carte, puis applique son effet. Avec une seule carte en main, dis « UNO ! », sinon tu pioches 2 cartes si on te surprend.
# Les cartes
- Joker : aucun effet.
- Inversion : le sens change.
- Passe : le suivant saute son tour.
- Double passe : les deux suivants sautent leur tour.
- +2 et +4 : le suivant pioche et passe son tour.
- +2 ciblé : le joueur de ton choix pioche 2 cartes, sans perdre son tour.
- Échange forcé : tu échanges ta main avec un joueur.
# Points
Le gagnant marque 20 points par joker simple et 50 par carte à effet restés chez les autres. Premier à 500.`,
papayoo:`# But du jeu
Ramasser le moins de points possible sur le nombre de manches choisi au départ.
# Mise en place
60 cartes : du 1 au 10 dans les quatre couleurs, et 20 Payoo numérotés de 1 à 20, qui forment une cinquième couleur. À 7 ou 8 joueurs, retire les quatre 1 des couleurs classiques. Les Payoo restent tous en jeu.
- 3 joueurs : 20 cartes chacun, écart de 5.
- 4 joueurs : 15 cartes, écart de 5.
- 5 joueurs : 12 cartes, écart de 4.
- 6 joueurs : 10 cartes, écart de 3.
- 7 joueurs : 8 cartes, écart de 3.
- 8 joueurs : 7 cartes, écart de 3.
# L'écart
Chacun choisit les cartes de son écart et les passe, face cachée, à son voisin de gauche. On ne regarde les cartes reçues qu'après avoir donné les siennes.
# Le Papayoo
Après l'écart, le donneur lance le dé. Le 7 de la couleur indiquée devient le Papayoo de la manche.
# Les plis
- Le donneur entame avec la carte de son choix.
- Il faut fournir la couleur demandée, sans obligation de monter.
- Pas la couleur : joue la carte que tu veux. C'est le moment de donner un Payoo ou le Papayoo.
- La plus forte carte de la couleur demandée ramasse le pli, et son joueur entame le suivant. Il n'y a pas d'atout.
# Points
- Payoo : sa valeur, de 1 à 20.
- Papayoo : 40 points.
- Les autres cartes ne valent rien.
- Une manche fait toujours 250 points en tout.
# Fin de partie
Le donneur change à chaque manche. Après la dernière, le plus petit total gagne. Compte environ 30 minutes pour quatre manches.`,
cinqrois:`# But du jeu
Un rami à cinq couleurs, avec l'étoile en plus. Garder le plus petit total sur onze manches.
# Mise en place
116 cartes : du 3 au roi en cinq couleurs, en double, et 6 jokers.
- Manche 1 : 3 cartes chacun. Manche 2 : 4 cartes, et ainsi de suite jusqu'à 13 cartes à la manche 11.
- Une carte retournée lance la défausse. Le donneur change à chaque manche.
# Atout
L'atout est la valeur égale au nombre de cartes reçues : les 3 à la manche 1, les 4 à la manche 2, puis valets avec 11 cartes, dames avec 12 et rois avec 13.
# À ton tour
- Prends la carte de la pioche ou celle de la défausse.
- Défausse une carte.
- Si toute ta main entre dans des combinaisons, pose-la.
# Combinaisons
- Famille : au moins 3 cartes de même valeur, de n'importe quelle couleur.
- Suite : au moins 3 cartes qui se suivent, de la même couleur.
- Un atout ou un joker remplace n'importe quelle carte. On peut en mettre plusieurs dans une combinaison.
# Fin de manche
Quand un joueur pose toute sa main, chacun des autres joue un dernier tour, puis pose ce qu'il peut. Plusieurs joueurs peuvent donc tout poser dans la même manche : ils marquent tous 0.
# Points
- Seules les cartes non posées comptent : 3 à 10 leur valeur, valet 11, dame 12, roi 13, atout 20, joker 50.
- Après la manche 11, le plus petit total gagne.
- Pioche vide : mélange la défausse pour en refaire une.
# Variante express
On commence à 8 cartes, atout 8. La partie dure six manches.`,
rami:`# But du jeu
Poser toutes ses cartes en formant des combinaisons.
# Mise en place
Deux jeux de 52 cartes avec les jokers. Chacun reçoit 13 ou 14 cartes selon la variante. Une carte lance la défausse.
# Combinaisons
- Brelan ou carré : 3 ou 4 cartes de même valeur, de couleurs différentes.
- Tierce ou suite : au moins 3 cartes qui se suivent, de la même couleur.
- Un joker remplace n'importe quelle carte.
# À ton tour
- Pioche une carte, ou prends la dernière de la défausse.
- Pose tes combinaisons si tu peux. La première pose doit en général totaliser 51 points et contenir une suite sans joker.
- Une fois posé, tu peux compléter les combinaisons de la table et récupérer un joker en le remplaçant par la carte qu'il représente.
- Défausse une carte.
# Fin de manche
Elle s'arrête quand un joueur défausse sa dernière carte.
# Points
- Cartes restées en main : 2 à 10 leur valeur, figures 10, as 1 ou 11, joker 20.
- Aucune combinaison posée : 100 points.
- Rami sec, quand le gagnant pose tout d'un coup sans qu'aucun autre n'ait posé : 200 points pour chacun.
- La partie s'arrête à la limite choisie, 500 ou 1000. Le plus petit total gagne.
Le rami a beaucoup de variantes : mettez-vous d'accord avant de distribuer.`,
belote:`# But du jeu
Gagner plus de points que l'équipe adverse à chaque donne, et atteindre le premier le score fixé, souvent 1000.
# Mise en place
4 joueurs en deux équipes, partenaires face à face, avec 32 cartes. Le donneur distribue 3 puis 2 cartes à chacun et retourne la suivante.
# Prise
- Premier tour : chacun peut prendre à la couleur de la carte retournée.
- Second tour : chacun peut proposer une autre couleur.
- Si personne ne prend, on redistribue.
- Le preneur ramasse la carte retournée. Chacun est complété à 8 cartes.
# Ordre et valeur des cartes
- À l'atout : valet 20, 9 14, as 11, 10 10, roi 4, dame 3, 8 et 7 zéro.
- Hors atout : as 11, 10 10, roi 4, dame 3, valet 2, 9, 8 et 7 zéro.
# Jeu de la carte
- Il faut fournir la couleur demandée.
- Sinon, il faut couper, et monter à l'atout si possible.
- Si ton partenaire est maître, tu peux te défausser.
- À l'atout, on doit toujours monter si on peut.
# Points
- La donne vaut 162 points, dont 10 pour le dernier pli (dix de der).
- Belote-rebelote (roi et dame d'atout) : 20 points, toujours acquis à l'équipe qui les a.
- Le preneur doit faire plus que la défense. Sinon il est dedans : la défense marque 162.
- Capot, tous les plis : 252 points.
- Litige, à égalité : la défense marque ses points, ceux du preneur vont au gagnant de la donne suivante.
# Annonces (facultatif)
Tierce 20, cinquante 50, cent 100, carré 100, carré de 9 150, carré de valets 200. Seule l'équipe qui a la plus forte annonce les marque.`,
coinche:`# But du jeu
La belote avec enchères : l'équipe qui prend s'engage sur un nombre de points.
# Mise en place
4 joueurs en deux équipes. Les 32 cartes sont toutes distribuées, 8 à chacun.
# Enchères
- En partant de la gauche du donneur, on annonce un contrat et une couleur, ou on passe.
- Le premier contrat est de 80, puis on monte de 10 en 10. Le plus haut est le capot.
- L'adversaire peut dire « coinché » s'il pense que le contrat va échouer. Le camp qui prend peut répondre « surcoinché ».
- Les enchères s'arrêtent après trois passes de suite, ou après une coinche.
- Si tout le monde passe, on redistribue.
# Jeu de la carte
Les mêmes règles qu'à la belote : fournir, couper, monter à l'atout. Tu peux te défausser si ton partenaire est maître.
# Points
- La belote-rebelote compte pour réussir son contrat, et reste acquise à son équipe.
- Contrat réussi : l'équipe marque le contrat, plus ses points selon la convention choisie. La défense marque ses points.
- Contrat chuté : la défense marque 160 et la valeur du contrat.
- Coinché multiplie le contrat par 2, surcoinché par 4.
- Certaines tables jouent aussi le sans-atout et le tout-atout.`,
tarot:`# But du jeu
Seul contre tous, ou avec un partenaire à cinq, le preneur doit faire assez de points selon ses bouts.
# Mise en place
78 cartes : quatre couleurs de 14 cartes, 21 atouts et l'Excuse. On distribue 3 par 3 et on forme un chien de 6 cartes, 3 cartes à cinq joueurs.
- À 3 : 24 cartes chacun. À 4 : 18 cartes. À 5 : 15 cartes.
# Enchères
Chacun parle une fois.
- Petite et Garde : le preneur prend le chien et écarte autant de cartes. Il n'écarte ni roi ni bout.
- Garde sans : le chien compte pour lui sans être vu.
- Garde contre : le chien compte pour la défense.
- À cinq, le preneur appelle un roi : celui qui l'a devient son partenaire en secret.
# Jeu de la carte
- Il faut fournir la couleur. Sinon, il faut couper, et monter à l'atout si possible.
- Sans la couleur ni atout, on se défausse.
- L'Excuse se joue à tout moment. Elle ne gagne pas le pli, mais reste à son camp, sauf au dernier pli.
# Valeur des cartes
Bout ou roi 4,5 points, dame 3,5, cavalier 2,5, valet 1,5, autres 0,5. Total : 91 points.
# Contrat
- Les trois bouts sont le 1, le 21 et l'Excuse.
- Aucun bout : 56 points. Un : 51. Deux : 41. Trois : 36.
# Marque
- Base : 25 points, plus l'écart avec le contrat.
- Petit au bout, le 1 d'atout au dernier pli : 10 points.
- Le tout est multiplié : petite ×1, garde ×2, garde sans ×4, garde contre ×6.
- Poignée : simple 20, double 30, triple 40, pour le camp qui gagne.
- Chelem : 400 s'il est annoncé et réussi, 200 sans annonce, −200 s'il est raté.
- Le preneur gagne ou perd contre chaque défenseur. À cinq, il compte double et son partenaire simple.`,
canasta:`# But du jeu
Former des canastas, des combinaisons d'au moins 7 cartes de même valeur, et atteindre 5000 points.
# Mise en place
Deux jeux de 52 cartes et 4 jokers. À quatre, on joue en équipes. Chacun reçoit 11 cartes à quatre joueurs, 13 à trois et 15 à deux dans la version classique.
# À ton tour
- Pioche, ou ramasse toute la défausse si tu peux utiliser sa carte du dessus.
- Pose des combinaisons de 3 cartes ou plus de même valeur. Les 2 et les jokers sont libres, trois au maximum par combinaison.
- Défausse une carte.
- Les 3 rouges se posent tout de suite devant soi et sont remplacés. Un 3 noir bloque la défausse pour le joueur suivant.
- La défausse est gelée si elle contient un 2 ou un joker : il faut alors une paire naturelle pour la prendre.
# Première pose
Minimum selon le total de l'équipe : 15 si négatif, 50 jusqu'à 1495, 90 jusqu'à 2995, 120 ensuite.
# Fin de manche
On sort en vidant sa main, avec au moins une canasta. Beaucoup de tables en demandent deux.
# Points
- 4 à 7 : 5. 8 à roi : 10. As et 2 : 20. Joker : 50. 3 noir : 5.
- Canasta pure 500, mélangée 300.
- Sortie 100, sortie cachée 200.
- 3 rouge 100 chacun, 800 les quatre, en négatif si l'équipe n'a rien posé.
- On retire la valeur des cartes restées en main.`,
president:`# But du jeu
Se débarrasser de ses cartes le premier pour devenir Président.
# Mise en place
On distribue les 52 cartes. La plus forte est le 2, puis as, roi, dame… et la plus faible est le 3.
# Déroulement
- Le premier joueur pose une carte, une paire, un brelan ou un carré.
- Le suivant pose le même nombre de cartes, de valeur égale ou supérieure, ou passe.
- Quand plus personne ne joue, le dernier à avoir posé ramasse et relance.
- Poser un 2 ferme le pli.
- Variante courante, la révolution : un carré inverse l'ordre des cartes.
# Classement
Dans l'ordre où l'on finit : Président, vice-président, neutres, vice-trou, trou.
# Manche suivante
- Le trou donne ses deux meilleures cartes au Président, qui lui en rend deux de son choix.
- Le vice-trou et le vice-président échangent une carte de la même façon.
# Points dans l'appli
Le Président n'a pas de score officiel. L'appli compte +2, +1, 0, −1 et −2 selon la place.
Les règles varient d'une table à l'autre : fixez-les avant de commencer.`,
rummikub:`# But du jeu
Poser toutes ses tuiles en formant des séries et des suites.
# Mise en place
106 tuiles : les nombres de 1 à 13 en quatre couleurs, en double, et 2 jokers. Chacun en pioche 14.
# Combinaisons
- Série : 3 ou 4 tuiles du même nombre, de couleurs différentes.
- Suite : au moins 3 nombres qui se suivent, de la même couleur.
# À ton tour
- Ta première pose doit totaliser au moins 30 points, uniquement avec tes tuiles.
- Ensuite, tu peux compléter et réorganiser librement les combinaisons de la table. À la fin du tour, toutes doivent être valables.
- Un joker de la table peut être repris en le remplaçant, à condition de le rejouer tout de suite.
- Si tu ne poses rien, pioche une tuile.
- Le temps est souvent limité à une minute. En cas d'échec, on remet tout en place et on pioche 3 tuiles.
# Fin de manche
Le premier qui n'a plus de tuiles gagne en criant « Rummikub ! ».
# Points
Chaque perdant marque en négatif la somme de ses tuiles, le joker valant 30. Le gagnant marque en positif le total des perdants.`,
mito:`# But du jeu
Vider sa main en trichant sans se faire prendre par la gardienne punaise.
# Mise en place
Chacun reçoit 8 cartes. Le plus âgé est la première gardienne. Une carte retournée lance la défausse.
# À ton tour
- Pose une carte de valeur juste au-dessus ou juste en dessous de la carte visible. Le 1 et le 5 se suivent.
- Si tu ne peux pas, pioche une carte.
# Tricher
- À tout moment, fais disparaître une carte, une seule à la fois : dans ta manche, par terre, derrière toi…
- Ta main doit rester visible au-dessus de la table.
- Ta dernière carte ne peut pas disparaître : elle se joue normalement.
- Les cartes Mito ne se posent pas : il faut les faire disparaître.
# La gardienne
- Elle ne triche pas et surveille. Si elle voit une triche, elle l'annonce.
- Si elle a raison, le tricheur reprend sa carte, en reçoit une de la gardienne et prend sa place.
- Si elle a tort, elle pioche une carte.
# Cartes Action
- Araignée : donne une de tes cartes au joueur de ton choix.
- Moustique : tout le monde tape sur la carte, le plus lent reçoit une carte de chacun.
- Cafard : le plus rapide à poser une carte de même valeur s'en débarrasse.
- Fourmi : les autres piochent une carte.
# Points
Cartes restantes : nombre 1 point, action 5, Mito 10. On joue autant de manches que de joueurs. Le plus petit total gagne.`,
trio:`# But du jeu
Réunir trois trios, ou le trio de 7 qui gagne à lui seul.
# Mise en place
36 cartes, trois de chaque nombre de 1 à 12. Chacun trie sa main de la plus petite à la plus grande.
- 3 joueurs : 9 cartes chacun, 9 au centre.
- 4 joueurs : 7 cartes, 8 au centre.
- 5 joueurs : 6 cartes, 6 au centre.
- 6 joueurs : 5 cartes, 6 au centre.
# À ton tour
- Révèle une carte : retourne une carte du centre, ou demande à un joueur, toi compris, sa plus petite ou sa plus grande carte.
- Continue tant que les cartes révélées sont identiques.
- Trois cartes identiques : tu gagnes le trio et ton tour s'arrête.
- Une carte différente : toutes les cartes reviennent à leur place et ton tour s'arrête.
# Fin de partie
- Mode simple : trois trios, ou le trio de 7.
- Mode piquant : deux trios liés entre eux par les nombres inscrits sur les cartes, ou le trio de 7.`,
pili:`# But du jeu
Annoncer juste, pour récolter le moins de pilis possible.
# Mise en place
Un paquet de cartes de 1 à 55 et un joker. Pour une première partie, distribue 5 cartes. Ensuite, une carte Mission donne le nombre de cartes et une règle spéciale pour la manche.
# Paris
En commençant par le donneur, chacun annonce combien de plis il pense gagner. Le total des paris ne doit pas être égal au nombre de cartes distribuées : le dernier s'adapte.
# Les plis
- La plus haute carte gagne le pli, sans couleur à suivre.
- Le joker prend la valeur de ton choix, de 0 à 56.
- Le gagnant du pli commence le suivant.
# Points
Chaque pli d'écart avec ton pari coûte 1 pili. Un pari exact ne coûte rien.
# Fin de partie
Elle s'arrête dès qu'un joueur a 7 pilis. Celui qui en a le moins gagne.`,
cabo:`# But du jeu
Avoir devant soi les cartes les plus faibles possible.
# Mise en place
Cartes de 0 à 13. Chacun en reçoit 4, face cachée, et en regarde 2 en secret.
# À ton tour
- Pioche une carte : garde-la à la place d'une des tiennes, défausse-la, ou utilise son pouvoir en la défaussant.
- Ou prends la carte de la défausse pour remplacer une des tiennes.
- Tu peux échanger d'un coup plusieurs cartes identiques contre une seule. Si tu te trompes, tu gardes tout et tu prends une pénalité.
# Pouvoirs
- 7 et 8 : regarde une de tes cartes.
- 9 et 10 : regarde une carte d'un adversaire.
- 11 et 12 : échange une de tes cartes avec un adversaire, sans regarder.
# Dire « Cabo »
Au lieu de jouer, dis « Cabo » si tu penses avoir le plus petit total. Les autres jouent encore un tour, puis on révèle.
# Points
- Celui qui a dit Cabo marque 0 s'il a le plus petit total. Sinon, il ajoute 10 points à ses cartes (5 dans la première édition).
- Les autres marquent la somme de leurs cartes.
- Kamikaze, deux 12 et deux 13 : 0 point pour toi, 50 pour les autres.
- Pile à 100 points, ton score retombe à 50, une seule fois.
- La partie s'arrête quand quelqu'un dépasse 100. Le plus petit total gagne.`,
scout:`# But du jeu
Jouer des combinaisons de plus en plus fortes, sans jamais changer l'ordre de sa main.
# Mise en place
Chaque carte a deux valeurs, une en haut et une en bas. Tu prends ta main sans la réorganiser. Une seule fois, au début, tu peux la retourner entièrement.
# À ton tour, une action
- Montrer : pose une carte ou plusieurs cartes voisines de ta main, identiques ou qui se suivent. Elles doivent battre la combinaison en place. Tu gagnes les cartes battues, 1 point chacune.
- Scouter : prends une carte à une extrémité de la combinaison en place et insère-la où tu veux dans ta main, dans le sens de ton choix. Son propriétaire gagne 1 jeton.
- Scouter et montrer : une fois par manche, fais les deux à la suite.
# Force des combinaisons
D'abord le plus grand nombre de cartes, puis les identiques avant les suites, puis la valeur la plus haute.
# Fin de manche
Quand un joueur n'a plus de cartes, ou quand tous les autres ont scouté sans pouvoir battre une combinaison.
# Points
- +1 par carte gagnée et par jeton.
- −1 par carte en main, sauf pour celui dont la combinaison n'a pas été battue.
- On joue autant de manches que de joueurs. Le plus haut total gagne.
# À deux joueurs
Deux manches, 11 cartes et 3 jetons chacun. Scouter coûte un jeton et tu rejoues.`,
thegame:`# But du jeu
Ensemble, poser les 98 cartes, de 2 à 99, sur quatre piles.
# Mise en place
Deux piles montent à partir de 1, deux descendent à partir de 100. Main : 8 cartes en solo, 7 à deux joueurs, 6 à partir de trois.
# À ton tour
- Pose au moins 2 cartes sur les piles de ton choix. Une seule suffit quand la pioche est vide.
- Sur une pile qui monte, la carte doit être plus grande. Sur une pile qui descend, plus petite.
- Retour en arrière : tu peux jouer à contresens si l'écart est exactement de 10.
- Complète ensuite ta main.
# Communiquer
Vous pouvez parler, mais jamais donner la valeur exacte de vos cartes.
# Fin de partie
Si un joueur ne peut pas poser le minimum, la partie s'arrête. On compte les cartes restantes, en main et dans la pioche.
- 0 carte : victoire totale.
- Moins de 10 : excellent résultat.`,
themind:`# But du jeu
Ensemble, poser les cartes dans l'ordre croissant, sans parler ni faire de signes.
# Mise en place
Cartes de 1 à 100. Au niveau 1, chacun reçoit 1 carte, au niveau 2, 2 cartes, etc.
- 2 joueurs : 12 niveaux, 2 vies.
- 3 joueurs : 10 niveaux, 3 vies.
- 4 joueurs : 8 niveaux, 4 vies.
Vous commencez avec 1 shuriken.
# Déroulement
- Il n'y a pas de tour de jeu : chacun pose sa plus petite carte quand il sent que c'est le moment.
- Si quelqu'un avait une carte plus petite, vous perdez une vie et ces cartes sont écartées.
- Shuriken : si tout le monde est d'accord, chacun écarte sa plus petite carte face visible.
- Certains niveaux font gagner une vie ou un shuriken.
# Fin de partie
Vous gagnez en terminant tous les niveaux. Vous perdez quand il n'y a plus de vie.`,
schotten:`# But du jeu
Prendre 5 bornes sur 9, ou 3 bornes voisines.
# Mise en place
9 bornes alignées entre les deux joueurs. Cartes de 1 à 9 en six couleurs, 6 cartes en main.
# À ton tour
- Pose une carte devant une borne, de ton côté. Trois cartes au maximum par borne.
- Revendique une borne si tu peux prouver que l'adversaire ne pourra plus te battre.
- Pioche une carte.
# Force des combinaisons, de la plus forte à la plus faible
- Suite couleur : trois cartes qui se suivent, de même couleur.
- Brelan : trois cartes de même valeur.
- Couleur : trois cartes de même couleur.
- Suite : trois cartes qui se suivent, de couleurs différentes.
- Somme : tout le reste.
À combinaison égale, la plus haute somme gagne. Si l'égalité persiste, le premier à avoir complété son côté l'emporte.
# Points sur plusieurs manches
Le vainqueur marque 5 points. Le perdant marque 1 point par borne contrôlée.
# Variante tactique
Dix cartes spéciales s'ajoutent, avec 7 cartes en main. Tu ne peux pas en jouer plus d'une de plus que ton adversaire.`,
sushi:`# But du jeu
Composer le repas qui rapporte le plus, en trois manches.
# Mise en place
Main selon le nombre de joueurs : 10 cartes à deux, 9 à trois, 8 à quatre, 7 à cinq.
# Déroulement
Chacun choisit une carte, tout le monde la révèle en même temps, puis on passe sa main au voisin. On recommence jusqu'à la dernière carte.
# Points à chaque manche
- Makis : le plus de rouleaux 6 points, le deuxième 3.
- Tempura : 5 points la paire.
- Sashimi : 10 points le trio.
- Raviolis : 1, 3, 6, 10 ou 15 points pour 1 à 5 cartes.
- Nigiri : calamar 3, saumon 2, œuf 1.
- Wasabi : triple le nigiri posé ensuite dessus.
- Baguettes : à un tour suivant, rends-les pour prendre deux cartes d'un coup.
# Puddings
Ils se gardent jusqu'à la fin des trois manches. Le plus de puddings : +6. Le moins : −6, sauf à deux joueurs.
# Fin
Le plus haut total gagne. En cas d'égalité, celui qui a le plus de puddings.`,
monopolydeal:`# But du jeu
Réunir trois groupes complets de propriétés, de couleurs différentes.
# Mise en place
Chacun reçoit 5 cartes.
# À ton tour
- Pioche 2 cartes, ou 5 si ta main est vide.
- Joue jusqu'à 3 cartes : de l'argent dans ta banque, une propriété devant toi, ou une carte Action.
- Finis avec 7 cartes en main au maximum. Défausse le surplus.
# Payer
- On paie avec les cartes posées, banque ou propriétés, jamais avec sa main.
- On ne rend pas la monnaie. Si tu n'as rien, tu ne paies rien.
# Principales actions
- Loyer : fais payer selon tes propriétés de la couleur.
- Double loyer : double le montant.
- Coup sournois : vole une propriété hors d'un groupe complet.
- Échange forcé : échange une propriété.
- Accapareur : vole un groupe complet.
- Agent de recouvrement : un joueur te paie 5 M.
- Anniversaire : chacun te paie 2 M.
- Passez par la case départ : pioche 2 cartes.
- Non merci : annule une action contre toi.
- Maison et hôtel : augmentent le loyer d'un groupe complet.
# Fin de partie
Le premier qui a trois groupes complets gagne aussitôt.`,
loveletter:`# But du jeu
Faire parvenir sa lettre à la princesse : être le dernier en jeu, ou avoir la carte la plus forte.
# Mise en place
Édition classique de 16 cartes. On en écarte une face cachée, et trois de plus face visible à deux joueurs. Chacun reçoit 1 carte.
# À ton tour
Pioche une carte, puis joue une des deux et applique son effet.
# Les cartes
- 1 Garde (5) : nomme une carte autre que Garde. Si le joueur visé l'a, il est éliminé.
- 2 Prêtre (2) : regarde la main d'un joueur.
- 3 Baron (2) : compare ta main avec celle d'un joueur, la plus faible est éliminée.
- 4 Servante (2) : tu es protégé jusqu'à ton prochain tour.
- 5 Prince (2) : un joueur, toi compris, défausse sa main et repioche.
- 6 Roi (1) : échange ta main avec un joueur.
- 7 Comtesse (1) : à jouer obligatoirement si tu as aussi le roi ou un prince.
- 8 Princesse (1) : si tu la défausses, tu es éliminé.
# Fin de manche
Quand il ne reste qu'un joueur, ou quand la pioche est vide. La plus forte carte gagne alors une faveur.
# Fin de partie
7 faveurs à deux joueurs, 5 à trois, 4 à quatre. Les éditions récentes, jusqu'à six joueurs, ajoutent des cartes et peuvent changer ces nombres.`,
kittens:`# But du jeu
Ne pas exploser : le dernier joueur en vie gagne.
# Mise en place
Chacun reçoit un Désamorçage et une main de cartes, 4 ou 7 selon l'édition. On remet ensuite dans la pioche un Chaton explosif de moins que de joueurs, et des Désamorçages restants.
# À ton tour
- Joue autant de cartes que tu veux, ou aucune.
- Termine toujours en piochant une carte.
- Si c'est un Chaton explosif, joue un Désamorçage et remets le chaton où tu veux dans la pioche. Sinon, tu es éliminé.
# Les cartes
- Attaque : finis ton tour sans piocher, le suivant joue deux tours.
- Passer : finis ton tour sans piocher.
- Faveur : un joueur te donne une carte de son choix.
- Mélanger : mélange la pioche.
- Divination : regarde les trois premières cartes.
- Non : annule une action, sauf un chaton ou un désamorçage. Se joue à tout moment.
- Deux chats identiques : vole une carte au hasard.
- Trois chats identiques : demande une carte précise.`,
gangoffour:`# But du jeu
Vider sa main le premier et garder le plus petit score.
# Mise en place
64 cartes : de 1 à 10 en double et en trois couleurs, un 1 multicolore, deux Phénix et un Dragon. Chacun reçoit 16 cartes. À trois, une main reste de côté.
# Déroulement
- Celui qui a le 1 multicolore commence la première manche, avec une combinaison qui le contient.
- Il faut jouer le même nombre de cartes, mais plus fort, ou passer.
- Quand tout le monde passe, le dernier à avoir joué relance.
- À valeur égale, l'ordre des couleurs est rouge, jaune, vert.
# Combinaisons
- Carte seule, paire, brelan.
- Cinq cartes, de la plus faible à la plus forte : suite, couleur, full, suite couleur.
- Gang : quatre cartes identiques ou plus. Il bat tout, sauf un gang plus fort. Plus il a de cartes, plus il est fort.
# Points
Cartes restantes : 1 point chacune jusqu'à 7, 2 de 8 à 10, 3 de 11 à 13, 4 à 14 et 15, et 80 points pour 16 cartes.
# Manche suivante
Le perdant donne sa meilleure carte au gagnant, qui lui rend la carte de son choix.
# Fin de partie
Dès qu'un joueur atteint 100 points. Le plus petit total gagne.`,
dutch:`# But du jeu
Avoir le plus petit total devant soi. Le Dutch se joue avec un jeu de 52 cartes et change beaucoup d'une table à l'autre : voici une version courante.
# Mise en place
Chacun reçoit 4 cartes face cachée et en regarde 2 une seule fois.
# À ton tour
- Pioche une carte. Échange-la contre une des tiennes, ou défausse-la.
- La carte remplacée va sur la défausse, face visible.
- Quand une carte est défaussée, tout joueur qui a la même valeur peut la jeter aussitôt. En cas d'erreur, il reprend sa carte et en pioche une de plus.
# Pouvoirs courants
Ils s'appliquent quand on défausse la carte.
- Dame : regarde une de tes cartes.
- Valet : échange deux cartes entre deux joueurs, sans regarder.
- D'autres cartes ont parfois un pouvoir : décidez-le avant de jouer.
# Dire « Dutch »
Quand tu penses avoir le plus petit total, dis « Dutch ». Les autres jouent un dernier tour, puis on révèle.
# Points
- As 1, cartes à leur valeur. Les figures et les rois rouges, souvent à 0, sont à fixer ensemble.
- Si celui qui a dit Dutch n'a pas le plus petit total, il prend une pénalité, réglable dans l'appli.
- La partie s'arrête à 100 points. Le plus petit total gagne.`,
llama:`# But du jeu
Garder le moins de points possible en se débarrassant de ses cartes.
# Mise en place
Cartes de 1 à 6 et lamas, 8 de chaque. Chacun en reçoit 6. Une carte lance la défausse.
# À ton tour, une action
- Jouer : pose une carte de même valeur, ou de la valeur juste au-dessus. Sur un 6, on pose un 6 ou un lama. Sur un lama, un lama ou un 1.
- Piocher une carte, sans la jouer ce tour-ci.
- Quitter la manche : pose ta main devant toi, tu ne joues plus.
# Fin de manche
Quand un joueur a vidé sa main, ou quand tout le monde a quitté. S'il ne reste qu'un joueur, il continue à jouer mais ne peut plus piocher.
# Points
- Chaque valeur différente compte une seule fois : deux 4 coûtent 4 points.
- Les lamas coûtent 10 points en tout.
- Si tu as vidé ta main, rends un jeton de 1 ou de 10.
# Fin de partie
Quand quelqu'un atteint 40 points. Le plus petit total gagne.`,
lobo:`# But du jeu
Rester le dernier avec des jetons.
# Mise en place
Chacun reçoit 5 cartes et 3 jetons. Le joueur à gauche du donneur commence.
# À ton tour
- Pose une carte, ajoute sa valeur au total et annonce-le à voix haute.
- Pioche aussitôt une carte. Si tu oublies, tu finis la manche avec une carte de moins.
# Perdre un jeton
- Tu tombes sur un doublet : 11, 22, 33, 44, 55 ou 66.
- Tu atteins ou dépasses 77. La manche s'arrête alors.
# Cartes spéciales
- −10 : retire 10 au total.
- 0 : le total ne change pas.
- Changement de sens : le total ne change pas, on repart dans l'autre sens.
- ×2 : le total ne change pas, le joueur suivant doit poser deux cartes. Il ne peut pas répondre par un autre ×2 en première carte.
# Nager
Sans jeton, tu nages : tu joues encore, mais la prochaine perte t'élimine.
# Fin de partie
Le dernier joueur en jeu gagne.`,
scrabble:`# But du jeu
Marquer le plus de points en plaçant des mots sur la grille.
# Mise en place
Chacun pioche 7 lettres. Le premier mot passe par la case centrale et compte double.
# À ton tour
- Pose un mot, en ligne ou en colonne, relié aux lettres déjà posées. Tous les mots formés doivent être valables.
- Ou échange des lettres : tu passes alors ton tour. Il faut au moins 7 lettres dans le sac.
- Ou passe.
- Complète ton chevalet à 7 lettres.
# Points
- Additionne la valeur des lettres du mot, et des autres mots formés.
- Lettre double ou triple : multiplie la lettre. Mot double ou triple : multiplie le mot entier.
- Une case de couleur ne sert qu'une fois, au moment où tu la couvres.
- Joker : 0 point.
- Scrabble, tes 7 lettres d'un coup : +50 points.
# Contester
Un joueur peut contester un mot, dictionnaire à l'appui. S'il n'existe pas, tu reprends tes lettres et marques 0.
# Fin de partie
Quand le sac est vide et qu'un joueur a tout posé, ou quand personne ne peut plus jouer. Chacun retire la valeur de ses lettres restantes. Celui qui a fini ajoute celles des autres.`,
boggle:`# But du jeu
Trouver des mots que les autres n'ont pas vus.
# Mise en place
Secoue la grille de 16 dés et retourne le sablier de 3 minutes.
# Trouver des mots
- Les lettres doivent se toucher, dans tous les sens, diagonales comprises.
- Un même dé ne sert qu'une fois par mot.
- Un mot compte au moins 3 lettres. Pluriels et formes conjuguées sont admis, noms propres et abréviations interdits.
- Chacun écrit sa liste en silence.
# Points
On lit les listes et on barre tout mot trouvé par plusieurs joueurs.
- 3 ou 4 lettres : 1 point.
- 5 lettres : 2 points.
- 6 lettres : 3 points.
- 7 lettres : 5 points.
- 8 lettres et plus : 11 points.
# Fin de partie
Joue le nombre de grilles que tu veux, ou jusqu'à un score fixé.`,
petitbac:`# But du jeu
Trouver vite un mot par catégorie, avec une lettre imposée.
# Mise en place
Chacun trace un tableau avec les mêmes catégories : prénom, pays, animal, métier, fruit ou légume, objet…
# Déroulement
- Un joueur récite l'alphabet dans sa tête, un autre dit « stop » : c'est la lettre de la manche.
- Chacun remplit une ligne avec des mots qui commencent par cette lettre.
- Le premier qui a fini annonce « stop » : tout le monde pose son stylo.
# Points habituels
- Mot valable et unique : 2 points.
- Même mot que quelqu'un d'autre : 1 point.
- Case vide ou mot refusé : 0.
- Certaines tables comptent 10 et 5, ou donnent un bonus au seul joueur qui a trouvé.
En cas de doute sur un mot, on vote.
# Fin de partie
Après le nombre de lettres choisi, le plus haut total gagne.`,
timesup:`# But du jeu
Faire deviner les mêmes personnages à son équipe, en trois manches de plus en plus difficiles.
# Mise en place
Formez des équipes de deux ou plus. On prépare 40 cartes, qui servent aux trois manches.
# Déroulement
- Un joueur fait deviner le plus de cartes possible en 30 secondes, puis on passe à l'équipe suivante.
- La manche s'arrête quand toutes les cartes ont été trouvées. On les remélange pour la suivante.
# Les trois manches
- Manche 1 : on parle librement, sans dire le nom ni le traduire. On ne peut pas passer, et l'équipe propose autant de réponses qu'elle veut.
- Manche 2 : un seul mot par carte et une seule réponse. On peut passer.
- Manche 3 : des mimes et des bruitages, sans parler. Une seule réponse. On peut passer.
# Points
1 point par carte trouvée. Après les trois manches, l'équipe qui a le plus de points gagne.`,
blancmanger:`# But du jeu
Compléter une phrase avec la réponse la plus drôle. L'humour est noir et cru : à réserver aux adultes.
# Mise en place
Chacun reçoit 11 cartes Réponse.
# Déroulement
- Le Question Master lit une carte Question.
- Chaque autre joueur pose face cachée la réponse de son choix. Deux réponses, dans l'ordre, si la question a deux trous.
- Le Question Master mélange, lit tout à voix haute et choisit sa préférée. Sa décision est sans appel.
- L'auteur gagne la carte Question, soit 1 point, et devient le Question Master.
- Chacun complète sa main à 11 cartes.
# Fin de partie
Le premier à 5 points gagne, ou plus si tu veux prolonger la soirée.`,
ttmc:`# But du jeu
Être la première équipe à atteindre la dernière case et à y répondre juste.
# Mise en place
Formez des équipes. Chacune place un petit objet sur la première case : les pions ne sont pas fournis. Une carte de départ désigne qui commence.
# À ton tour
- La case indique le thème : Improbable, Plaisir, Mature ou Scolaire.
- L'équipe à ta droite pioche une carte et annonce le sujet : « Tu te mets combien en… ? »
- Ton équipe s'évalue de 1 à 10. Plus la note est haute, plus la question est difficile.
- L'équipe à droite lit la question de cette note. Tu as 30 secondes et une seule réponse.
# Avancer
- Bonne réponse : avance d'autant de cases que ta note.
- Mauvaise réponse : reste sur place.
- Des cases spéciales lancent un défi, un bonus ou un malus.
# Fin de partie
Sur la dernière case, réponds à une question finale. En cas d'échec, tu réessaies au tour suivant.`,
topten:`# But du jeu
Ensemble, remettre des réponses dans l'ordre, de 1 à 10, et garder au moins une licorne après cinq manches.
# Mise en place
De 4 à 9 joueurs. On place un jeton par joueur du côté licorne, 8 jetons à neuf joueurs.
# Déroulement d'une manche
- Un joueur est Cap'taine. Il lit un thème avec une échelle, par exemple « du moins au plus effrayant ».
- Chaque autre joueur reçoit en secret un nombre de 1 à 10.
- Chacun improvise une réponse qui correspond à son nombre, sans le dire.
- Le Cap'taine désigne les joueurs du plus petit au plus grand. Chacun révèle son nombre.
- Chaque erreur d'ordre fait passer un jeton du côté caca.
Le rôle de Cap'taine tourne à chaque manche.
# Fin de partie
Vous gagnez s'il reste une licorne à la fin de la cinquième manche. Vous perdez dès que tous les jetons sont du côté caca.`,
burgerquiz:`# But du jeu
Ketchup contre Mayo : la première équipe à 25 miams gagne.
# Mise en place
Deux équipes et un animateur. Un toss, une question de rapidité, décide qui commence.
# Les épreuves
- Nuggets : une question et quatre propositions. Bonne réponse : 1 miam.
- Sel ou Poivre : à la rapidité, classe chaque proposition dans l'une des catégories, l'une, l'autre ou les deux. 1 miam. Une erreur donne le miam à l'adversaire.
- Menus : choisis un menu parmi ceux proposés et réponds aux questions du thème. 1 miam par bonne réponse.
- L'Addition : à la rapidité, des questions liées entre elles. 3 miams. Une erreur les donne à l'adversaire.
Si personne n'a 25 miams, on enchaîne une nouvelle série.
# Le Burger de la mort
L'équipe gagnante désigne un candidat. On lui pose dix questions à la suite, et il répond seulement après, dans l'ordre.`,
hitster:`# But du jeu
Aligner dix chansons dans l'ordre de leur sortie.
# Mise en place
Chacun, ou chaque équipe, reçoit une carte face visible et 2 jetons. L'appli Hitster et un compte Spotify lancent la musique.
# À ton tour
- Scanne une carte sans regarder l'autre face : la chanson démarre.
- Place la carte dans ta ligne : avant, entre ou après les autres.
- Retourne-la. Si l'année convient, tu la gardes. Sinon, elle est défaussée. Deux années identiques vont dans l'ordre que tu veux.
# Les jetons
- Donne le titre et l'artiste exacts : tu gagnes 1 jeton, 5 au maximum.
- 1 jeton : change de chanson.
- 1 jeton : crie « Hitster ! » pour contester le placement d'un adversaire, et montre la bonne place. Si tu as raison, tu voles la carte.
- 3 jetons : obtiens une carte sans deviner.
# Fin de partie
Le premier à dix cartes bien placées gagne.`,
codenames:`# But du jeu
Retrouver tous les agents de son équipe avant l'autre, à partir d'indices d'un seul mot.
# Mise en place
Deux équipes, avec un maître-espion chacune. On étale 25 mots en carré. Une grille secrète, visible des seuls maîtres-espions, montre 9 mots pour l'équipe qui commence, 8 pour l'autre, 7 passants et 1 assassin.
# Déroulement
- Le maître-espion donne un mot et un nombre : combien de mots de la table s'y rapportent.
- L'indice ne peut pas être un mot visible, ni de la même famille.
- L'équipe désigne un mot à la fois.
# Résultat
- Agent de ton équipe : vous pouvez continuer, jusqu'au nombre annoncé plus un.
- Passant : votre tour s'arrête.
- Agent adverse : votre tour s'arrête, et il compte pour l'autre équipe.
- Assassin : vous perdez aussitôt.
# Fin de partie
La première équipe qui a tous ses agents gagne.`,
justone:`# But du jeu
Ensemble, faire deviner un maximum de mots sur 13 cartes.
# Déroulement
- Le joueur actif place une carte devant lui sans la regarder et choisit un nombre de 1 à 5 : c'est le mot à trouver.
- Les autres écrivent chacun un indice d'un seul mot, en secret.
- Pendant que le joueur actif ferme les yeux, on compare. Les indices identiques, ou de la même famille, sont tous retirés.
- Le joueur actif découvre les indices restants et propose une seule réponse. Il peut aussi passer.
À trois joueurs, chacun écrit deux indices.
# Résultat
- Bonne réponse : la carte est gagnée.
- Passe : la carte est perdue.
- Erreur : cette carte et la suivante sont perdues.
# Score sur 13
13 : parfait. 12 : incroyable. 11 : génial. 9 ou 10 : pas mal du tout. 7 ou 8 : dans la moyenne. 4 à 6 : un bon début. Moins : à retenter.`,
concept:`# But du jeu
Faire deviner un mot en posant des pions sur des icônes, sans parler.
# Mise en place
Deux joueurs voisins forment l'équipe du tour. Ils choisissent un mot facile, difficile ou expert sur une carte.
# Déroulement
- Le point d'interrogation vert marque l'idée principale. Les cubes verts la précisent.
- Les points d'exclamation et leurs cubes ouvrent des idées secondaires.
- L'équipe peut seulement dire « oui » quand une proposition va dans le bon sens.
- Les autres proposent librement, à tout moment.
- Si personne ne trouve, un troisième joueur peut venir aider. En cas d'échec, on change de mot.
# Points
- Celui qui trouve : 2 points.
- Chaque membre de l'équipe : 1 point.
# Fin de partie
Quand les douze jetons doubles ont été gagnés. Le plus haut total l'emporte.`,
dobble:`# But du jeu
Repérer le premier le symbole commun entre deux cartes. Il y en a toujours un, et un seul.
# La tour infernale
Chacun reçoit une carte, le reste forme une pile face visible. Trouve le symbole commun entre ta carte et la pile, annonce-le et prends la carte. Celui qui en a le plus gagne.
# Le puits
On distribue presque toutes les cartes, une reste au centre. Annonce le symbole commun et défausse ta carte dessus. Le dernier à avoir des cartes perd.
# La patate chaude
Chacun a une carte dans la main ouverte. Trouve le symbole commun avec un autre joueur et donne-lui ta carte. Le dernier garde tout. Celui qui a le plus de cartes à la fin perd.
# Attrapez-les tous
Une carte au centre, une carte par joueur autour. Trouve le symbole commun entre le centre et une carte du tour, et prends cette carte.
# Le cadeau empoisonné
Chacun a une carte, une pile est au centre. Trouve le symbole commun entre la pile et la carte d'un adversaire, et donne-lui la carte du centre. Le moins de cartes gagne.
# Dans l'appli
Touche le gagnant de chaque manche.`,
wonders:`# But du jeu
Développer sa cité pendant trois âges et marquer le plus de points.
# Mise en place
Chacun reçoit une merveille et 3 pièces. À chaque âge, 7 cartes par joueur.
# À chaque tour, en même temps
Choisis une carte, puis passe ta main au voisin : à gauche aux âges I et III, à droite à l'âge II. Avec ta carte :
- construis le bâtiment, si tu as les ressources, en or ou par un enchaînement gratuit ;
- construis une étape de ta merveille ;
- ou défausse-la pour 3 pièces.
Il te manque une ressource ? Achète-la à un voisin direct, 2 pièces l'unité. La dernière carte de l'âge est défaussée.
# Conflits militaires
À la fin de chaque âge, compare tes boucliers avec tes deux voisins. Victoire : 1, 3 puis 5 points selon l'âge. Défaite : −1.
# Points de fin
- Conflits militaires.
- Pièces : 1 point pour 3.
- Merveille, bâtiments bleus, jaunes et violets : points indiqués.
- Science : pour chaque symbole, le nombre multiplié par lui-même, plus 7 points par groupe de trois symboles différents.
En cas d'égalité, celui qui a le plus de pièces l'emporte.`,
duel:`# But du jeu
À deux, dominer par l'armée, par la science ou aux points.
# Mise en place
Chacun choisit 4 merveilles et reçoit 7 pièces. À chaque âge, 20 cartes forment une structure, certaines faces cachées. Cinq jetons Progrès sont sur le plateau.
# À ton tour
Prends une carte accessible, non recouverte, et :
- construis-la en payant son coût ;
- ou défausse-la pour 2 pièces, plus 1 par bâtiment jaune ;
- ou sers-t'en pour construire une merveille.
Une ressource manquante coûte 2 pièces, plus 1 par ressource identique que produit l'adversaire. Sept merveilles au maximum sont construites à deux.
# Victoires immédiates
- Militaire : le pion Conflit atteint la capitale adverse.
- Scientifique : tu réunis 6 symboles différents.
Deux symboles identiques te donnent un jeton Progrès.
# Points après l'âge III
Bâtiments, merveilles, jetons Progrès et guildes. Militaire : 0, 2, 5 ou 10 selon la position du pion. Pièces : 1 point pour 3. En cas d'égalité, les bâtiments bleus départagent.`,
azul:`# But du jeu
Décorer son mur de carreaux et marquer le plus de points.
# Mise en place
5 fabriques à deux joueurs, 7 à trois, 9 à quatre, avec 4 tuiles chacune.
# Prendre des tuiles
- Prends toutes les tuiles d'une même couleur sur une fabrique. Les autres vont au centre.
- Ou prends toutes les tuiles d'une couleur au centre. Le premier à le faire prend le jeton premier joueur, qui lui coûte des points.
- Place-les sur une seule ligne de motif, d'une seule couleur, absente de cette ligne sur ton mur.
- Le surplus tombe sur le plancher.
# Poser sur le mur
Quand il n'y a plus rien à prendre, chaque ligne complète envoie une tuile sur le mur.
- Tuile isolée : 1 point.
- Sinon : 1 point par tuile de la rangée horizontale formée, et autant pour la verticale.
- Plancher : −1, −1, −2, −2, −2, −3, −3. Le score ne descend pas sous zéro.
# Fin de partie
Après la manche où quelqu'un termine une ligne horizontale.
- Ligne complète : +2.
- Colonne complète : +7.
- Cinq tuiles d'une même couleur : +10.`,
carcassonne:`# But du jeu
Construire ensemble un paysage et y placer ses partisans pour marquer des points.
# À ton tour
- Pioche une tuile et pose-la à côté d'une autre. Les bords doivent correspondre.
- Tu peux placer un partisan sur cette tuile, si la route, la ville, l'abbaye ou le champ n'en a pas déjà un.
- Tout ce qui est terminé rapporte des points, et tu reprends ton partisan.
# Points pendant la partie
- Route terminée : 1 point par tuile.
- Ville terminée : 2 points par tuile et par blason.
- Abbaye entourée de 8 tuiles : 9 points.
# Points de fin
- Route et abbaye inachevées : 1 point par tuile.
- Ville inachevée : 1 point par tuile et par blason.
- Champs : 3 points par ville terminée qui touche le champ. Le paysan reste couché jusqu'à la fin.
Si plusieurs joueurs partagent une construction, celui qui a le plus de partisans prend tout. À égalité, chacun marque la totalité.
# Fin de partie
Quand la dernière tuile est posée.`,
kingdomino:`# But du jeu
Composer un royaume de 5 cases sur 5 avec des dominos.
# Mise en place
Chacun reçoit un château. On utilise 24 dominos à deux joueurs, 36 à trois, 48 à quatre. À deux, chacun joue deux rois.
# À chaque tour
- On retourne autant de dominos que de rois, rangés par numéro.
- Dans l'ordre, chacun pose son domino choisi au tour précédent, puis place son roi sur un nouveau. Choisir un petit numéro fait jouer tôt au tour suivant.
- Un domino doit toucher le château, ou un terrain identique par au moins une case.
- Il doit tenir dans la grille de 5 × 5. S'il ne peut pas être posé, il est défaussé.
# Points
Pour chaque domaine, un groupe de cases du même terrain : nombre de cases × nombre de couronnes. Sans couronne, 0 point.
# Variantes
- Empire du Milieu : château au centre, +10.
- Harmonie : royaume complet, +5.
En cas d'égalité, le plus grand domaine l'emporte.`,
rail:`# But du jeu
Relier des villes en train et réussir ses billets destination.
# Mise en place
Chacun reçoit 45 wagons, 4 cartes et 3 billets, dont il garde au moins 2.
# À ton tour, une seule action
- Prendre 2 cartes wagon, visibles ou de la pioche. Une locomotive visible compte pour deux.
- Prendre une route : défausse autant de cartes de sa couleur que de cases. Les locomotives servent de jokers.
- Piocher 3 billets et en garder au moins 1.
# Points des routes
1 wagon : 1. 2 : 2. 3 : 4. 4 : 7. 5 : 10. 6 : 15.
# Fin de partie
Quand un joueur a 2 wagons ou moins, chacun joue un dernier tour.
- Billets réussis : ajoute leur valeur. Billets ratés : retire-la.
- Route continue la plus longue : +10.
# Version Europe
- Tunnels : trois cartes retournées peuvent augmenter le coût.
- Ferries : ils exigent des locomotives.
- Gares : elles utilisent une route adverse. Chaque gare non utilisée rapporte 4 points. La route de 8 wagons vaut 21 points.
Les points de routes et les mains de départ changent selon la carte jouée.`,
splendor:`# But du jeu
Être le premier à atteindre 15 points de prestige.
# Mise en place
Trois rangées de 4 cartes développement, et un noble de plus que de joueurs.
# À ton tour, une action
- Prends 3 jetons de couleurs différentes.
- Ou 2 jetons de la même couleur, s'il en reste au moins 4.
- Ou réserve une carte et prends un or, qui sert de joker. Trois réservations au maximum.
- Ou achète une carte, visible ou réservée.
Tu gardes au maximum 10 jetons à la fin du tour.
# Les cartes
Chaque carte achetée donne un bonus permanent de sa couleur : une gemme en moins à payer sur tous tes achats.
# Les nobles
À la fin de ton tour, si tes bonus suffisent, un noble te rend visite et rapporte 3 points. Un seul par tour.
# Fin de partie
Quand un joueur atteint 15 points, on termine le tour de table. Le plus haut total gagne. À égalité, celui qui a acheté le moins de cartes.`,
welcome:`# But du jeu
Construire le plus beau lotissement des années 50 en numérotant ses maisons.
# Mise en place
Chacun prend une feuille avec trois rues. Trois piles de cartes montrent un numéro et une action. Trois plans de ville sont visibles.
# À chaque tour, tous ensemble
- On retourne une carte de chaque pile : trois paires numéro et action.
- Choisis une paire et inscris le numéro dans une rue. Les numéros doivent augmenter de gauche à droite.
- Tu peux utiliser l'action.
- Si tu ne peux rien placer, coche un refus de permis.
# Les actions
- Géomètre : trace une clôture pour séparer des lotissements.
- Paysagiste : coche un parc dans la rue de la maison.
- Piscine : construis-la si la maison a un emplacement prévu.
- Intérim : ajoute ou retire jusqu'à 2 au numéro.
- Bis : recopie un numéro voisin sur la maison d'à côté.
- Agent immobilier : augmente la valeur d'une taille de lotissement.
# Fin de partie
Trois refus de permis, ou trois plans réalisés, ou toutes les maisons construites par un joueur.
# Points
Plans, parcs, piscines, intérim (7, 4 et 1 point aux trois premiers) et lotissements. On retire les pertes des bis, des ronds-points et des refus.`,
qwixx:`# But du jeu
Cocher un maximum de cases sur quatre lignes de couleur.
# La feuille
Rouge et jaune vont de 2 à 12, vert et bleu de 12 à 2. On coche de gauche à droite. Une case sautée est perdue.
# À chaque tour
Le joueur actif lance les six dés.
- Tout le monde peut cocher la somme des deux dés blancs, dans la ligne de son choix.
- Le joueur actif peut ensuite cocher la somme d'un dé blanc et d'un dé de couleur, dans cette couleur.
- S'il n'a rien coché du tout, il note un lancer raté.
# Verrouiller une ligne
Pour cocher le dernier nombre à droite, il faut déjà 5 croix dans la ligne. Coche aussi le cadenas : la ligne est fermée pour tous et son dé est retiré.
# Fin de partie
Dès que deux lignes sont fermées, ou qu'un joueur a 4 lancers ratés.
# Points
- Croix par ligne : 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66 ou 78 points pour 1 à 12 croix.
- Lancer raté : −5.`,
qwinto:`# But du jeu
Remplir trois rangées de nombres croissants.
# À chaque tour
- Le joueur actif lance 1, 2 ou 3 dés parmi l'orange, le jaune et le violet. Il peut relancer une fois les mêmes dés.
- Chacun peut inscrire la somme dans une rangée de la couleur d'un des dés lancés.
- Le joueur actif doit inscrire le nombre. S'il ne peut pas ou ne veut pas, il coche un lancer raté.
# Contraintes
- Dans une rangée, les nombres augmentent de gauche à droite. Tu peux laisser des vides.
- Dans une colonne, jamais deux fois le même nombre.
# Fin de partie
Quand un joueur a rempli deux rangées, ou a 4 lancers ratés.
# Points
- Rangée complète : la valeur du nombre le plus à droite.
- Rangée incomplète : 1 point par nombre inscrit.
- Colonne complète : le nombre inscrit dans le pentagone.
- Lancer raté : −5.`,
patchwork:`# But du jeu
À deux, assembler le plus beau patchwork sur une grille de 9 × 9.
# Mise en place
Les pièces de tissu forment un cercle. Chacun reçoit 5 boutons.
# À ton tour
Le joueur le plus en arrière sur la piste de temps joue. Il peut donc jouer plusieurs fois de suite.
- Avancer : place ton pion juste devant celui de l'adversaire et gagne 1 bouton par case parcourue.
- Acheter : prends l'une des 3 pièces devant le pion neutre. Paie son prix en boutons, pose-la sans chevauchement, puis avance du nombre de cases indiqué.
# Sur la piste
- Passer un bouton : tu gagnes autant de boutons qu'il y en a sur ton patchwork.
- Passer une pièce de cuir : le premier la prend et la pose sur une case.
- Le premier à remplir un carré de 7 × 7 gagne la tuile de 7 points.
# Fin de partie
Quand les deux pions sont au centre.
- Compte tes boutons.
- Retire 2 points par case vide.
- Ajoute 7 points pour la tuile spéciale.`,
takenoko:`# But du jeu
Aménager une bambouseraie, nourrir un panda et remplir des objectifs.
# Mise en place
La tuile Étang est au centre, avec le jardinier et le panda. Chacun reçoit une carte Objectif de chaque sorte : parcelles, jardinier et panda.
# À ton tour
À partir du deuxième tour, lance d'abord le dé météo, qui donne un bonus. Puis fais deux actions différentes :
- Parcelle : pioche 3 parcelles et poses-en une.
- Irrigation : prends un canal.
- Jardinier : déplace-le en ligne droite. Le bambou pousse sur sa parcelle et sur les voisines irriguées de la même couleur.
- Panda : déplace-le en ligne droite. Il mange une section de bambou.
- Objectif : pioche une carte. Cinq au maximum en main.
# Règles utiles
- Le bambou ne pousse que sur une parcelle irriguée. Celles qui touchent l'étang le sont toujours.
- Un bambou a 4 sections au maximum.
- Valide un objectif réussi à tout moment de ton tour.
# Fin de partie
9 objectifs à deux joueurs, 8 à trois, 7 à quatre. Le premier prend l'Empereur, 2 points, et les autres jouent un dernier tour. Le plus de points gagne. À égalité, les objectifs panda départagent.`,
kingdombuilder:`# But du jeu
Placer ses maisons pour gagner le plus d'or, selon trois objectifs qui changent à chaque partie.
# Mise en place
Le plateau se compose de 4 secteurs sur 8. On révèle 3 cartes Kingdom Builder : elles donnent les objectifs. Chacun a 40 maisons et une carte Terrain cachée.
# À ton tour
- Montre ta carte Terrain et pose 3 maisons sur ce terrain.
- Chaque maison doit toucher une des tiennes si c'est possible. Sinon, place-la où tu veux sur ce terrain.
- Utilise tes jetons Lieu, une fois chacun, avant ou après tes 3 maisons.
- Pioche une nouvelle carte.
# Les lieux
Construire à côté d'un lieu te donne un de ses jetons, un seul par lieu. Il offre une action en plus dès le tour suivant : poser ou déplacer une maison. Tu le perds si plus aucune de tes maisons ne touche le lieu.
# Fin de partie
Quand un joueur pose sa dernière maison, on termine le tour de table.
- Compte l'or des trois cartes objectif.
- Ajoute 3 pièces d'or par château que tu touches.`,
cascadia:`# But du jeu
Composer un paysage du Nord-Ouest américain et y installer des animaux.
# Mise en place
Chacun reçoit trois tuiles de départ assemblées. On choisit une carte de décompte par animal : ours, wapiti, saumon, buse et renard. Quatre paires tuile et jeton sont visibles.
# À ton tour
- Prends une paire : la tuile Habitat et le jeton Faune placé dessous.
- Pose la tuile à côté de ton paysage. Les terrains n'ont pas besoin de correspondre.
- Pose le jeton sur une tuile libre qui accepte cet animal, ou remets-le dans le sac.
- Certaines tuiles donnent un jeton Nature quand leur animal est posé.
# Jeton Nature
Dépense-le pour prendre une tuile et un jeton qui ne sont pas ensemble, ou pour renouveler des jetons Faune.
# Surpopulation
Quatre jetons identiques sont remplacés. Trois identiques : tu peux les remplacer une fois.
# Fin de partie
Après 20 tours chacun.
- Animaux : selon les cartes de décompte.
- Habitats : 1 point par tuile du plus grand ensemble de chaque terrain.
- Majorité par habitat : à deux joueurs, 2 points. À trois ou quatre, 3 points au premier et 1 au deuxième.
- Jetons Nature : 1 point chacun.`,
harmonies:`# But du jeu
Créer des paysages en empilant des jetons et y accueillir des animaux.
# Mise en place
Cinq groupes de 3 jetons au centre, et 5 cartes Animal visibles. Chacun a son plateau.
# À ton tour
- Prends un groupe de 3 jetons et place-les tous sur ton plateau.
- Tu peux prendre une carte Animal. Quatre cartes inachevées au maximum.
- Tu peux poser un cube Animal quand le motif de la carte est reproduit sur ton plateau.
# Empilements
- Arbre : un jeton vert, seul ou sur 1 ou 2 jetons marron.
- Montagne : 1 à 3 jetons gris.
- Bâtiment : un jeton rouge sur un jeton marron, gris ou rouge.
- Champ et eau : un seul niveau.
On ne pose jamais de jeton sur un cube.
# Fin de partie
Quand le sac est vide, ou quand un joueur a 2 cases libres ou moins. On termine le tour de table.
# Points
- Arbres et montagnes : 1, 3 ou 5 selon la hauteur. Une montagne isolée ne vaut rien.
- Champs : 5 par groupe d'au moins 2 jetons jaunes.
- Bâtiments : 5 s'ils sont entourés d'au moins 3 couleurs différentes.
- Rivière la plus longue, face A : 0, 2, 4, 7, 10 ou 15 points pour 1 à 6 jetons, puis 4 par jeton en plus. Face B : 5 par île.
- Animaux : la valeur atteinte sur chaque carte.`,
akropolis:`# But du jeu
Bâtir une cité en hauteur, avec des quartiers bien placés et des places pour les valoriser.
# Mise en place
Chacun reçoit une tuile de départ. L'architecte en chef n'a pas de pierre, les suivants en ont 1, 2 et 3.
# À ton tour
- Prends une tuile du chantier. La première est gratuite, chaque tuile sautée coûte 1 pierre.
- Pose-la au sol, contre ta cité, ou en hauteur : sur trois cases, sans vide dessous et à cheval sur au moins deux tuiles.
- Chaque carrière recouverte te donne 1 pierre.
# Quartiers valables
- Habitations, bleu : seulement le plus grand groupe.
- Marchés, jaune : sans autre marché à côté.
- Casernes, rouge : en bordure de cité.
- Temples, violet : entourés de tous les côtés.
- Jardins, vert : partout.
Un quartier vaut son niveau : 1 au sol, 2 au premier étage, 3 au-dessus…
# Fin de partie
Quand il ne reste qu'une tuile et plus aucune pile.
# Points
- Pour chaque couleur : valeur des quartiers valables × étoiles de tes places de cette couleur. Sans place, 0 point.
- 1 point par pierre restante.
À égalité, le plus de pierres l'emporte.`,
seasalt:`# But du jeu
Collectionner des cartes et choisir le bon moment pour arrêter la manche.
# À ton tour
- Pioche 2 cartes, gardes-en une et défausse l'autre sur l'une des deux défausses. Ou prends la carte du dessus d'une défausse.
- Tu peux poser des duos, 1 point chacun, et appliquer leur effet.
# Les duos
- Deux crabes : prends une carte au choix dans une défausse.
- Deux bateaux : rejoue aussitôt.
- Deux poissons : pioche une carte.
- Nageur et requin : vole une carte au hasard.
# Autres cartes
- Coquillages : 0, 2, 4, 6, 8, 10 points pour 1 à 6.
- Poulpes : 0, 3, 6, 9, 12 pour 1 à 5.
- Pingouins : 1, 3, 5 pour 1 à 3.
- Marins : 5 points la paire.
- Phare, banc de poissons, colonie et capitaine : points selon tes bateaux, poissons, pingouins ou marins.
- Sirène : 1 point par carte de ta couleur la plus présente, puis de la suivante. Quatre sirènes : victoire immédiate.
# Arrêter la manche
Avec au moins 7 points :
- « Stop » : tout le monde compte ses cartes.
- « Dernière chance » : les autres jouent un tour. Si tu as toujours le plus de points, tu marques tes cartes et ton bonus de couleur, les autres seulement leur bonus. Sinon, tu ne marques que ton bonus et les autres comptent leurs cartes.
Bonus de couleur : 1 point par carte de ta couleur la plus présente.
# Fin de partie
40 points à deux joueurs, 35 à trois, 30 à quatre.`,
flechettes:`# But du jeu
Partir de 501, ou de 301 ou 701, et arriver exactement à zéro le premier.
# Installation
Le centre de la cible est à 1,73 m du sol. On lance depuis 2,37 m.
# À ton tour
Lance 3 fléchettes : c'est une volée. Le total se retire de ton score.
# Valeur des zones
- Secteur : 1 à 20 points.
- Anneau extérieur : double.
- Anneau intérieur : triple. Le plus haut score d'une fléchette est 60.
- Couronne du centre : 25. Centre : 50.
- Fléchette hors zone ou tombée : 0.
# Terminer
- Il faut tomber pile à zéro, et la dernière fléchette doit être un double. Le centre à 50 compte comme un double.
- Si tu dépasses, si tu restes à 1 ou si tu finis sans double, la volée est annulée et ton score revient à celui d'avant.
- Pour débuter, joue en sortie simple : arriver à zéro suffit.
# Dans l'appli
Entre le total des trois fléchettes. Si la sortie n'était pas un double, laisse 0.`,
petanque:`# But du jeu
Placer ses boules plus près du cochonnet que l'adversaire, et marquer 13 points.
# Équipes
- Tête-à-tête et doublette : 3 boules par joueur.
- Triplette : 2 boules par joueur.
# Déroulement d'une mène
- L'équipe tirée au sort trace un cercle et lance le cochonnet entre 6 et 10 mètres.
- Elle joue la première boule, les pieds dans le cercle et au sol. L'autre équipe joue ensuite.
- L'équipe qui n'a pas le point rejoue, jusqu'à le reprendre ou ne plus avoir de boules.
- Quand une équipe n'a plus de boules, l'autre joue les siennes.
# Pointer ou tirer
Pointer, c'est approcher le cochonnet. Tirer, c'est chasser une boule adverse.
# Points
Seule l'équipe qui a la boule la plus proche marque : 1 point par boule mieux placée que la meilleure boule adverse, 6 au maximum.
Elle lance le cochonnet à la mène suivante, depuis l'endroit où il se trouvait.
# Si le cochonnet sort
La mène est nulle si les deux équipes ont encore des boules, ou si aucune n'en a. Si une seule en a, elle marque autant de points que de boules restantes.`,
billard:`# But du jeu
Au jeu de la 8 : empocher les sept billes de son groupe, puis la noire.
# Mise en place
15 billes en triangle, la 8 au centre. On casse avec la blanche depuis la zone de départ.
# Déroulement
- La première bille empochée après la casse décide des groupes : pleines ou rayées, rouges ou jaunes.
- Tu rejoues tant que tu empoches une bille de ton groupe.
- Il faut toucher d'abord une de tes billes.
# Fautes
- Empocher la blanche ou la faire sortir de la table.
- Toucher d'abord une bille adverse, ou aucune bille.
- Après une faute, l'adversaire place la blanche où il veut, ou joue deux coups, selon la règle choisie.
# La noire
- Elle se joue en dernier, dans une poche annoncée selon beaucoup de règles.
- L'empocher trop tôt, ou en faisant une faute, fait perdre la partie.
# Dans l'appli
Touche le gagnant de chaque partie, et choisis le nombre de parties à gagner.
Les détails changent entre billard américain et anglais, ou d'un bar à l'autre.`,
bowling:`# But du jeu
Faire tomber le plus de quilles en dix jeux.
# Déroulement
À chaque jeu, tu as deux lancers pour faire tomber 10 quilles. Le pied ne doit pas dépasser la ligne de faute, sinon le lancer vaut 0.
# Points
- Jeu ordinaire : le nombre de quilles tombées.
- Spare, 10 quilles en deux lancers : 10, plus le lancer suivant.
- Strike, 10 quilles au premier lancer : 10, plus les deux lancers suivants. Le jeu s'arrête là.
# Dixième jeu
Un strike ou un spare donne droit à un troisième lancer.
# Maximum
Douze strikes de suite font 300 points.
# Dans l'appli
Touche le nombre de quilles à chaque lancer. Le bonus d'un strike ou d'un spare s'ajoute quand les lancers suivants sont saisis.`,
babyfoot:`# But du jeu
Marquer 10 buts avant l'autre équipe.
# Équipes
Un contre un ou deux contre deux. À quatre, l'un tient les défenseurs et le gardien, l'autre les demis et les attaquants.
# Déroulement
- On engage au centre. Après un but, l'équipe qui l'a encaissé engage.
- Une balle arrêtée entre deux joueurs est remise en jeu, au centre ou dans le coin le plus proche.
- Une balle sortie de la table est remise au centre ou à la défense.
# Interdits
- Les roulettes : faire tourner la barre de plus d'un tour sans toucher la balle, ou après l'avoir touchée.
- Secouer ou soulever la table.
- Mettre la main dans le jeu sans accord de l'adversaire.
# Règles de bar, à décider avant
- Le but des demis compte, ou non.
- La gamelle, une balle qui entre et ressort, vaut un point ou en retire un.
- La pissette, un tir de l'ailier, est souvent interdite.
- Il faut parfois deux buts d'écart pour gagner.
# Dans l'appli
Touche l'équipe à chaque but.`,
palets:`# But du jeu
Placer ses palets plus près du maître que l'adversaire, et marquer 12 points.
# Matériel
Des palets en fonte et un petit palet, le maître. On joue sur une planche de bois, à environ 5 mètres.
# Déroulement d'une mène
- On tire au sort l'équipe qui lance le maître. Il doit rester sur la planche.
- Elle lance ensuite ses deux premiers palets.
- Puis c'est à l'équipe qui n'a pas le point de jouer, jusqu'à le reprendre ou ne plus avoir de palets.
- Chaque joueur lance deux palets de suite.
- Un palet tombé de la planche, ou qui a touché le sol avant, ne compte pas.
- Tu peux pousser le maître ou les palets adverses.
# Points
L'équipe qui a le palet le plus proche marque 1 point par palet mieux placé que le meilleur palet adverse. Elle relance le maître.
# Fin de partie
La première équipe à 12 points gagne. S'il y a une belle, elle se joue souvent en 15 points.
La distance et le nombre de palets varient selon les clubs.`
};
RULES.take5=RULES.six;
/* Pages lues pour vérifier ces règles */
const SOURCES={papayoo:'https://lesjouetsenbois.com/files/catalog/products/documents/regles-papayo-rule-fr.pdf',cinqrois:'https://www.lesjouetsenbois.com/files/catalog/products/documents/gigamic-les-cinq-rois-regles-03-2018.pdf',skyjoaction:'https://regles2jeux.fr/regle-du-skyjo-action/',skull:'https://en.doc.boardgamearena.com/Gamehelpskullking',flip:'https://www.regles-du-jeu.net/regles-de-flip7/',phase10:'https://regles2jeux.fr/regle-du-phase-10/',uno:'https://service.mattel.com/instruction_sheets/53641.pdf',unoflip:'https://gamerules.com/rules/uno-flip/',unowild:'https://gamerules.com/rules/uno-all-wild/',rami:'https://www.regles-du-jeu.net/les-regles-du-rami/',belote:'https://www.regles-du-jeu.net/jeux-de-cartes/regles-de-la-belote/',tarot:'https://www.pagat.com/tarot/frtarot.html',canasta:'https://www.regles-du-jeu.net/regles-du-jeu-de-la-canasta/',mito:'https://www.regles-du-jeu.net/regles-du-jeu-de-mito/',trio:'https://officialgamerules.org/game-rules/trio-card-game-rules/',pili:'https://www.regles-du-jeu.net/regles-du-pili-pili/',cabo:'https://en.wikipedia.org/wiki/Cabo_(game)',scout:'https://gamerules.com/rules/scout/',schotten:'https://www.regles-du-jeu.net/regles-du-schotten-totten/',loveletter:'https://officialgamerules.org/game-rules/love-letter/',gangoffour:'https://rulespal.com/gang-of-four/rulebook',llama:'https://www.regles-du-jeu.net/regles-du-lama/',lobo:'https://regles2jeux.fr/la-regle-de-lobo-77/',blancmanger:'https://www.regles-du-jeu.net/regles-du-blanc-manger-coco/',ttmc:'https://www.regles-du-jeu.net/regles-de-tu-te-mets-combien/',topten:'https://www.cocktailgames.com/wp-content/uploads/2020/01/Top_ten_regles_BD.pdf',burgerquiz:'https://rulespal.com/burger-quiz-2018/rulebook',hitster:'https://officialgamerules.org/game-rules/hitster/',justone:'https://www.regles-du-jeu.net/regles-just-one/',concept:'https://cdn.shopify.com/s/files/1/2546/6116/files/rules-concept.pdf',azul:'https://www.regles-du-jeu.net/?p=6988',carcassonne:'https://www.regles-du-jeu.net/regles-du-jeu-de-carcassonne/',welcome:'https://cdn.shopify.com/s/files/1/2546/6116/files/rules-welcome-to.pdf',qwinto:'https://en.doc.boardgamearena.com/Gamehelpqwinto',takenoko:'https://www.regles-du-jeu.net/regles-de-takenoko/',kingdombuilder:'https://ultraboardgames.com/kingdom-builder/game-rules.php',cascadia:'https://gamerules.com/rules/cascadia-rules/',harmonies:'https://www.regles-du-jeu.net/regles-du-jeu-harmonies/',akropolis:'https://www.regles-du-jeu.net/regles-dakropolis/',seasalt:'https://gamerules.com/rules/sea-salt-paper/',palets:'https://conseilsport.decathlon.fr/jeu-de-palets-breton-les-regles-du-jeu'};

/* Vignettes originales, une par jeu, en 48 × 48. Lumière en haut à gauche.
   Aucune ne reprend un logo, une boîte ou un personnage d'éditeur. */
const VIG=(()=>{
const R=(x,y,w,h,r,f,m='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${m}/>`;
const C=(x,y,r,f,m='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${m}/>`;
const E=(x,y,a,b,f,m='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${m}/>`;
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const L=(d,s,w=2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T=(t,x,y,s,f)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}" font-family="-apple-system,Inter,Arial,sans-serif">${t}</text>`;
const G=(x,y,r,i,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${i}</g>`;
const K=(x,y,r,f,i='',w=17,h=25)=>G(x,y,r,R(-w/2+1.3,-h/2+1.6,w,h,2.6,'#0004')+R(-w/2,-h/2,w,h,2.6,f)+i);
const heart=(x,y,s,f)=>G(x,y,0,P('M0 9C-6 4-9 1-9-3a4.500 4.500 0 0 1 9-2 4.500 4.500 0 0 1 9 2C9 1 6 4 0 9z',f),s);
const spade=(x,y,s,f)=>G(x,y,0,P('M0-9C6-4 9-1 9 3a4 4 0 0 1-7.500 2L3 9h-6l1.500-4A4 4 0 0 1-9 3c0-4 3-7 9-12z',f),s);
const diam=(x,y,s,f)=>G(x,y,0,P('M0-9L6.500 0 0 9-6.500 0z',f),s);
const star=(x,y,s,f)=>G(x,y,0,P('M0-10l2.900 6.500 7.100.700-5.300 4.700 1.500 7L0 5.300-6.200 8.900l1.500-7L-10-2.800l7.100-.700z',f),s);
const crown=(x,y,s,f)=>G(x,y,0,P('M-10-5l5 5 5-8 5 8 5-5-2 12H-8z',f),s);
const die=(x,y,r,f,n,d='#fff')=>G(x,y,r,R(-7.200,-6.200,16,16,3.500,'#0004')+R(-8,-8,16,16,3.500,f)+({1:[[0,0]],2:[[-3.500,-3.500],[3.500,3.500]],3:[[-4,-4],[0,0],[4,4]],5:[[-4,-4],[4,-4],[0,0],[-4,4],[4,4]],6:[[-3.500,-4.500],[3.500,-4.500],[-3.500,0],[3.500,0],[-3.500,4.500],[3.500,4.500]]}[n]||[]).map(p=>C(p[0],p[1],1.700,d)).join(''));
const tile=(x,y,r,t,f='#f6e7c4',c='#3a2a18',z=16)=>G(x,y,r,R(-z/2+1,-z/2+1.500,z,z,2.500,'#0004')+R(-z/2,-z/2,z,z,2.500,f)+T(t,0,z*.24,z*.68,c));
const cr='#fbf5e6',ink='#20242e',red='#d93b3b',gold='#f6c445';
const bull=(f,d)=>P('M7 11c0 7 4 10 10 10h14c6 0 10-3 10-10-3 3-6 4-10 4H17c-4 0-7-1-10-4z',cr)+P('M14 17h20l-2 12c-1 7-4 11-8 11s-7-4-8-11z',f)+P('M24 17h10l-2 12c-1 7-4 11-8 11z',d)+E(24,34,6,4.500,'#f3c1a8')+C(21.800,34,1.100,ink)+C(26.200,34,1.100,ink)+C(19.500,24,1.700,'#fff')+C(28.500,24,1.700,'#fff')+C(19.800,24.300,.9,ink)+C(28.200,24.300,.9,ink);
const cat=(f,e)=>P('M11 40V15l7 6h12l7-6v25z',f)+C(18.500,28,3,e)+C(29.500,28,3,e)+E(18.500,28,.9,2.400,ink)+E(29.500,28,.9,2.400,ink)+P('M22.500 33h3L24 35z','#f39aa5');
const grid=(cs,i='')=>cs.map((c,q)=>K(12.500+q%3*11.500,14.500+(q/3|0)*19,0,c,'',9.500,16)).join('')+i;
const skull=P('M24 14c-9 0-14 5.500-14 12.500 0 4.500 2 7 5 8.500v6h18v-6c3-1.500 5-4 5-8.500C38 19.500 33 14 24 14z',cr)+P('M24 14c9 0 14 5.500 14 12.500 0 4.500-2 7-5 8.500v6h-5c5-8 5-20-4-27z','#dccfae')+C(18.500,27,3.700,'#14284a')+C(29.500,27,3.700,'#14284a')+P('M24 30l2 4h-4z','#14284a')+L('M20.500 37.500v3M24 37.500v3M27.500 37.500v3','#14284a',1.400);
const house=(x,y,s,w,t)=>G(x,y,0,R(-9,-1,18,13,1,w)+P('M-12 1L0-10 12 1z',t)+R(-2.500,4,5,8,.8,'#0005'),s);
const pin=(x,y,s)=>G(x,y,0,P('M-2.500-6c0-2-1.500-3-1.500-6a4 4 0 0 1 8 0c0 3-1.500 4-1.500 6 0 3 4 6 4 12 0 4-1 6-2 8h-9c-1-2-2-4-2-8 0-6 4-9 4-12z',cr)+P('M1-15.800A4 4 0 0 1 4-12c0 3-1.500 4-1.500 6 0 3 4 6 4 12 0 4-1 6-2 8H1c4-9 1-14 0-19z','#d9d2c0')+L('M-2.800-7h5.600M-2.500-4.500h5',red,1.400),s);
const steel=(x,y,r)=>C(x+1.500,y+2,r,'#0003')+C(x,y,r,'#8d98a5')+C(x-r*.18,y-r*.18,r*.78,'#b4bec9')+C(x-r*.35,y-r*.38,r*.28,'#eef3f7')+L(`M${x-r*.8} ${y+r*.3}q${r*.8} ${r*.5} ${r*1.6} 0`,'#6d7885',1);
const V={
skyjo:['#2374bd',grid(['#3cb371','#f6c445','#8fd4f5','#e4574c','#3cb371','#f6c445'])],
papayoo:['#14695a',K(12.500,27,-14,cr,T('7',0,0,13,red)+diam(0,7,.5,red))+K(25,24,2,cr,T('7',0,0,13,ink)+spade(0,7,.5,ink))+K(36.500,27,15,'#7a2f8f',T('20',0,4.500,11,gold))+die(24,40,-10,gold,3,ink)],
cinqrois:['#5a1f5e',[['#d93b3b',-32,9],['#f08a3c',-16,16.500],['#f6c445',0,24],['#3cb371',16,31.500],['#4f8fe0',32,39]].map(([f,a,x],q)=>K(x,30+Math.abs(q-2)*2.300,a,'#fbf5e6',crown(0,-3,.52,f)+[heart,diam,star,spade,(x,y,s,f)=>C(x-3,y+1,3,f)+C(x+3,y+1,3,f)+C(x,y-3,3,f)+R(x-.8,y+1,1.600,5,.5,f)][q](0,6,q===4?.75:.42,f),13,21)).join('')+crown(24,10.500,.8,gold)],
skyjoaction:['#5b2fa6',grid(['#f6c445','#8fd4f5','#3cb371','#8fd4f5','#e4574c','#f6c445'],P('M28 5L13 27h9l-4 17 17-24h-9z','#0004')+P('M27 4L12 26h9l-4 17 17-24h-9z','#fff'))],
skull:['#1a3a6b',C(38,10,4,'#f0e2b0')+skull+crown(24,10.500,.95,gold)],
flip:['#0f858c',K(24,24,0,cr,T('7',0,7,20,'#e4572e'),22,31)+L('M7 30A18 18 0 0 1 8 16','#ffd15c',3)+P('M4 17l5-7 4 8z','#ffd15c')+L('M41 18a18 18 0 0 1-1 14','#ffd15c',3)+P('M44 31l-5 7-4-8z','#ffd15c')],
six:['#7a3da3',bull('#a86a3d','#8c5530')],
take5:['#e08a1e',[0,1,2,3,4].map(i=>K(9+i*7.500,30-[0,2,3,2,0][i],-12+i*6,i===4?red:[cr,'#f1dfba'][i%2],'',11,17)).join('')+P('M12 6c0 5 3 7 7 7h10c4 0 7-2 7-7-2 2-4 3-7 3H19c-3 0-5-1-7-3z',cr)+T('5',39,34,11,'#fff')],
phase10:['#28357f',[0,1,2,3].map(i=>R(6+i*9,34-i*7,9,8+i*7,1,['#4fc3f7','#5fdc98','#f6c445','#ff7d5c'][i])).join('')+L('M37.500 13V4','#fff',1.800)+P('M37.500 4l7 2.500-7 3z','#fff')],
uno:['#23262e',K(13,27,-24,'#2f7fd6')+K(20,24,-8,'#35a853')+K(28,24,8,'#f2c230')+K(35,27,24,'#e2434b',P('M-1.500-5h3v3.500H5v3H1.500V5h-3V1.500H-5v-3h3.500z','#fff'))],
unoflip:['#3b2a78',P('M0 48L48 0v48z','#f4a340')+G(24,24,18,R(-9.500,-13,21,30,3,'#0004')+R(-10.500,-15,21,30,3,'#fff')+P('M-10.500 15v-1L10.500-14v26a3 3 0 0 1-3 3z','#1d1836')+C(-4,-6,3.500,'#e2434b')+C(4.500,7,3.500,'#28c2c9'))],
unowild:['#e2434b',K(24,24,8,'#17181d',P('M0 0V-9A9 9 0 0 1 9 0z','#2f7fd6')+P('M0 0H9A9 9 0 0 1 0 9z','#35a853')+P('M0 0V9A9 9 0 0 1-9 0z','#f2c230')+P('M0 0H-9A9 9 0 0 1 0-9z','#ff6f61')+C(0,0,3,'#fff'),23,33)],
rami:['#1d6296',[7,8,9].map((n,i)=>K(14+i*10,[27,24,27][i],-16+i*16,cr,T(n,-3.500,-3.500,8.500,red)+heart(1,5,.42,red),17,26)).join('')],
belote:['#14693f',K(17,25,-12,cr,spade(0,0,.62,ink),19,28)+K(31,25,12,cr,heart(0,1,.62,red),19,28)],
coinche:['#0b4f61',K(19,27,-10,cr,diam(0,0,.7,red),20,28)+C(33.500,16.500,10.500,'#0004')+C(33,15,10.500,gold)+T('×2',33,19.300,12,'#3a2600')],
tarot:['#5c2352',K(24,25,0,'#ffe9bd',star(0,-1,.72,'#d9762b')+R(-6,8.500,12,1.800,.9,'#7a2b1c'),23,34)+P('M12 5a7 7 0 1 0 5 11A8 8 0 0 1 12 5z','#cbb7f0')+C(40,11,2,gold)+C(41,36,1.500,gold)],
canasta:['#b13a52',K(19,17,-14,cr,heart(0,-3,.4,red),13,22)+K(29,17,12,cr,spade(0,-3,.4,ink),13,22)+P('M7 23h34l-4 18H11z','#c98a45')+P('M24 23h17l-4 18H24z','#ab7034')+L('M8.500 29h31M10 35h28M16 23l2 18M24 23v18M32 23l-2 18','#7d4d20',1.500)],
president:['#24408e',R(17,24,14,18,1,gold)+R(4,30,13,12,1,'#cfd6e2')+R(31,33,13,9,1,'#cf8a52')+T('1',24,38,12,'#5a3d00')+crown(24,14,1,gold)],
rummikub:['#2b7f8c',tile(11,27,-10,'7','#fff3d6',red,17)+tile(24,22,0,'8','#fff3d6','#2f7fd6',17)+tile(37,27,10,'9','#fff3d6','#e58a14',17)+R(4,37,40,5,2,'#0c4650')],
mito:['#f0b429',L('M14 18l-7-5M12 26H4M14 33l-7 5M34 18l7-5M36 26h8M34 33l7 5',ink,2.400)+E(24,27,12,14,'#4a9b3c')+P('M24 13c7 0 12 6 12 14s-5 14-12 14z','#397d2d')+L('M24 19v21','#255a1c',1.600)+C(24,12,6,ink)+C(21.500,11.500,1.700,'#fff')+C(26.500,11.500,1.700,'#fff')+L('M20 6l-3-3M28 6l3-3',ink,1.800)],
trio:['#e2602f',C(24,16,9.500,'#ffd15c')+C(15,31,9.500,'#fff')+C(33,31,9.500,'#7fe0d0')+T('3',24,20,11,'#7a2a0c')+T('3',15,35,11,'#7a2a0c')+T('3',33,35,11,'#0f5a4d')],
pili:['#f7c948',P('M30 12c8 0 11 6 8 14-4 11-17 15-31 13 9-3 12-8 14-15 2-8 4-12 9-12z','#d8262c')+P('M30 12c8 0 11 6 8 14-4 11-17 15-31 13 15 0 25-6 27-17 .600-4-1-8-4-10z','#a8161d')+L('M31 12c-1-4 1-7 5-8','#3d8b37',3.400)+P('M25 13c2-4 10-4 12 1-4-1-8-1-12-1z','#4fa647')+L('M25 19c-1 5-2 8-4 11','#ff8f86',2)],
cabo:['#2c8f86',K(15,28,-8,'#17544f',C(0,0,4,'#2c8f86'),17,25)+K(33,28,8,'#17544f',C(0,0,4,'#2c8f86'),17,25)+P('M8 14c5-7 11-9 16-9s11 2 16 9c-5 6-11 8-16 8S13 20 8 14z','#fff')+C(24,13.500,6,'#f39b2d')+C(24,13.500,3,ink)+C(22.500,12,1.100,'#fff')],
scout:['#2b63b0',P('M24 7L6 22h36z',red)+P('M24 7l-6 15h12z',cr)+R(8,22,32,19,0,cr)+R(8,22,6.400,19,0,red)+R(33.600,22,6.400,19,0,red)+P('M24 24l7 17H17z','#5a1a1a')+P('M6 22h36c0 4-6 4-6 0 0 4-6 4-6 0 0 4-6 4-6 0 0 4-6 4-6 0 0 4-6 4-6 0 0 4-6 4-6 0z','#f6c445')+L('M24 7V2','#fff',1.500)+P('M24 2l6 2-6 2z',gold)],
thegame:['#191a1f',P('M15 6l10 13h-6v22h-8V19H5z','#ff5a3c')+P('M33 42L23 29h6V7h8v22h6z','#f7f3e8')],
themind:['#4b39ae',[19,14.500,10].map((r,i)=>C(24,24,r,['#5c4bc4','#7564dc','#927fef'][i])).join('')+P('M24 9l4 11 11 4-11 4-4 11-4-11-11-4 11-4z','#fff')+C(24,24,3,'#4b39ae')],
schotten:['#8fc3dd',R(0,33,48,15,0,'#5c8a3a')+P('M6 38V21c0-6 9-7 10 0v17z','#8b93a0')+P('M19 41V15c0-7 11-8 12 0v26z','#a5adba')+P('M25.500 9.800c3 .300 5.500 2.200 5.500 5.200v26h-5z','#7f8896')+P('M34 38V24c0-5 8-6 9 0v14z','#8b93a0')+L('M22.500 20l3 3-3 3 3 3','#565e6b',1.500)],
sushi:['#f58f8f',R(6,34,36,5,2,'#8a5a34')+E(24,29,16,7,'#fff')+P('M7 24c4-10 28-13 35-3 1 4-2 6-5 6-9-4-18-3-25 1-3 0-6-1-5-4z','#ff7a45')+L('M15 18l-2 6M22 15.500l-1.500 7M30 15l0 7M36.500 17.500l1.500 6','#ffd0b8',1.800)+R(20,13,8,22,1.500,'#1f3a2c')],
monopolydeal:['#d7efdc',G(17,33,-10,R(-14,-8,28,16,2,'#2c8a52')+R(-11.500,-5.500,23,11,1,'#6dc08b')+C(0,0,4,'#2c8a52'))+house(29,20,1.250,'#e4574c','#b1332a')],
loveletter:['#8e1f3d',R(6,14,36,25,3,'#0004')+R(6,12,36,25,3,cr)+P('M6 14l18 14 18-14v-1a2 2 0 0 0-2-1H8a2 2 0 0 0-2 1z','#e8d9b8')+C(24,26,7.500,red)+heart(24,26,.48,'#fff')],
kittens:['#ffb52e',C(24,29,15,'#0003')+C(23,28,15,'#23262e')+P('M10 21l1-12 9 6zM36 21l-1-12-9 6z','#23262e')+C(17.500,26,3.300,'#b6f05a')+C(28.500,26,3.300,'#b6f05a')+E(17.500,26,.9,2.600,ink)+E(28.500,26,.9,2.600,ink)+P('M21.500 31h3l-1.500 2z','#f39aa5')+L('M35 18c4-1 4-6 8-6','#fff',2)+star(43,10,.42,'#ff4d2e')],
gangoffour:['#7f1220',L('M24 2v7',gold,2)+R(17,8,14,4,1,gold)+E(24,24,15,13,'#e2434b')+P('M24 11c8 0 15 6 15 13s-7 13-15 13c5-7 5-19 0-26z','#c02c36')+T('4',24,30,17,gold)+R(17,36,14,4,1,gold)+L('M24 40v6',gold,2)],
dutch:['#7ec4ea',R(0,38,48,10,0,'#f07d1a')+P('M17 41l3-19h9l3 19z',cr)+P('M25 22h4l3 19h-7z','#ded3b8')+P('M19 22l5-7 6 7z','#a8432f')+G(24.500,20,20,[0,90,180,270].map(a=>`<g transform="rotate(${a})">${R(-1,-17,2,17,0,'#5b3b22')+R(1,-17,5,12,0,'#fff')}</g>`).join('')+C(0,0,2,'#5b3b22'))],
llama:['#3fa7a0',P('M15 46V20c0-2-2-10 1-13l4 5h4l4-5c2 3 1 7 1 9l6 4c2 2 1 7-2 7h-4v19z',cr)+P('M25 27h4v19h-6c3-6 3-13 2-19z','#ddd0b4')+C(26,17,1.700,ink)+C(34.500,21.500,.9,ink)+R(14.500,31,15,4,0,'#e4572e')+R(14.500,35,15,3,0,gold)],
lobo:['#2b3860',C(35,12,8,'#f4e7b4')+P('M8 7l9 8h14l9-8 1 18-9 13-8 6-8-6-9-13z','#8f9bb3')+P('M24 15h7l9-8 1 18-9 13-8 6z','#717d97')+P('M17 27l7 4 7-4-3 12-4 5-4-5z','#eef1f6')+P('M13 21l7 3-1 3-5-1zM35 21l-7 3 1 3 5-1z',gold)+P('M21.500 38h5L24 41z',ink)],
scrabble:['#1f6f52',tile(12,18,-6,'M')+tile(26,18,3,'O')+tile(36,33,8,'T')+tile(20,34,-4,'S')],
boggle:['#2f66bd',tile(14.500,14.500,0,'B','#fff',ink,17)+tile(33.500,14.500,90,'A','#fff',ink,17)+tile(14.500,33.500,-90,'R','#fff',ink,17)+tile(33.500,33.500,0,'E','#ffd15c',ink,17)],
petitbac:['#3f8fd0',G(21,25,-6,R(-13,-17,28,36,2,'#0004')+R(-14,-18,28,36,2,'#fff')+L('M-10-8h20M-10-1h20M-10 6h20M-10 13h20','#bcd4ea',1.400)+L('M-4-16v32','#f0a0a0',1.400)+T('A',-9,-9.500,7,red))+G(35,30,35,R(-3,-16,6,22,0,gold)+P('M-3 6h6l-3 7z','#f3d9b0')+P('M-1.200 10.200h2.400L0 13z',ink)+R(-3,-19,6,4,1,'#e88')) ],
timesup:['#5a3bb0',R(10,5,28,5,2,'#f0a93b')+R(10,38,28,5,2,'#f0a93b')+P('M14 10h20c0 8-7 10-7 14s7 6 7 14H14c0-8 7-10 7-14s-7-6-7-14z','#dff1fb')+P('M17 15h14c-2 4-6 5-7 9-1-4-5-5-7-9z','#ff7d5c')+P('M16 38c1-5 6-6 8-9 2 3 7 4 8 9z','#ff7d5c')+L('M24 24v6','#ff7d5c',1.500)],
blancmanger:['#f3a9bf',E(24,38,18,4.500,'#fff')+P('M10 36c1-12 4-22 14-22s13 10 14 22c-9 3-19 3-28 0z','#fffaf0')+P('M24 14c10 0 13 10 14 22-4 1.300-8 2-12 2.200 5-7 4-17-2-24.200z','#efe0cf')+P('M14 20c3-6 17-6 20 0-1 3-3 1-4 4-1 2-3 2-4-1-1-2-3-1-4 2-1 2-3 1-4-2-1-2-3-1-4-3z','#e4478a')+C(24,11,4,red)+L('M25 8c1-3 3-4 5-4','#3d8b37',1.600)],
ttmc:['#fff1d0',P('M5 34a19 19 0 0 1 9.500-16.500L24 34z','#3cb371')+P('M14.500 17.500a19 19 0 0 1 19 0L24 34z',gold)+P('M33.500 17.500A19 19 0 0 1 43 34H24z','#e4574c')+C(24,34,9,'#fff1d0')+L('M24 34l10-13',ink,3.200)+C(24,34,4,ink)+T('?',24,14,12,'#5b2fa6')],
topten:['#3a9fd6',P('M13 46V26c0-8 5-13 12-13 3 0 5 1 7 3l8 10c2 3-1 7-5 6l-7-1v15z','#fff')+P('M25 13L36 2l-5 14z',gold)+P('M22 13c-9 0-15 7-14 17 2-2 4-2 6-1 0-5 2-10 8-16z','#ff7eb6')+P('M14 29c-4 0-6 4-5 10 2-2 3-2 5-1z','#9b6bff')+C(29.500,21,1.800,ink)+C(37,27.500,.9,'#c99')],
burgerquiz:['#c9302c',P('M7 21C8 11 15 7 24 7s16 4 17 14z','#f0a93b')+P('M24 7c9 0 16 4 17 14H29c2-5 0-10-5-14z','#d98d22')+[[16,14],[23,11.500],[30,14.500],[21,17]].map(p=>E(p[0],p[1],1.600,1,'#fff3d6')).join('')+P('M5 23c3-3 5 2 8 0s5 2 8 0 5 2 8 0 5 2 8 0 4 0 6 0v4H5z','#6cc24a')+R(6,27,36,6,2.500,'#6b3a1e')+P('M8 27h28l-7 5z','#ffd34d')+P('M7 34h34c0 5-3 7-7 7H14c-4 0-7-2-7-7z','#f0a93b')],
hitster:['#e23a8e',C(25,26,17,'#0003')+C(24,24,17,'#17181d')+C(24,24,13,'none','stroke="#3a3d46" stroke-width="1"')+C(24,24,9.500,'none','stroke="#3a3d46" stroke-width="1"')+C(24,24,6,'#ffd34d')+C(24,24,1.500,'#17181d')+L('M33 38V22l9-2v14','#fff',2.400)+C(30.800,38,3,'#fff')+C(39.800,34.500,3,'#fff')],
codenames:['#d9cbb0',P('M0 0h24v48H0z','#c8483e')+P('M24 0h24v48H24z','#2f6fb5')+P('M10 46c0-9 5-13 14-13s14 4 14 13z','#23262e')+E(24,24,9,11,'#f3d3b0')+R(14,20,9,6,2.500,ink)+R(25,20,9,6,2.500,ink)+L('M22 22h4',ink,1.600)+E(24,15.500,17,3.500,'#23262e')+P('M14 15c0-9 4-9 10-8 6-1 10-1 10 8z','#23262e')+R(14,12,20,3,0,'#8a8f9c')],
justone:['#2f9e6b',P('M12 42l5-8h14l5 8z','#1c6e49')+R(7,8,34,26,3,'#0003')+R(7,6,34,26,3,'#fff')+T('1',20,27,21,'#2f9e6b')+G(34,24,30,R(-2.500,-14,5,18,1,'#ff7d5c')+P('M-2.500 4h5L0 10z',ink))],
concept:['#2678bd',C(24,20,16,'#3d92d8')+P('M17 32c0-4-6-7-6-13a13 13 0 0 1 26 0c0 6-6 9-6 13z','#ffe27a')+P('M24 6a13 13 0 0 1 13 13c0 6-6 9-6 13h-5c5-8 5-18-2-26z','#f6c445')+R(17,33,14,3.500,1.700,'#dfe6ee')+R(18,37.500,12,3.500,1.700,'#aeb9c6')+L('M20 21l4 4 4-4M24 25v7','#b3780a',1.700)],
dobble:['#7c4cc4',C(18,20,15,'#0002')+C(17,19,15,'#fff')+C(32,31,13.500,'#0002')+C(31,30,13.500,'#ffefb8')+heart(11.500,14,.42,red)+star(21,12.500,.42,'#f39b2d')+diam(12,25,.4,'#2f7fd6')+star(24,24,.45,'#3cb371')+heart(36.500,25,.42,'#e23a8e')+C(28.500,37,3,'#2f7fd6')+P('M35 33l5 6h-7z','#7c4cc4')],
wonders:['#e5a43a',C(35,13,7,'#fff0b8')+P('M22 9L2 41h40z','#f7dfa4')+P('M22 9l8 32h12z','#c98a2b')+L('M16 19l9.500 1M11.500 26.500l16 1M7 34l22 1','#d9b469',1.300)+P('M20 41v-6h5v6z','#6b4310')+R(0,41,48,7,0,'#a8691a')],
duel:['#6e2430',P('M12 20L24 6l12 14z','#e8c57a')+P('M24 6l12 14H26z','#c39a4a')+G(24,28,45,R(-1.800,-19,3.600,26,1,'#e6ecf2')+R(-6,7,12,3,1,gold)+R(-1.500,10,3,7,1,'#4a2a14'))+G(24,28,-45,R(-1.800,-19,3.600,26,1,'#c3ccd6')+R(-6,7,12,3,1,gold)+R(-1.500,10,3,7,1,'#4a2a14'))],
azul:['#f4f8fb',[[2,2],[25,2],[2,25],[25,25]].map((p,i)=>G(p[0]+10.500,p[1]+10.500,0,R(-10.500,-10.500,21,21,1.500,['#1f5fae','#f39b2d','#e4574c','#1f5fae'][i])+P('M0-8L8 0 0 8-8 0z','#fff')+P('M0-4L4 0 0 4-4 0z',['#1f5fae','#f39b2d','#e4574c','#1f5fae'][i])+[[-10.500,-10.500],[10.500,-10.500],[-10.500,10.500],[10.500,10.500]].map(q=>C(q[0]*.82,q[1]*.82,1.500,'#fff')).join(''))).join('')],
carcassonne:['#8fd0ee',P('M0 34c14-7 34-7 48 0v14H0z','#6fae46')+P('M20 48c1-6 2-9 3-12h3c2 3 5 7 8 12z','#f0e2bd')+R(12,20,24,16,0,'#d6b98a')+R(26,20,10,16,0,'#bb9c69')+R(7,14,8,22,0,'#e6cda2')+R(33,14,8,22,0,'#c4a573')+P('M5 14l6-9 6 9zM31 14l6-9 6 9z','#c0452f')+P('M12 20v-3h4v2h3v-2h4v2h3v-2h4v2h3v1z','#d6b98a')+P('M21 36v-6a3 3 0 0 1 6 0v6z','#5a3a1c')],
kingdomino:['#3a5fb0',G(24,25,-8,R(-19,-9,40,22,3,'#0004')+R(-20,-11,40,22,3,'#7cb84a')+P('M0-11h17a3 3 0 0 1 3 3V8a3 3 0 0 1-3 3H0z',gold)+P('M-16 6l4-10 4 10zM-9 7l3.500-8L-2 7z','#2f7a3c')+L('M5 7V0M10 8v-9M15 7V0','#b98412',2)+crown(-10,-6,.4,'#fff')+crown(10,-6,.4,'#fff'))],
rail:['#f0c46c',R(0,38,48,10,0,'#a86f3a')+L('M2 39h44','#5b3b22',2)+R(10,18,17,14,2,'#b5342b')+R(25,10,14,22,2,'#8f251e')+R(28,14,8,7,1,'#cfeaf7')+R(12,9,6,10,1,ink)+R(10,7,10,3,1,ink)+P('M8 32h33v3H8zM4 36l6-7v7z',ink)+C(14,36,4,'#3a3f4b')+C(24,36,4,'#3a3f4b')+C(35,35,5,'#3a3f4b')+C(14,36,1.500,gold)+C(24,36,1.500,gold)+C(35,35,1.800,gold)+C(22,5.500,3,'#fff')+C(27,4,2,'#fff')],
splendor:['#1d2c56',P('M14 9h20l9 11-19 22L5 20z','#3fb6e8')+P('M14 9h10v11H5z','#8fdcf8')+P('M24 9h10l9 11H24z','#5cc6f0')+P('M15 20h18l-9 22z','#2a94c8')+P('M33 20h10L24 42z','#1f75a5')+star(40,8,.34,'#fff')+star(8,38,.26,'#fff')],
welcome:['#8ad6e6',R(0,36,48,12,0,'#6fb84a')+R(9,20,24,17,0,'#ffe9c4')+P('M5 21l8-10h18l8 10z','#e4574c')+R(33,24,9,13,0,'#f6d6a0')+R(13,25,6,5,.5,'#5fa8c4')+R(23,25,6,12,.5,'#2f7fa0')+[2,8,14,32,38,44].map(x=>P(`M${x-1.8} 45v-8l1.800-2 1.800 2v8z`,'#fff')).join('')+R(0,39,17,2,0,'#fff')+R(30,39,18,2,0,'#fff')],
qwixx:['#eef1f5',[['#e4574c',4],['#f2b91e',3],['#35a853',2],['#2f7fd6',3]].map((l,i)=>R(4,5+i*10,40,8,2,l[0])+[0,1,2,3,4].map(j=>j<l[1]?L(`M${8+j*7.500} ${7+i*10}l4 4m0-4l-4 4`,'#fff',1.700):R(8+j*7.500,7+i*10,4,4,1,'#fff6')).join('')).join('')],
qwinto:['#2a2f45',die(15,18,-12,'#f28a2e',5)+die(33,17,10,'#f6cf3f',3,'#5a4300')+die(24,34,4,'#8a4fd0',6)],
patchwork:['#e9d9b8',R(4,4,20,18,1,'#5a8fbf')+R(24,4,20,24,1,'#d96b5a')+R(4,22,20,22,1,'#e3b341')+R(24,28,20,16,1,'#6fa577')+L('M7 8h14M7 13h14M7 18h14','#8fb8dc',1.500)+[[29,10],[38,10],[33.500,17],[29,24],[38,24]].map(p=>C(p[0],p[1],1.500,'#fff')).join('')+L('M24 5v38M5 22h18M25 28h18','#fff" stroke-dasharray="2.500 2.500',1.500)+C(24.800,26,8.500,'#0003')+C(24,25,8.500,'#8a4fd0')+C(24,25,6,'#a874e6')+[[22,23],[26,23],[22,27],[26,27]].map(p=>C(p[0],p[1],1.200,'#3c1c66')).join('')],
takenoko:['#a5cf5f',L('M40 48V2','#4d8f3a',5)+L('M37.500 14h5M37.500 28h5','#2f6a24',1.800)+P('M40 14c-1-6-5-8-9-8 0 5 4 8 9 8z','#4d8f3a')+C(9,16,5,ink)+C(29,16,5,ink)+C(19,26,14,'#fff')+E(13.500,25,3.800,4.700,ink,'transform="rotate(20 13.5 25)"')+E(24.500,25,3.800,4.700,ink,'transform="rotate(-20 24.5 25)"')+C(14,24.500,1.400,'#fff')+C(24,24.500,1.400,'#fff')+E(19,31,2.200,1.500,ink)+L('M16 34.500c1.500 1.500 4.500 1.500 6 0',ink,1.300)],
kingdombuilder:['#5b93bd',[[13,14,'#7cb84a'],[31,14,'#e0b04a'],[22,29.500,'#c98a5a'],[40,29.500,'#3f7d3a'],[4,29.500,'#8fa0b0']].map(h=>P(`M${h[0]} ${h[1]-10}l9 5v10l-9 5-9-5v-10z`,h[2])).join('')+house(22,30,.75,'#fff','#d93b3b')+house(31,14,.55,'#fff','#d93b3b')],
cascadia:['#f3b56b',P('M0 34L13 13l9 13 8-15 18 23v14H0z','#3f7f87')+P('M13 13l5 7-4 3-4-3-2 1zM30 11l6 8-4 2-4-3-3 2z','#fff')+R(0,34,48,14,0,'#2b5f7a')+P('M9 39c6-7 17-7 23-1l6-5c1 4 1 7 0 11l-6-4c-6 6-17 6-23-1z','#f0694a')+C(15,38,1.300,'#fff')+L('M20 36c1 2 1 4 0 6','#b8432b',1.300)],
harmonies:['#f7dfae',E(14,41,9,3,'#0002')+E(34,41,9,3,'#0002')+[[14,37,'#8a5a34'],[14,31,'#8a5a34'],[14,24,'#4da34a']].map((t,i)=>E(t[0],t[1]+3,8.500,3.600,'#0003')+R(t[0]-8.500,t[1]-1,17,4,0,t[2])+E(t[0],t[1]+3,8.500,3.300,t[2])+E(t[0],t[1]-1,8.500,3.300,['#a9744a','#a9744a','#7cc85f'][i])).join('')+[[34,37,'#7f8896','#aab3bf'],[34,31,'#e4574c','#ff8372']].map(t=>R(t[0]-8.500,t[1]-1,17,4,0,t[2])+E(t[0],t[1]+3,8.500,3.300,t[2])+E(t[0],t[1]-1,8.500,3.300,t[3])).join('')+L('M27 14c2-3 4-3 6 0 2-3 4-3 6 0','#3a6f8f',2)],
akropolis:['#3f9bd4',P('M0 40c12-5 36-5 48 0v8H0z','#6fae46')+P('M24 6L5 18h38z','#fff')+P('M24 6l19 12H28z','#dbe3ea')+R(6,18,36,4,0,'#e9eef3')+[9,17.500,26,34.500].map(x=>R(x,22,5,14,.8,'#fff')+R(x+3,22,2,14,.5,'#cfd8e0')).join('')+R(5,36,38,3.500,.5,'#e9eef3')+R(3,39.500,42,3.500,.5,'#cfd8e0')+C(24,14,2,'#f39b2d')],
seasalt:['#fbe6c5',C(37,11,5,'#f7a85c')+P('M5 27h38l-8 11H13z','#e4574c')+P('M24 27h19l-8 11H24z','#c23f35')+P('M24 7L12 27h12z','#fff')+P('M24 7l13 20H24z','#e2d6c4')+P('M0 37c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0v11H0z','#2f8fb5')+L('M4 43c3-2 6-2 9 0M22 43c3-2 6-2 9 0','#8fd0e6',1.600)],
flechettes:['#20352b',C(22,26,18,'#15161a')+[15.500,12,8.500,5].map((r,i)=>C(22,26,r,['#e2434b','#f7ecd2','#35a853','#f7ecd2'][i])).join('')+C(22,26,2.300,red)+L('M22 26L37 11','#c9d3e0',2.600)+P('M35 13l2-8 5-3v6h5l-3 5z',gold)],
petanque:['#dcb988',P('M0 36c16-4 32-4 48 0v12H0z','#c79f69')+steel(16,26,11)+steel(34,31,8.500)+C(27,41,3.300,'#0003')+C(26,40,3.300,'#e4572e')],
billard:['#0f7a52',R(0,0,48,7,0,'#6b3f1f')+C(5,8,4.500,'#0a2a1e')+C(20.500,29,13,'#0003')+C(19,27,13,'#17181d')+C(17.500,24.500,6.500,'#fff')+T('8',17.500,28.700,11.500,ink)+C(36.500,18.500,7.500,'#0003')+C(35.500,17,7.500,'#f2b91e')+C(33,14.500,2,'#fff8')+C(37.500,38.500,6.500,'#0003')+C(36.500,37,6.500,cr)],
bowling:['#27479a',P('M0 40h48v8H0z','#d9a45c')+pin(12,26,.95)+pin(36,26,.95)+pin(24,24,1.150)+C(36,38,8,'#0003')+C(35,37,8,'#e4572e')+C(32.500,34.500,1.200,ink)+C(35.800,33.500,1.200,ink)+C(35,37,1.200,ink)],
babyfoot:['#2c9150',L('M0 24V0M0 40h48','#fff5',1.500)+R(0,12,48,4,0,'#c9d3e0')+R(0,14.500,48,1.500,0,'#8d98a5')+C(20,8,5,'#f3d3b0')+R(14,13,12,17,3,'#e4574c')+R(20,13,6,17,3,'#c23f35')+R(15,30,10,6,0,cr)+R(15.500,36,9,4,1.500,ink)+C(36.500,37.500,5.500,'#0003')+C(35.500,36,5.500,'#fff')+P('M35.500 33.500l2.400 1.700-.900 2.800h-3l-.900-2.800z',ink)],
palets:['#7db4d8',G(24,27,0,R(3-24,14-27,42,28,1,'#0003')+R(3-24,12-27,42,28,1,'#c98d4f')+[19,26,33].map(y=>R(-21,y-27,42,1,0,'#9c6530')).join(''))+[[15,22],[33,30],[31,19]].map(p=>E(p[0]+1,p[1]+2,7,5,'#0003')+E(p[0],p[1]+1.200,7,5,'#3a3f4b')+E(p[0],p[1],7,5,'#5d6675')+E(p[0],p[1],3,2,'#3a3f4b')).join('')+E(22,31,3.200,2.300,gold)]
};
return V})();
const vignette=k=>`<svg class="vig" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="${VIG[k][0]}"/>${VIG[k][1]}</svg>`;


/* ---------- outils ---------- */
const hote=document.getElementById('v-scores'),R=hote.attachShadow({mode:'open'});R.innerHTML=GABARIT;const $=s=>R.querySelector(s);let direct=false;
const ferme=()=>{direct=false;hote.hidden=true;QG.maison2?.maj()};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=a=>a.reduce((x,y)=>x+y,0);
const sg=n=>n>0?'+'+n:n<0?'−'+-n:'0';
const nb=n=>n<0?'−'+-n:''+n;
const teint=(g,r,i,v)=>g.k==='skull'?(skullHit(g.r[r],i)?'vert':'rouge'):cl(isLow(g)?-v:v);
const cl=n=>n>0?'ok':n<0?'ko':'dim';
const copy=o=>JSON.parse(JSON.stringify(o));
const pl=(n,w)=>n+' '+w+(n>1?'s':'');

/* ---------- dessins ---------- */
const GL={
 heart:'M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z',
 spade:'M12 2c7 6 10 9 10 13a4.500 4.500 0 0 1-8.500 2L15 22H9l1.500-5A4.500 4.500 0 0 1 2 15c0-4 3-7 10-13z',
 diam:'M12 1l8 11-8 11L4 12z',
 club:'M12 2a5 5 0 0 1 4.300 7.500A5 5 0 1 1 13.500 16L15 22H9l1.500-6A5 5 0 1 1 7.700 9.500 5 5 0 0 1 12 2z',
 star:'M12 1l3.200 7.300 7.800.8-5.900 5.200 1.800 7.700L12 18l-6.900 4 1.800-7.700L1 9.100l7.800-.8z',
 moon:'M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2z',
 crown:'M2 6l5 5 5-8 5 8 5-5-2 14H4z',
 bolt:'M14 1L4 14h7l-2 9 11-14h-7z',
 drop:'M12 1c5 7 8 10 8 14a8 8 0 0 1-16 0c0-4 3-7 8-14z',
 leaf:'M3 21C2 9 9 3 22 2c0 13-6 19-15 16l-2 4z',
 sail:'M11 1v15H2zM13 4l8 12h-8zM1 18h22l-4 5H5z',
 key:'M7 2a6 6 0 0 1 5.700 8L22 19v3h-5v-3h-3v-3l-3.500-3A6 6 0 1 1 7 2zm-1 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'};
const GK=Object.keys(GL);
const gl=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${GL[k]||GL.star}"/></svg>`;
/* initiale sur le symbole ; une lettre de plus si deux joueurs commencent pareil */
const ini=p=>{const n=(p.n||'').trim(),u=Array.from(n);if(!n)return'';const d=n.match(/\s(\d+)$/);if(d)return(u[0]+d[1]).toUpperCase();
 const l=(V.v==='setup'?V.s?.p:['stats','home','regles'].includes(V.v)?null:cur()?.p)||[],o=l.map(x=>(x.n||'').trim()).filter(x=>x&&x!==n),e=k=>u.slice(0,k).join('').toLocaleLowerCase();
 if(!o.some(x=>x.toLocaleLowerCase().startsWith(e(1))))return u[0].toLocaleUpperCase();
 let k=2;while(k<u.length&&o.some(x=>x.toLocaleLowerCase().startsWith(e(k))))k++;return u[0].toLocaleUpperCase()+(u[k-1]||'')};
const avi=p=>{const t=ini(p);return gl(GK[(p.a|0)%GK.length])+(t?`<b class="ini${t.length>1?' d':''}" aria-hidden="true">${esc(t)}</b>`:'')};
const av=(p,s='',attr='')=>`<${attr?'button':'span'} class="av ${s} ${ini(p)?'li':''}" ${attr}>${avi(p)}</${attr?'button':'span'}>`;
const polar=(a,r)=>[200+r*Math.cos(a),200+r*Math.sin(a)].map(v=>v.toFixed(1));
const ring=(r,c,w,x='')=>`<circle cx="200" cy="200" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
const ticks=(n,a,b)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI-Math.PI/2;return`<path d="M${polar(t,a)}L${polar(t,b)}" stroke="var(--acc)" stroke-opacity="${i%5?.25:.7}"/>`}).join('');

/* ---------- règles ---------- */
const TH=[56,51,41,36];
const cards=(g,r)=>Math.min(r+1,Math.floor((g.o.ext?74:70)/g.p.length));
const BON=[['c','14 couleur',10,3],['n','14 noir',20,1],['m','Pirate › Sirène',20,2],['k','Skull King › Pirate',30,6],['s','Sirène › Skull King',40,1]];
const skullBid=(d,i)=>Math.max(0,d.bid[i]+(d.hi===i?d.hv:0));
const skullHit=(d,i)=>skullBid(d,i)===d.won[i];
/* mise ratée : aucun bonus, sauf si l'option « Toujours » a été choisie au départ */
const skullBon=(g,d,i)=>skullHit(d,i)||g.o.bon==='tj';
const netB=(g,d)=>d.bo.forEach((x,i)=>{if(!d.won[i])for(const k of 'cnmksr')x[k]=0;if(!skullBon(g,d,i))for(const k of 'cnmks')x[k]=0;if(!skullHit(d,i))x.l=0});
function skullOne(g,d,i,r){
 const b=skullBid(d,i),w=d.won[i],hit=b===w,x=d.bo[i];
 const base=b===0?(hit?10:-10)*(r+1):hit?20*b:-10*Math.abs(b-w);
 let bo=w>0?sum(BON.map(q=>x[q[0]]*q[2])):0;
 if(!(hit||g.o.bon==='tj'))bo=0;
 const loot=hit?x.l*20:0;
 const ras=w>0?(hit?x.r:g.o.mal==='tj'?-x.r:0):0;
 return base+bo+loot+ras;
}
function belote(g){
 let carry=0;const co=g.o.v==='c';
 return g.r.map(d=>{
  const a=d.tk,b=1-a,s=[0,0],be=t=>d.be===t?20:0,an=co||g.o.an!=='1'?[0,0]:d.an,all=an[0]+an[1];
  let pa=d.cap===a?252:d.cap===b?0:d.p,pb=d.cap===b?252:d.cap===a?0:162-d.p;
  const rnd=()=>{if(g.o.ar!=='1')return;if(d.cap>=0){pa=pa?250:0;pb=pb?250:0;return}pa=pa%10>5?Math.ceil(pa/10)*10:Math.floor(pa/10)*10;pb=160-pa};
  if(co){
   const ok=d.ct===250?d.cap===a:pa+be(a)>=d.ct&&pa+be(a)>pb+be(b);
   const faits=g.o.pt==='f';rnd();
   if(ok&&d.cx===1){s[a]=d.ct+(faits?pa:0);s[b]=faits?pb:0}
   else s[ok?a:b]=d.ct*d.cx+(faits?160:0);
   s[a]+=be(a);s[b]+=be(b);return s;
  }
  const A=pa+be(a)+an[a],B=pb+be(b)+an[b];
  const lit=A===B&&d.cap<0,ok=d.cap===a||d.cap!==b&&A>B;rnd();
  if(lit&&g.o.eg==='l'){s[b]=pb+be(b)+an[b];carry+=pa+be(a)+an[a];return s}
  if(ok){s[a]=pa+be(a)+(d.cap===a?all:an[a])+carry;s[b]=pb+be(b)+(d.cap===a?0:an[b])}
  else{s[b]=(d.cap===b?(g.o.ar==='1'?250:252):g.o.ar==='1'?160:162)+all+be(b)+carry;s[a]=be(a)}
  carry=0;return s;
 });
}
function tarot(g){
 const n=g.p.length;
 return g.r.map(d=>{
  const df=d.p-TH[d.b],w=df>=0?1:-1;
  const S=((25+Math.ceil(Math.abs(df)))*w+d.pb*10)*d.c+w*(d.ga+d.gd)+d.ch;
  const s=Array(n).fill(-S);
  if(n===5&&d.pa>=0&&d.pa!==d.tk){s[d.tk]=2*S;s[d.pa]=S}else s[d.tk]=(n-1)*S;
  return s;
 });
}
const flipPts=h=>h.x?0:sum(h.n)*(h.d?2:1)+sum(h.m)+(h.n.length===7?15:0);
const hand=g=>g.r.map(d=>g.o.m==='k'?d.p.map((v,i)=>i===d.w?sum(d.p.filter((_,j)=>j!==d.w)):v?-v:0):g.o.m==='g'?d.p.map((_,i)=>i===d.w?sum(d.p.filter((_,j)=>j!==d.w)):0):d.p.map((v,i)=>i===d.w?0:v));

/* LOBO 77 : total = jetons restants, 0 = nage, -1 = éliminé */
function lobo(g){
 const left=g.p.map(()=>g.o.t);
 return g.r.map(d=>g.p.map((_,i)=>{const x=Math.min(left[i]+1,d.l[i]+(d.k===i?1:0));left[i]-=x;return x?-x:0}));
}
const before=(g,r)=>{const b=lobo({...g,r:g.r.slice(0,r)});return g.p.map((_,i)=>g.o.t+sum(b.map(x=>x[i])))};
const during=(g,d,r)=>before(g,r).map((v,i)=>v-d.l[i]);
function dealer(g,r){
 const n=g.p.length;if(g.k!=='lobo')return[(g.dl+r)%n,(g.dl+r+1)%n];
 const nx=(i,b)=>{for(let j=1;j<=n;j++)if(b[(i+j)%n]>=0)return(i+j)%n;return i};
 let d=g.dl;for(let q=1;q<=r;q++)d=nx(d,before(g,q));
 return[d,nx(d,before(g,r))];
}
const shown=(g,v,i)=>E(g)==='phase'?`Phase ${Math.min(10,phases(g,i)+(g.done?0:1))}, ${nb(v)}`:g.k!=='lobo'?nb(v):v<0?'Éliminé':v?pl(v,'jeton'):'Nage';

/* points libres, avec la règle de celui qui arrête la manche */
const gang=v=>v*(v>15?5:v>13?4:v>10?3:v>7?2:1);
function points(g){
 const c=G[g.k],tot=g.p.map(()=>0),used=g.p.map(()=>false);
 return g.r.map(d=>{
  let p=d.p.slice();const k=d.c,lo=k>=0&&Math.min(...p.filter((_,i)=>i!==k));
  if(c.rule==='gang')p=p.map(gang);
  if(k>=0){
   if(c.rule==='double'&&p[k]>0&&p[k]>=lo)p[k]*=2;
   if(c.rule==='cabo')p[k]=p[k]<=lo?0:p[k]+g.o.pe;
   if(c.rule==='dutch'&&p[k]>lo)p[k]=g.o.pe==='x'?p[k]*2:p[k]+g.o.pe;
  }
  if(c.rule==='cabo'&&d.kz>=0)p=p.map((_,i)=>i===d.kz?0:50);
  return p.map((v,i)=>{if(c.rule==='cabo'&&g.o.re==='1'&&!used[i]&&tot[i]+v===100){used[i]=true;v-=50}tot[i]+=v;return v});
 });
}
/* feuille de fin de partie */
const cell=(c,j,v)=>{const x=c.c[j][1]||{};return x.raw?0:x.f?x.f(v):v*(x.m||1)};
const sheet=(c,all)=>{const t=c.table?c.table[1](all):all.map(()=>0);return all.map((v,i)=>sum(v.map((x,j)=>cell(c,j,x)))+(c.plus?c.plus[1](v):0)+t[i]+0)};
/* fléchettes : on descend jusqu'à zéro, une volée de trop ne compte pas */
function darts(g){
 const left=g.p.map(()=>g.o.t),n=g.p.length;let end=false;
 return g.r.map(d=>{const o=Array(n).fill(0);for(let q=0;q<n;q++){const i=(g.dl+q)%n,v=d.p[i],a=left[i]-v;if(end||!v||a<0||a===1&&g.o.db==='1')continue;left[i]=a;o[i]=-v;if(!a)end=true}return o});
}
/* bowling */
const need=(b,f)=>f<9?(b[0]===10?1:2):b.length<2?2:b[0]===10||b[0]+b[1]===10?3:2;
const pins=(b,f)=>{if(!b.length)return 10;if(f<9)return 10-b[0];if(b.length===1)return b[0]===10?10:10-b[0];return b[1]===10||b[0]+b[1]===10&&b[0]!==10?10:b[0]===10?10-b[1]:10};
function bowling(g){
 return g.r.map((d,f)=>d.b.map((b,i)=>{
  const next=g.r.slice(f+1).flatMap(x=>x.b[i]);let s=sum(b);
  if(f<9)s+=b[0]===10?sum(next.slice(0,2)):s===10?sum(next.slice(0,1)):0;return s}));
}
function places(g){
 const n=g.p.length;
 return g.r.map(d=>{const s=Array(n).fill(0);d.o.forEach((i,q)=>{s[i]=q===0?2:q===n-1?-2:n>3&&q===1?1:n>3&&q===n-2?-1:0});return s});
}
const SC={pts:points,hand,win:g=>g.r.map(d=>g.p.map((_,i)=>i===d.w?d.v:0)),coop:g=>g.r.map(d=>[d.n]),fiche:g=>g.r.map(d=>sheet(G[g.k],d.f)),rang:places,phase:g=>g.r.map(d=>d.p.slice()),dart:darts,bowl:bowling,
 belote,tarot,lobo,skull:g=>g.r.map((d,r)=>g.p.map((_,i)=>skullOne(g,d,i,r))),flip:g=>g.r.map(d=>d.h.map(flipPts))};
const G=CATALOG,ORDER=Object.keys(G);
for(const k of ORDER){const c=G[k];c.e??=k;c.o??=[];c.r??='Manche';c.u??='point';c.def??=Math.max(c.min,Math.min(4,c.max));c.sc=SC[c.e];c.s=c.team?'4 joueurs, 2 équipes':c.camp?(c.min===c.max?`${c.min} équipes`:`${c.min} à ${c.max} équipes`):jq(c.min,c.max)}
const E=g=>G[g.k].e;
const goal=g=>{const t=g.o.t;return t==='n'?g.p.length:t==='auto'?G[g.k].auto[g.p.length]:t||0};
const phases=(g,i)=>sum(g.r.map(d=>d.f[i]));
const rn=(g,n)=>pl(n,G[g.k].r.toLowerCase());

const units=g=>E(g)==='coop'?[{n:'Toute la table',m:g.p.map((_,i)=>i),a:g.p[0].a}]:G[g.k].team?[0,1].map(t=>({n:g.p[t].n+' & '+g.p[t+2].n,m:[t,t+2],a:g.p[t].a})):g.p.map((p,i)=>({n:p.n,m:[i],a:p.a}));
const score=g=>{const by=G[g.k].sc(g),tot=units(g).map((_,i)=>(G[g.k].base?.(g)||0)+sum(by.map(r=>r[i])));return{by,tot}};
const isLow=g=>E(g)==='hand'?g.o.m==='c':!!G[g.k].low;
const won=g=>G[g.k].only?g.r[0]?.n===G[g.k].top:g.r[0]?.ok===1;
const rank=(g,tot)=>{
 if(E(g)==='coop')return[g.r.length&&!won(g)&&!G[g.k].only?2:1];
 if(E(g)==='phase')tot=tot.map((v,i)=>v-phases(g,i)*1e5);
 const star=G[g.k].inst?g.r.at(-1)?.v??-1:-1;if(star>=0)tot=tot.map((v,i)=>i===star?1e6:v);
 /* à LOBO 77, les éliminés sont classés du dernier sorti au premier */
 if(g.k==='lobo')tot=tot.map((v,i)=>{if(v>=0)return v;let q=0;while(q<g.r.length&&before(g,q+1)[i]>=0)q++;return q-1e4});
 return tot.map(v=>1+tot.filter(w=>isLow(g)?w<v:w>v).length)};
function over(g){
 const n=g.r.length,c=G[g.k],e=c.e;if(!n)return false;if(g.man||e==='fiche'||e==='coop')return true;
 if(e==='lobo')return score(g).tot.filter(v=>v>=0).length<=1;
 if(e==='dart')return score(g).tot.some(v=>v===0);
 if(e==='bowl')return n>=10;
 if(e==='phase')return g.p.some((_,i)=>phases(g,i)>=10);
 if(c.inst&&g.r.at(-1).v>=0)return true;
 const t=goal(g);if(!t)return false;
 if(c.ro||e==='skull')return n>=t;
 const{tot}=score(g),mx=Math.max(...tot);
 return mx>=t&&(isLow(g)||tot.filter(v=>v===mx).length===1);
}
function blank(g){
 const n=g.p.length,z=()=>Array(n).fill(0);
 return{skull:()=>({st:0,bid:z(),won:z(),hi:-1,hv:0,kr:0,bo:g.p.map(()=>({c:0,n:0,m:0,k:0,s:0,l:0,r:0}))}),
  belote:()=>({tk:-1,ct:80,cx:1,p:g.o.v==='c'?82:81,cap:-1,be:-1,an:[0,0]}),
  tarot:()=>({tk:-1,pa:-1,c:2,b:1,p:51,pb:0,ga:0,gd:0,ch:0}),
  hand:()=>({w:-1,p:z()}),pts:()=>({p:z(),c:-1,kz:-1,v:-1,...(G[g.k].cartes?{k:g.p.map(()=>[])}:{})}),win:()=>({w:-1,v:1}),coop:()=>({ok:-1,n:G[g.k].start||0}),
  fiche:()=>({f:g.p.map(()=>G[g.k].c.map(()=>0)),v:-1}),rang:()=>({o:[]}),phase:()=>({p:z(),f:z()}),dart:()=>({p:z()}),bowl:()=>({b:g.p.map(()=>[])}),
  flip:()=>({h:g.p.map(()=>({n:[],d:0,m:[],x:0}))}),
  lobo:()=>({l:z(),k:-1})}[E(g)]();
}
function problem(g,d,r){
 if(g.k==='skull'&&d.st===1&&!d.rc){const left=cards(g,r)-d.kr-sum(d.won);return left?(left>0?`Il reste ${pl(left,'pli')} à attribuer`:`${pl(-left,'pli')} en trop`):''}
 if(E(g)==='belote'&&d.tk<0)return"Choisis l'équipe qui prend";
 if(g.k==='tarot')return d.tk<0?'Choisis le preneur':g.p.length===5&&d.pa<0?'Choisis le joueur appelé':'';
 const e=E(g),c=G[g.k];if(e==='hand'&&d.w<0)return'Choisis qui a posé toutes ses cartes';
 if(e==='pts'&&c.close&&d.c===-1&&!(d.kz>=0))return c.close;
 if(c.total){const m=c.total-sum(d.p);if(m)return m>0?`Il reste ${pl(m,'point')} à attribuer`:`${pl(-m,'point')} en trop`}
 if(e==='coop'&&!c.only&&d.ok<0)return'Gagné ou perdu ?';
 if(e==='rang'&&d.o.length<g.p.length)return'Touche les joueurs dans l’ordre où ils finissent';
 if(e==='bowl'){const i=d.b.findIndex(b=>b.length<need(b,r));if(i>=0)return'Au tour de '+esc(g.p[i].n)}
 if(g.k==='lobo'&&d.k<0&&during(g,d,r).filter(v=>v>=0).length>1)return'Choisis qui a atteint 77';
 return'';
}

/* ---------- stockage : appareil, puis compte si disponible ---------- */
const KEY='scores-table-v1';let DB={};
try{DB=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let cloud=null,cloudOk=false;const chain={};
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch{}};
function push(id){
 if(!cloud)return;
 chain[id]=(chain[id]||Promise.resolve()).then(()=>cloud.doc(id).set({u:DB[id].u,j:JSON.stringify(DB[id])})).catch(()=>{cloudOk=false});
}
function save(g){g.u=Date.now();DB[g.id]=g;local();push(g.id);QG.maison2?.maj()}
const games=()=>Object.values(DB).filter(g=>!g.del&&G[g.k]).sort((a,b)=>b.c-a.c);
async function connect(){
 try{
  const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
  const id=await user?.id();if(!db||!id)return;
  const base='f-parties';
  cloud={doc:i=>db.doc(base+'/'+i)};
  db.collection(base).onSnapshot(s=>{
   const seen={};let ch=false;
   for(const q of s.docs){const v=q.data();seen[q.id]=v.u;if(v.u>(DB[q.id]?.u||0)){try{DB[q.id]=JSON.parse(v.j);ch=true}catch{}}}
   if(!s.metadata?.fromCache){for(const i in DB)if(DB[i].u>(seen[i]||0))push(i);if(!cloudOk){cloudOk=true;ch=ch||V.v==='home'}}
   if(ch){local();QG.maison2?.maj();if(!hote.hidden&&V.v!=='setup'&&!/INPUT/.test(R.activeElement?.tagName))draw()}
  },()=>{cloudOk=false});
 }catch{}
}

/* ---------- vues ---------- */
let V={v:'home'};
const cur=()=>DB[V.id];
const go=v=>{if(direct&&v.v==='home')return ferme();V=v;draw();($('#app').scrollTop=0)};
const btn=(a,l,c='',x='')=>`<button class="${c}" data-a="${a}" ${x}>${l}</button>`;
const seg=(p,opts,val,lab='')=>`<div class="seg" role="group" aria-label="${esc(lab)}">${opts.map(([v,l])=>`<button data-a="set" data-p="${p}" data-v='${esc(JSON.stringify(v))}' aria-pressed="${v===val}">${esc(l)}</button>`).join('')}</div>`;
const stp=(p,val,min,max,lab,by=1,c='')=>`<div class="cnt"><button class="rd ${c}" data-a="inc" data-p="${p}" data-v="${-by}" aria-label="Moins, ${esc(lab)}" ${val-by<min?'disabled':''}>−</button><div class="num ac">${val}<small>${lab}</small></div><button class="rd ${c}" data-a="inc" data-p="${p}" data-v="${by}" aria-label="Plus, ${esc(lab)}" ${val+by>max?'disabled':''}>+</button></div>`;
const head=(t,a,r='',k='')=>`<header>${a?btn(a,'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>','bk','aria-label="Retour"'):''}${k?vignette(k):''}<h2>${t}</h2>${r}</header>`;
const date=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
const state=g=>{const{tot}=score(g),u=units(g),r=rank(g,tot);return{tot,u,r,lead:E(g)==='coop'?(G[g.k].only?G[g.k].say(tot[0]):won(g)?'Gagné':'Perdu'):u.filter((_,i)=>r[i]===1).map(x=>x.n).join(', ')}};

const lig=(g,a)=>{const s=state(g);return`<div class="li"><button class="lig ${g.done?'':'vite'}" data-a="${a}" data-id="${esc(g.id)}"><span class="rond">${vignette(g.k)}</span><span><b>${G[g.k].n}</b><small>${date(g.c)}${E(g)==='fiche'||E(g)==='coop'?'':', '+rn(g,g.r.length)}</small><small>${esc(E(g)==='coop'?(g.done?pl(s.tot[0],'').trim()+' '+G[g.k].lab:g.p.map(p=>p.n).join(', ')):s.u.map((x,i)=>(x.n+' '+(g.k==='lobo'?shown(g,s.tot[i]).toLowerCase():nb(s.tot[i]))).replace(/ /g,'\u00a0')).join(', '))}</small></span><em>${g.done?esc(s.lead):E(g)==='fiche'||E(g)==='coop'?'En cours':G[g.k].r+' '+(g.r.length+1)}</em></button><button class="del" data-a="del" data-id="${esc(g.id)}" aria-label="${g.done?'Supprimer':'Annuler'} la partie de ${G[g.k].n} du ${date(g.c)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9.500 7V4h5v3M6.500 7l1 13h9l1-13M10.200 11v5.500M13.800 11v5.500"/></svg></button></div>`};
/* à la belote, places 0 et 2 contre 1 et 3 : on les montre équipe par équipe */
const GEN=/^(Joueur|Équipe) \d+$/;
const ph=(k,q)=>G[k].noms?.[q]||(G[k].camp?'Équipe ':'Joueur ')+(q+1);
const seats=s=>G[s.k].team?[0,2,1,3]:s.p.map((_,i)=>i);
const plat=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const jrow=k=>`<div class="li"><button class="lig" data-a="${V.v==='regles'?'regle':'new'}" data-k="${k}"><span class="rond">${vignette(k)}</span><span><b>${G[k].n}</b><small>${G[k].s}</small></span></button></div>`;
/* d'abord les noms qui commencent par la recherche, puis ceux qui la contiennent */
function search(q){
 const w=plat(q),z=w.replace(/ /g,'');if(!z)return ORDER;
 const note=k=>{const n=plat(G[k].n),a=n+' '+plat(G[k].al||'')+(w.length>3?' '+plat(CATS.find(c=>c[0]===G[k].cat)[1]):'');
  return n.startsWith(w)||n.replace(/ /g,'').startsWith(z)?3:(' '+n).includes(' '+w)?2:a.includes(w)||a.replace(/ /g,'').includes(z)||w.split(' ').every(x=>a.includes(x))?1:0};
 return ORDER.map(k=>[k,note(k)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
}
const found=q=>{const l=search(q);return l.length?`<div class="list">${l.map(jrow).join('')}</div>`:`<p class="empty">Aucun jeu ne correspond à « ${esc(q)} ».</p>`};
const finder=()=>` <div class="find" role="search"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS.loupe}</svg><input id="q" type="search" aria-label="Chercher un jeu" placeholder="Chercher parmi ${ORDER.length} jeux" autocomplete="off" autocorrect="off" enterkeyhint="go" value="${esc(V.q||'')}"><button data-a="clear" aria-label="Effacer la recherche" ${V.q?'':'hidden'}>×</button></div>
 <div id="res" aria-live="polite" ${V.q?'':'hidden'}>${V.q?found(V.q):''}</div>`;
const paper=t=>{let h='',u=false;for(const l of t.split('\n')){const li=l.startsWith('- ');if(u&&!li)h+='</ul>';if(li&&!u)h+='<ul>';u=li;h+=l.startsWith('# ')?`<h3>${esc(l.slice(2))}</h3>`:li?`<li>${esc(l.slice(2))}</li>`:`<p>${esc(l)}</p>`}return h+(u?'</ul>':'')};
const VIEW={
home(){
 const all=games(),run=all.filter(g=>!g.done),last=all.filter(g=>g.done).slice(0,4);
 return`<div class="top"><h1 style="font-size:29px">On joue à quoi ?</h1>${btn('quitter','Fermer')}</div>
 ${finder()}
 <div id="hs" ${V.q?'hidden':''}><div id="cote">${run.length?`<section><h2>En cours</h2><div class="list">${run.slice(0,4).map(g=>lig(g,'open')).join('')}</div></section>`:''}
 <section><h2>Tous les jeux</h2>${seg('cat',CATS,V.cat||'c','Catégorie')}<div class="list">${ORDER.filter(k=>G[k].cat===(V.cat||'c')).map(jrow).join('')}</div></section>
 ${last.length?`<section><h2>Dernières parties</h2><div class="list">${last.map(g=>lig(g,'see')).join('')}</div></section>`:''}
 <p class="dim" style="font-size:14px">${cloudOk?'Parties communes à la maison, retrouvées sur vos appareils.':'Parties enregistrées sur cet appareil.'}</p></div></div>`},

setup(){
 const s=V.s,c=G[s.k],names=[...new Set([...games().flatMap(g=>g.p.map(p=>p.n)),...[...(QG.cadeaux?.P?.values()||[])].filter(p=>!p.membres).map(p=>p.nom)])].filter(n=>!GEN.test(n)),camp=c.camp?'Équipe':'Joueur';
 const opts=c.o.filter(o=>!o[5]||o[5]===s.o.v);
 const seat=seats(s),pj=i=>{const p=s.p[i],q=seat.indexOf(i);return`<div class="pj ${c.deal&&s.d===i?'hot':''}">${av(p,'',`data-a="avatar" data-i="${i}" aria-label="Changer le symbole du joueur ${q+1}"`)}<input type="text" id="n${i}" data-n="${i}" list="known" maxlength="18" autocomplete="off" aria-label="Nom du joueur ${q+1}" placeholder="${ph(s.k,q)}" value="${esc(p.n)}">${c.deal?`<button data-a="deal" data-i="${i}" class="dn" aria-pressed="${s.d===i}">Donne</button>`:''}<button data-a="up" data-i="${q}" class="up" ${q?'':'disabled'} aria-label="Monter"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></div>`};
 return head(c.n,'home',btn('regle','Règles','lk',`data-k="${s.k}"`),s.k)+(opts.length?seg('tab',[['p',c.camp?'Équipes':'Joueurs'],['o','Options']],s.tab,'Section'):'')+
 (s.tab==='p'?`${c.min<c.max?`<h3>${c.camp?'Nombre d’équipes':'Nombre de joueurs'}</h3><div class="chips" style="margin:0">${Array.from({length:c.max-c.min+1},(_,i)=>c.min+i).map(n=>btn('count',n,'',`data-v="${n}" aria-pressed="${n===s.p.length}"`)).join('')}</div>`:''}
 ${c.team?'':`<h3>${c.camp?'Équipes':'Joueurs'}</h3>`}<p class="sub" ${c.team?'style="margin-top:20px"':''}>${c.deal?`Touche « Donne » pour choisir le premier donneur.${c.team?' La donne passe ensuite d’une équipe à l’autre.':''}`:'Touche le symbole pour en changer.'}</p>
 <datalist id="known">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist>
 ${c.team?[0,1].map(t=>`<h3>Équipe ${t+1}</h3><div class="list">${pj(t)}${pj(t+2)}</div>`).join(''):`<div class="list">${s.p.map((_,i)=>pj(i)).join('')}</div>`}`
 :opts.map(o=>`<h3>${o[1]}</h3>${o[2]?`<p class="sub">${o[2]}</p>`:''}${seg('o.'+o[0],o[3],s.o[o[0]],o[1])}`).join(''))+
 `<div class="bar"><div>${btn('start','Commencer la partie','cta')}</div></div>`},

play(){
 const g=cur(),r=V.e??g.r.length,d=g.d,n=g.p.length,[dl,fi]=dealer(g,r),ed=V.e!=null;
 const c=G[g.k],e=c.e,tag=i=>!c.deal?'':i===dl?`<small class="hot">${c.entame?'Donne et entame':'Donne'}</small>`:i===fi&&!c.entame?'<small>Joue en premier</small>':'';
 const who=(i,right='')=>`<div class="row">${av(g.p[i])}<div class="g"><div class="nm">${esc(g.p[i].n)}</div>${tag(i)}</div>${right}</div>`;
 const pick=(p,val,extra=[])=>seg(p,[...g.p.map((q,i)=>[i,q.n]),...extra],val);
 const slide=(p,max,by,lab)=>`<div class="cnt"><button class="rd" data-a="inc" data-p="${p}" data-v="${-by}" aria-label="Moins" ${d.p<=0?'disabled':''}>−</button><div class="num ac"><span id="pts">${String(d.p).replace('.',',')}</span><small>${lab}</small></div><button class="rd" data-a="inc" data-p="${p}" data-v="${by}" aria-label="Plus" ${d.p>=max?'disabled':''}>+</button></div><input type="range" id="rng" aria-label="${lab}" min="0" max="${max}" step="${by}" value="${d.p}">`;
 let b='',next='Valider la manche',sub='';
 if(g.k==='skull'){
  const c=cards(g,r),av1=c-d.kr;next=['Valider les mises','Saisir les bonus','Valider la manche'][d.st];
  b=`<div class="steps">${['Mises','Plis','Bonus'].map((t,i)=>`<i class="${i<=(d.rc?0:d.st)?'on':''} ${i===(d.rc?0:d.st)?'now':''}">${t}</i>`).join('')}</div>`;
  if(d.st===0){sub=`${pl(sum(d.bid),'pli')} ${sum(d.bid)>1?'annoncés':'annoncé'} pour ${pl(c,'carte')}`;b+=g.p.map((_,i)=>`<div class="box ${i===dl?'hot':''}">${who(i)}${stp('bid.'+i,d.bid[i],0,c,'annonce')}</div>`).join('')}
  if(d.st===1&&d.rc){const t=sum(d.bid),e=t-c;next='Saisir les plis';sub=' ';
   b+=`<div class="recap"><div class="num">${t}<small> sur ${c}</small></div><p>${t>1?'plis annoncés':'pli annoncé'}<br><b class="${e?'hot':'vert'}">${e>0?pl(e,'pli')+' en trop':e<0?pl(-e,'pli')+(e<-1?' non réclamés':' non réclamé'):'Pile le compte'}</b></p></div><div class="list">${g.p.map((_,q)=>(dl+1+q)%n).map(i=>`<div class="rk">${av(g.p[i])}<div class="g"><div class="nm">${esc(g.p[i].n)}</div>${tag(i)}</div><b class="num mise">${d.bid[i]}</b></div>`).join('')}</div>`}
  if(d.st===1&&!d.rc){sub=`${sum(d.won)} sur ${pl(av1,'pli')}`;
   if(g.o.ext)b+=`<div class="box row"><span class="g"><b>Kraken joué</b><br><small>Un pli détruit, compté pour personne</small></span>${seg('kr',[[0,'Non'],[1,'Oui']],d.kr,'Kraken')}</div>`;
   b+=g.p.map((_,i)=>{const q=skullBid(d,i),w=d.won[i],tn=w===q?'vert':'rouge';return`<div class="box ${i===dl?'hot':''} ${tn}">${who(i,`<b class="${tn||'dim'}">mise ${q}${w===q?' ✓':''}</b>`)}${stp('won.'+i,d.won[i],0,Math.min(av1,d.won[i]+Math.max(0,av1-sum(d.won))),'plis gagnés')}</div>`}).join('')+
   `<div class="box"><b>Harry le Géant</b><br><small>Le joueur qui gagne un pli avec Harry peut changer sa mise de 1.</small><div style="margin-top:10px">${pick('hi',d.hi,[[-1,'Personne']])}</div>${d.hi>=0?`<div style="margin-top:8px">${seg('hv',[...(d.bid[d.hi]>0?[[-1,'Mise −1']]:[]),[0,'Inchangée'],[1,'Mise +1']],d.hv)}</div>`:''}</div>`}
  if(d.st===2)b+=g.p.map((_,i)=>{const p=skullOne(g,d,i,r),x=d.bo[i],w=d.won[i],q=skullBid(d,i),hit=q===w,op=V.op===i,tn=hit?'vert':'rouge',prise=w>0&&skullBon(g,d,i),ras=w>0&&(hit||g.o.mal==='tj');
   const ln=(k,l,v,mx,oui)=>`<div class="bn ${oui?'':'non'}"><span class="g"><b>${l}</b><br><small>+${v}</small></span><button class="rd s" data-a="inc" data-p="bo.${i}.${k}" data-v="-1" aria-label="Moins, ${l}" ${!oui||x[k]<=0?'disabled':''}>−</button><b class="nb">${oui?x[k]:0}</b><button class="rd s" data-a="inc" data-p="bo.${i}.${k}" data-v="1" aria-label="Plus, ${l}" ${!oui||mx<=0?'disabled':''}>+</button></div>`;
   const butin=g.o.ext&&hit,dit=!hit&&!prise?['Mise ratée',`${pl(w,'pli')} pour une mise de ${q}. Aucun bonus n’est possible${ras?', mais un pari de Rascal perdu compte':''}.`]:!w?['Aucun pli remporté',`Sans pli gagné, aucune carte n’est capturée.${butin?' Seul le butin reste possible.':''}`]:null;
   return`<div class="box ${tn}">${who(i,`<span class="num ${tn}" style="font-size:28px">${sg(p)}</span>`)}<button class="lk" data-a="bonus" data-i="${i}" aria-expanded="${op}" style="padding:0;margin-top:4px">${op?'Fermer les bonus':prise||butin?'Ajouter des bonus':'Voir les bonus'}</button>${op?`${dit?`<div class="dit"><b>${dit[0]}</b><br><small>${dit[1]}</small></div>`:''}${BON.map(b=>ln(b[0],b[1],b[2],b[3]-sum(d.bo.map(y=>y[b[0]])),prise)).join('')}${g.o.ext?ln('l','Butin',20,2-x.l,hit):''}<div class="bn ${ras?'':'non'}"><span class="g"><b>Pari de Rascal</b><br><small>${hit?'Gagné si la mise est réussie':g.o.mal==='tj'?'Perdu, la mise est ratée':'Perdu, sans pénalité'}</small></span></div>${ras?seg(`bo.${i}.r`,[[0,'0'],[10,hit?'+10':'−10'],[20,hit?'+20':'−20']],x.r):''}${g.o.bon==='tj'?'':'<p class="note" style="text-align:center">Les bonus ne comptent que si la mise est réussie.</p>'}`:''}</div>`}).join('');
 }
 if(E(g)==='belote'){
  const u=units(g),t=u.map((x,i)=>[i,x.n]),co=g.o.v==='c',nn=[[-1,'Aucune'],...t];
  b=`<h3>Qui prend ?</h3>${seg('tk',t,d.tk)}`+
  (co?`<h3>Contrat</h3>${seg('ct',[80,90,100,110,120,130,140,150,160].map(v=>[v,''+v]).concat([[250,'Capot']]),d.ct)}<div style="height:8px"></div>${seg('cx',[[1,'Normal'],[2,'Coinché ×2'],[4,'Surcoinché ×4']],d.cx)}`:'')+
  `<h3>Capot</h3>${seg('cap',nn,d.cap)}`+
  (d.cap<0?`<h3>Points du preneur</h3><div class="box">${slide('p',162,1,'dix de der compris')}<p style="text-align:center"><small>Défense : <b id="dfp">${162-d.p}</b></small></p></div>`:'')+
  `<h3>Belote-rebelote</h3>${seg('be',nn,d.be)}`+
  (!co&&g.o.an==='1'?`<h3>Annonces</h3>${u.map((x,i)=>`<div class="box"><div class="row"><span class="g nm">${esc(x.n)}</span><b class="ac">${d.an[i]}</b></div><div class="chips">${[20,50,100,150,200].map(v=>btn('inc','+'+v,'',`data-p="an.${i}" data-v="${v}"`)).join('')}${btn('set','Effacer','',`data-p="an.${i}" data-v="0"`)}</div></div>`).join('')}`:'');
 }
 if(g.k==='tarot'){
  const tri=[[0,'Aucune'],[20,'Simple'],[30,'Double'],[40,'Triple']],df=d.p-TH[d.b],at={3:'13, 15, 18',4:'10, 13, 15',5:'8, 10, 13'}[n];
  b=`<h3>Preneur</h3>${pick('tk',d.tk)}${n===5?`<h3>Joueur appelé</h3>${seg('pa',g.p.map((q,i)=>[i,i===d.tk?'Seul (roi en main)':q.n]),d.pa)}`:''}
  <h3>Contrat</h3>${seg('c',[[1,'Petite'],[2,'Garde'],[4,'Garde sans'],[6,'Garde contre']],d.c)}
  <h3>Bouts du preneur</h3>${seg('b',[[0,'0'],[1,'1'],[2,'2'],[3,'3']],d.b)}
  <h3>Points du preneur</h3><div class="box">${slide('p',91,n===4?1:.5,'points sur 91')}<p id="tdf" style="text-align:center" class="${df<0?'ko':'ok'}">${tarTxt(d)}</p></div>
  <h3>Petit au bout</h3>${seg('pb',[[0,'Non'],[1,'Attaque'],[-1,'Défense']],d.pb)}
  <h3>Poignée de l'attaque</h3><p class="sub">${at} atouts à ${n} joueurs</p>${seg('ga',tri,d.ga)}
  <h3>Poignée de la défense</h3>${seg('gd',tri,d.gd)}
  <h3>Chelem</h3>${seg('ch',[[0,'Non'],[200,'Réussi, non annoncé'],[400,'Annoncé, réussi'],[-200,'Annoncé, raté']],d.ch)}`;
 }
 const ht=typeof c.hint==='function'?c.hint(r,g):c.hint,hint=ht?`<p class="sub">${ht}</p>`:'',names=g.p.map((q,i)=>[i,q.n]);
 const cum=()=>{const x=score({...g,r:g.r.filter((_,q)=>q<r)}).tot;return x};
 const num=(i,p,v,neg=0,mx=9999)=>`<input type="number" inputmode="${neg?'text':'numeric'}" id="h${i}" data-h="${i}" data-min="${neg?-9999:0}" data-max="${mx}" aria-label="Points de ${esc(g.p[i].n)}" style="width:92px;flex:none" value="${v||''}" placeholder="0">`;
 const chips=(i,p,l,x='')=>`<div class="chips">${l.map(q=>{const[v,t,k='']=Array.isArray(q)?q:[q,sg(q)];return btn('inc',t,k,`data-p="${p}.${i}" data-v="${v}" ${c.neg?'data-neg="1"':''} ${c.top?`data-max="${c.top}"`:''}`)}).join('')}${c.neg?btn('flipsign','+ / −','',`data-p="${p}.${i}"`):''}${x}${btn('set',c.zero||'Effacer','',`data-p="${p}.${i}" data-v="0"${c.zero?` aria-pressed="${!d[p][i]}"`:''}`)}</div>`;
 const star=c.inst?`<h3>${c.inst}</h3><p class="sub">Victoire immédiate</p>${seg('v',[[-1,'Non'],...names],d.v)}`:'';
 if(e==='hand')b=`<h3>Qui a posé toutes ses cartes ?</h3>${pick('w',d.w)}<h3>Cartes restées en main</h3>${hint}`+
  g.p.map((_,i)=>i===d.w?'':`<div class="box">${who(i,num(i,'p',d.p[i]))}${chips(i,'p',c.chips,(c.fixed||[]).map(v=>btn('set',v,'',`data-p="p.${i}" data-v="${v}"`)).join(''))}</div>`).join('');
 if(e==='pts'){
  b=(c.close?`<h3 style="margin-top:0">${c.close}</h3>${seg('c',[...names,...(c.none?[[-2,'Personne']]:[])],d.c)}<h3>Points de la manche</h3>`:'')+hint+
  g.p.map((_,i)=>`<div class="box">${who(i,num(i,'p',d.p[i],c.neg,c.top))}${chips(i,'p',typeof c.chips==='function'?c.chips(r,g):c.chips||[1,5,10,20,50])}</div>`).join('')+
  (c.rule==='cabo'?`<h3>Kamikaze</h3><p class="sub">Deux 12 et deux 13 : ce joueur marque 0, les autres 50.</p>${seg('kz',[[-1,'Non'],...names],d.kz)}`:'')+star;
 }
 // Cartes à toucher : une carte prise par un joueur n'est plus proposée aux autres
 if(c.cartes){const m=c.total-sum(d.p);b=hint+g.p.map((_,i)=>{const op=(V.op??0)===i,pris=d.k.flatMap((x,q)=>q===i?[]:x);
  return`<div class="box ${op?'hot':''}"><div role="button" tabindex="0" data-a="bonus" data-i="${i}" aria-expanded="${op}" style="cursor:pointer">${who(i,`<span class="num" style="font-size:28px">${d.p[i]}</span>`)}</div>
  ${op?`<div class="chips">${c.cartes.filter(q=>!pris.includes(q[0])).map(([v,t,k=''])=>btn('carte',t,k,`data-i="${i}" data-v="${v}" aria-pressed="${d.k[i].includes(v)}"`)).join('')}</div><div class="chips" style="align-items:center">${m>0?btn('reste',`Tout le reste, ${m}`,'',`data-i="${i}"`):''}${btn('vide','Effacer','',`data-i="${i}"`)}<label style="display:flex;align-items:center;gap:8px;margin-left:auto"><small>ou le total</small>${num(i,'p',d.p[i],0,c.total)}</label></div>`:''}</div>`}).join('')}
 if(e==='dart'){const left=cum();b=g.p.map((_,q)=>{const i=(g.dl+q)%n;return`<div class="box">${who(i,num(i,'p',d.p[i],0,180))}<small>Reste ${left[i]}</small>${chips(i,'p',c.chips)}</div>`}).join('')}
 if(e==='phase')b=hint+g.p.map((_,i)=>{const f=1+sum(g.r.filter((_,q)=>q<r).map(x=>x.f[i]));return`<div class="box">${who(i,num(i,'p',d.p[i]))}<div style="margin-top:12px">${seg('f.'+i,[[0,`Phase ${f} pas encore`],[1,`Phase ${f} réussie`]],d.f[i])}</div>${chips(i,'p',c.chips)}</div>`}).join('');
 if(e==='win'){const t=cum(),v0=c.vals;b=(v0?`<h3 style="margin-top:0">${c.q}</h3>${seg('v',v0,d.v)}`:'')+`<h3 ${v0?'':'style="margin-top:0"'}>${c.camp?'Touche l’équipe qui marque':'Touche le joueur qui marque'}</h3>${hint}<div class="taps">${g.p.map((q,i)=>`<button class="tap" data-a="tap" data-i="${i}">${av(q)}<span class="nm">${esc(q.n)}</span><span class="num">${nb(t[i])}</span></button>`).join('')}</div>`}
 if(e==='coop')b=(c.only?'':`<h3 style="margin-top:0">Résultat</h3>${seg('ok',[[1,'Gagné'],[0,'Perdu']],d.ok)}`)+`<h3>${c.q}</h3><div class="box"><div class="cnt"><button class="rd" data-a="inc" data-p="n" data-v="-1" aria-label="Moins" ${d.n<=0?'disabled':''}>−</button><div class="num">${d.n}${c.only?`<small>${c.say(d.n)}</small>`:''}</div><button class="rd" data-a="inc" data-p="n" data-v="1" data-max="${c.top}" aria-label="Plus" ${d.n>=c.top?'disabled':''}>+</button></div><input type="range" id="rgn" aria-label="${c.q}" min="0" max="${c.top}" value="${d.n}"></div>`;
 if(e==='rang')b=hint+`<div class="list">${[...d.o,...g.p.map((_,i)=>i).filter(i=>!d.o.includes(i))].map(i=>{const q=d.o.indexOf(i);return`<div class="li"><button class="lig" data-a="place" data-i="${i}">${av(g.p[i])}<span><b>${esc(g.p[i].n)}</b></span><em class="${q>=0?'ac':''}">${q<0?'':q===0?'Président':q===n-1?'Trou':n>3&&q===1?'Vice-président':n>3&&q===n-2?'Vice-trou':'Neutre'}</em></button></div>`}).join('')}</div>${d.o.length?btn('set','Recommencer l’ordre','lk','data-p="o" data-v="[]"'):''}`;
 if(e==='bowl'){const first=d.b.findIndex(x=>x.length<need(x,r)),mark=x=>x.map((v,q)=>v===10&&(q===0||r===9)?'X':q===1&&x[0]!==10&&x[0]+v===10?'/':v||'–').join(' ');b=g.p.map((_,i)=>{const x=d.b[i],full=x.length>=need(x,r),op=i===first;return`<div class="box ${op?'hot':''}">${who(i,`<span class="num" style="font-size:26px">${mark(x)}</span>`)}${op?`<p class="note">Lancer ${x.length+1} : quilles tombées</p><div class="chips" style="margin-top:8px">${Array.from({length:pins(x,r)+1},(_,v)=>btn('ball',v,'',`data-i="${i}" data-v="${v}"`)).join('')}</div>`:''}${x.length?btn('set','Refaire ce jeu','lk',`data-p="b.${i}" data-v="[]"`):''}</div>`}).join('')}
 if(e==='fiche'){next='Voir le résultat';const s=sheet(c,d.f);b=hint+g.p.map((_,i)=>{const op=(V.op??0)===i;return`<div class="box"><div role="button" tabindex="0" data-a="bonus" data-i="${i}" aria-expanded="${op}" style="cursor:pointer">${who(i,`<span class="num ac" id="s${i}" style="font-size:28px">${nb(s[i])}</span>`)}</div>${op?`<div style="margin-top:12px">${c.c.map(([l,x={}],j)=>{const v=d.f[i][j],mx=x.max??999;return`<div class="fr"><span><b>${l}</b>${x.h||x.m&&x.max!==1?`<br><small>${x.h||(x.m<0?`${nb(x.m)} points chacun`:`${x.m} points chacun`)}</small>`:x.max===1?`<br><small>+${x.m} points</small>`:''}</span><button class="rd" data-a="inc" data-p="f.${i}.${j}" data-v="-1" ${x.neg?'data-neg="1"':''} aria-label="Moins, ${l}" ${v<=0&&!x.neg?'disabled':''}>−</button><input type="number" inputmode="${x.neg?'text':'numeric'}" id="f${i}_${j}" data-f="${i}.${j}" data-min="${x.neg?-999:0}" data-max="${mx}" aria-label="${l}" value="${v||''}" placeholder="0"><button class="rd" data-a="inc" data-p="f.${i}.${j}" data-v="1" data-max="${mx}" aria-label="Plus, ${l}" ${v>=mx?'disabled':''}>+</button></div>`}).join('')}</div>`:''}</div>`}).join('')+star}
 if(g.k==='flip')b=g.p.map((_,i)=>{const h=d.h[i],op=(V.op??0)===i,s=flipPts(h);
  return`<div class="box ${op?'hot':''}"><div role="button" tabindex="0" data-a="bonus" data-i="${i}" aria-expanded="${op}" style="cursor:pointer">${who(i,`<span style="text-align:right"><span class="num ${h.x?'ko':'ac'}" style="font-size:28px">${s}</span>${h.x?'<br><small class="ko">Éliminé</small>':h.n.length===7?'<br><small class="ok">Flip 7, +15</small>':''}</span>`)}</div>
  ${op?`<div class="chips">${Array.from({length:13},(_,v)=>btn('tog',v,'',`data-p="h.${i}.n" data-v="${v}" aria-pressed="${h.n.includes(v)}" ${h.x||!h.n.includes(v)&&h.n.length>6?'disabled':''}`)).join('')}</div><div class="chips">${btn('set','×2','',`data-p="h.${i}.d" data-v="${h.d?0:1}" aria-pressed="${!!h.d}" ${h.x?'disabled':''}`)}${[2,4,6,8,10].map(v=>btn('tog','+'+v,'',`data-p="h.${i}.m" data-v="${v}" aria-pressed="${h.m.includes(v)}" ${h.x?'disabled':''}`)).join('')}${btn('set','Éliminé','',`data-p="h.${i}.x" data-v="${h.x?0:1}" aria-pressed="${!!h.x}"`)}</div>`:''}</div>`}).join('');
 if(g.k==='lobo'){
  const av0=before(g,r),now=during(g,d,r),alive=now.filter(v=>v>=0).length;
  b=(alive>1?`<h3 style="margin-top:0">Qui a atteint 77 ?</h3>${seg('k',g.p.map((q,i)=>[i,q.n]).filter(q=>now[q[0]]>=0),d.k)}`:'')+
  `<h3>Doublets</h3><p class="sub">Un jeton perdu à chaque total de 11, 22, 33, 44, 55 ou 66.</p>`+
  g.p.map((_,i)=>{if(av0[i]<0)return'';const v=now[i]-(d.k===i?1:0);return`<div class="box">${who(i,`<b class="${v<0?'ko':v?'ac':'hot'}">${shown(g,v)}</b>`)}<div class="cnt"><button class="rd" data-a="inc" data-p="l.${i}" data-v="-1" aria-label="Moins" ${d.l[i]<=0?'disabled':''}>−</button><div class="num">${d.l[i]}<small>${d.l[i]>1?'doublets':'doublet'}</small></div><button class="rd" data-a="inc" data-p="l.${i}" data-v="1" aria-label="Plus" ${now[i]<0||alive<2?'disabled':''}>+</button></div></div>`}).join('');
 }
 const pr=problem(g,d,r);
 const ttl=e==='fiche'||e==='coop'?c.n:`${c.r} ${r+1}${e==='skull'||e==='bowl'||c.ro&&goal(g)?' sur '+(e==='bowl'?10:goal(g)):''}`;
 return head(ttl,'back',`<span class="dim">${ed?'Correction':ttl===c.n?'':c.n}</span>${btn('regle','Règles','lk',`data-k="${g.k}"`)}`)+b+(ed&&(e!=='skull'&&e!=='bowl'||r===g.r.length-1)?`<div style="text-align:center;margin-top:20px">${btn('delround','Supprimer cette '+(e==='fiche'||e==='coop'?'feuille':'saisie'),'ko')}</div>`:'')+(ed?'':`<div style="text-align:center;margin-top:20px">${btn('delgame','Annuler la partie','ko')}</div>`)+
 `<div class="bar"><div>${e==='win'?(ed||!g.r.length?'':btn('pop','Annuler le dernier point','alt')):`<div class="pv" id="pv">${sub?`<span class="dim">${sub}</span>`:preview(g,d,r)}</div>${btn('next',next,'cta',pr?'disabled':'')}`}${btn('table','Voir le tableau','lk')}</div></div>`},

table(){
 const g=cur(),c=G[g.k],e=c.e,{by,tot}=score(g),u=units(g),r=rank(g,tot),n=g.r.length,ix=u.map((_,i)=>i).sort((a,b)=>r[a]-r[b]),win=ix.filter(i=>r[i]===1);
 return head(G[g.k].n,'home',`<span class="dim">${e==='fiche'||e==='coop'?date(g.c):rn(g,n)}</span>`)+
 (g.done?`<div class="win cadran"><svg viewBox="0 0 400 400" aria-hidden="true">${ring(180,'#2b3a45',1)}${ticks(60,170,180)}<g class="tourne">${ring(152,'#fdb94f',4,'stroke-dasharray="190 68 29 31" stroke-opacity=".7"')}</g><g class="tourne inv">${ring(136,'#4d7f9e',6,'stroke-dasharray="2 9"')}</g></svg><div class="coeur">${e==='coop'?`<strong>${esc(state(g).lead)}</strong><b>${tot[0]}</b><span>${c.lab}</span>`:`<span>${win.length>1||c.team||c.camp?'Gagnants':'Gagnant'}</span><strong>${esc(win.map(i=>u[i].n).join(' et '))}</strong>${e==='dart'||c.inst&&g.r.at(-1)?.v>=0?'<span>Victoire</span>':`<b>${nb(tot[win[0]])}</b><span>${c.u}${Math.abs(tot[win[0]])>1&&!/s$/.test(c.u)?'s':''}</span>`}`}</div></div>`:'')+
 (e==='coop'?`<div class="list">${g.p.map(p=>`<div class="rk">${av(p)}<span class="nm">${esc(p.n)}</span></div>`).join('')}</div>`:'<div class="list">'+ix.map(i=>`<div class="rk ${n&&r[i]===1?'un':''}"><b class="dim">${r[i]}</b>${av(u[i])}<span class="g nm" style="flex:1">${esc(u[i].n)}</span>${n&&e!=='fiche'?`<small class="${teint(g,n-1,i,by[n-1][i])}">${sg(by[n-1][i])}</small>`:''}<span class="num" ${g.k==='lobo'||e==='phase'?'style="font-size:18px"':''}>${shown(g,tot[i],i)}</span></div>`).join('')+'</div>')+
 (e==='coop'?(n?btn('edit','Corriger le résultat','','data-i="0"'):''):e==='fiche'?(n?fiche(g,u)+`<div style="margin-top:12px">${btn('edit','Corriger la feuille','','data-i="0"')}</div>`:''):`<h3>Détail par ${c.r.toLowerCase()}</h3>`+(n?`<div class="scroll"><table><thead><tr><th></th>${u.map(x=>`<th title="${esc(x.n)}">${av(x,'s')}</th>`).join('')}</tr></thead><tbody>${by.map((x,i)=>`<tr><td>${btn('edit',i+1,'lk',`data-i="${i}" aria-label="Corriger la ligne ${i+1}"`)}</td>${x.map((v,j)=>`<td class="${teint(g,i,j,v)}">${sg(v)}</td>`).join('')}</tr>`).join('')}<tr><td class="ac"><b>${g.k==='lobo'?'Reste':'Total'}</b></td>${tot.map(v=>`<td><b>${g.k==='lobo'&&v<0?'×':nb(v)}</b></td>`).join('')}</tr></tbody></table></div><p class="note">Touche un numéro de ligne pour le corriger.</p>`:'<p class="empty">Rien de joué pour l’instant.</p>'))+
 `<div style="margin-top:16px">${btn('delgame',g.done?'Supprimer la partie':'Annuler la partie','ko')}</div>
 <div class="bar"><div>${g.done?btn('again','Rejouer avec les mêmes','cta'):btn('resume',n&&!['fiche','coop','bowl'].includes(e)?'Tour suivant ›':'Reprendre','cta')}<div class="row">${btn('share',V.cp||'Copier le résultat','alt')}${g.done?(g.man?btn('unend','Continuer','alt'):''):n&&e!=='bowl'?btn('end','Terminer','alt'):''}</div></div></div>`},

regles(){
 return head('Règles des jeux')+finder()+`<div id="hs" ${V.q?'hidden':''}><div id="cote"><section>${seg('cat',CATS,V.cat||'c','Catégorie')}<div class="list">${ORDER.filter(k=>G[k].cat===(V.cat||'c')).map(jrow).join('')}</div></section></div></div>`},

regle(){
 const c=G[V.k],f=V.from?.v,play=f==='play'||f==='table';
 return head(c.n,'unregle','',V.k)+`<p class="sub">${c.s}</p><article class="box regle">${paper(RULES[V.k])}</article><p class="note">Règles résumées pour l’appli. En cas de doute, la notice de ta boîte fait foi.${SOURCES[V.k]?` <a href="${SOURCES[V.k]}">Voir la page consultée</a>`:''}</p>
 <div class="bar"><div>${play||f==='setup'?btn('unregle',play?'Revenir à la partie':'Revenir à la préparation','cta'):btn('new','Commencer une partie','cta',`data-k="${V.k}"`)}</div></div>`},

hist(){
 const a=games();
 return head('Historique')+(a.length?`<div class="list">${a.map(g=>lig(g,'see')).join('')}</div>`:'<p class="empty">Tes parties apparaîtront ici dès la première manche.</p>')},

stats(){
 const have=ORDER.filter(k=>games().some(g=>g.k===k&&g.done)),k=have.includes(V.k)?V.k:have[0],P={};
 for(const g of games().filter(g=>g.k===k&&g.done).reverse()){
  const{by,tot}=score(g),r=rank(g,tot);
  units(g).forEach((u,i)=>u.m.forEach(m=>{if(G[k].only)r[0]=won(g)?1:2;const p=g.p[m],q=P[p.n.toLowerCase()]??={n:p.n,s:[],w:0,b:-1e9,h:0,t:0};
   q.a=p.a;q.s.push(k==='lobo'?Math.max(0,tot[i]):tot[i]);q.w+=r[i]===1;q.b=Math.max(q.b,...by.map(x=>x[i]));
   if(k==='skull')g.r.forEach(d=>{q.t++;q.h+=skullBid(d,m)===d.won[m]});
   if(k==='tarot')g.r.forEach(d=>{if(d.tk===m){q.t++;q.h+=d.p>=TH[d.b]}})}));
 }
 const c=k&&G[k],low=c&&(c.low||c.e==='hand'),flat=c&&['fiche','coop'].includes(c.e);
 return head('Statistiques')+(have.length?seg('k',have.map(x=>[x,G[x].n]),k,'Jeu')+'<div style="height:14px"></div>'+Object.values(P).sort((a,b)=>b.w/b.s.length-a.w/a.s.length||b.w-a.w).map(q=>{
  const a=q.s,mn=Math.min(...a),mx=Math.max(...a),pt=a.map((v,i)=>`${4+i*92/Math.max(1,a.length-1)},${30-24*(v-mn)/((mx-mn)||1)}`).join(' ');
  return`<div class="box"><div class="row">${av(q)}<div class="g"><div class="nm">${esc(q.n)}</div><small>${pl(q.w,'victoire')}</small></div>${a.length>1?`<svg width="100" height="36" role="img" aria-label="Évolution des scores"><polyline points="${pt}" fill="none" stroke="var(--acc)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`:''}</div>
  <div class="k3"><div><div class="num">${a.length}</div><small>${a.length>1?'Parties':'Partie'}</small></div><div><div class="num ac">${Math.round(100*q.w/a.length)} %</div><small>Victoires</small></div><div><div class="num">${nb(Math.round(sum(a)/a.length))}</div><small>${k==='lobo'?'Jetons restants':'Score moyen'}</small></div></div>
  ${q.t?`<div class="row"><small class="g">${k==='skull'?'Mises réussies':'Prises réussies'}</small><b class="ac">${Math.round(100*q.h/q.t)} %</b></div><div class="pb"><i style="width:${100*q.h/q.t}%"></i></div>`:''}
  ${k==='lobo'?'':`<p class="note">${low?`Total le plus bas ${nb(mn)}, le plus haut ${nb(mx)}`:flat?`${c.best==='low'?'Record '+nb(mn):'Record '+nb(mx)}`:`Meilleure ligne ${sg(q.b)}, meilleur total ${nb(mx)}`}</p>`}</div>`}).join(''):'<p class="empty">Termine une première partie pour voir les statistiques de chacun.</p>')}
};
const fiche=(g,u)=>{const c=G[g.k],f=g.r[0].f,t=c.table?.[1](f),row=(l,v)=>`<tr><td style="text-align:left;white-space:normal;width:auto">${l}</td>${v.map(x=>`<td class="${x<0?'ko':x?'':'dim'}">${nb(x)}</td>`).join('')}</tr>`;
 return`<h3>Détail des points</h3><div class="scroll"><table><thead><tr><th></th>${u.map(x=>`<th title="${esc(x.n)}">${av(x,'s')}</th>`).join('')}</tr></thead><tbody>${c.c.map(([l,x={}],j)=>x.raw?'':row(l,f.map(v=>cell(c,j,v[j])+0))).join('')}${c.plus?row(c.plus[0],f.map(c.plus[1])):''}${t?row(c.table[0],t):''}<tr><td class="ac" style="text-align:left"><b>Total</b></td>${sheet(c,f).map(v=>`<td><b>${nb(v)}</b></td>`).join('')}</tr></tbody></table></div>`};
const tarTxt=d=>{const f=d.p-TH[d.b],a=String(Math.abs(f)).replace('.',',');return`${TH[d.b]} à faire : ${f<0?'chute de '+a:f?'réussi de '+a:'réussi juste'}`};
function preview(g,d,r){
 if(problem(g,d,r))return`<span class="dim">${problem(g,d,r)}</span>`;
 const t={...g,r:g.r.slice()};t.r[r]=d;const x=G[g.k].sc(t)[r];
 if(E(g)==='coop')return'<span class="dim">Prêt à enregistrer</span>';
 return units(g).map((u,i)=>`<span>${esc(u.n)} <b class="${teint(t,r,i,x[i])}">${sg(x[i])}</b></span>`).join('');
}
function draw(){
 if(!VIEW[V.v]||(V.v==='play'||V.v==='table')&&(!cur()||cur().del))V={v:'home'};
 const f=R.activeElement?.id,g=V.v==='setup'?V.s.k:V.v==='regle'?V.k:V.v==='play'||V.v==='table'?cur().k:'';
 if((V.v==='play'||V.v==='table')&&V.e==null&&cur().kp){cur().d=cur().kp.x;delete cur().kp;local()}
 if(V.v==='play'&&!cur().d)cur().d=blank(cur());
 $('#nav').hidden=!!g||direct;$('#toast').className=g?'haut':'';$('#nav').querySelectorAll('button').forEach(b=>b.toggleAttribute('aria-current',b.dataset.v===V.v));
 const a=$('#app');a.className=V.v==='home'?'home':g?'foot':'';a.innerHTML=VIEW[V.v]();
 if(f&&f!=='app')R.getElementById(f)?.focus();
}

/* ---------- actions ---------- */
const ref=(o,p)=>{const k=p.split('.'),l=k.pop();return[k.reduce((x,y)=>x[y],o),l]};
const root=()=>V.v==='setup'?V.s:['stats','home','regles'].includes(V.v)?V:cur().d;
const newSetup=(k,p,d,o)=>({v:'setup',s:{k,tab:'p',d:d||0,p:p||Array.from({length:G[k].def},(_,i)=>({n:'',a:i})),o:clean(k,o)}});
/* règles enregistrées : on garde celles qui existent encore */
const clean=(k,o)=>({...Object.fromEntries(G[k].o.map(x=>[x[0],o&&x[3].some(v=>v[0]===o[x[0]])?o[x[0]]:x[4]])),...G[k].fix});
const leave=()=>{const g=cur();if(V.e!=null){g.d=V.keep;local()}};
/* suppression : rien à confirmer, mais on peut rétablir pendant quelques secondes */
let gone=null,clock=0;
const drop=id=>{const g=DB[id];if(g.kp&&V.e==null){g.d=g.kp.x;delete g.kp}gone=g;save({id,del:1})};
function toast(){
 const t=$('#toast');clearTimeout(clock);t.hidden=!gone;if(!gone)return;
 if(hote.hidden){const g=gone;gone=null;t.hidden=true;return QG.cadeaux.dit(g.done?'Partie supprimée.':'Partie annulée.',()=>save(g))}
 t.firstElementChild.textContent=gone.done?'Partie supprimée':'Partie annulée';
 clock=setTimeout(()=>{gone=null;t.hidden=true},8000);
}
const A={
 quitter:ferme,home(){go({v:'home',cat:V.cat})},hist(){go({v:'hist'})},stats(){go({v:'stats'})},regles(){go({v:'regles',cat:V.cat})},
 regle(b){go({v:'regle',k:b.dataset.k,from:V})},unregle(){if(direct&&!V.from)return ferme();go(V.from||{v:'regles'})},
 new(b){const k=b.dataset.k,last=games().find(g=>g.k===k);go(newSetup(k,last&&copy(last.p).map(p=>({...p,n:GEN.test(p.n)?'':p.n})),0,last&&{...last.o}))},
 open(b){go({v:'play',id:b.dataset.id})},see(b){go({v:'table',id:b.dataset.id})},
 count(b){const s=V.s,n=+b.dataset.v;while(s.p.length<n){let a=0;while(s.p.some(p=>p.a===a))a++;s.p.push({n:'',a})}s.p.length=n;s.d=Math.min(s.d,n-1);draw()},
 avatar(b){const p=V.s.p[b.dataset.i];do p.a=(p.a+1)%GK.length;while(V.s.p.length<GK.length&&V.s.p.some(q=>q!==p&&q.a===p.a));draw()},
 deal(b){V.s.d=+b.dataset.i;draw()},
 up(b){const o=seats(V.s),i=o[b.dataset.i],j=o[b.dataset.i-1],p=V.s.p;[p[j],p[i]]=[p[i],p[j]];draw()},
 start(){const s=V.s,g={id:'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),k:s.k,o:s.o,dl:s.d,c:Date.now(),r:[],p:s.p.map((p,i)=>({n:p.n.trim()||ph(s.k,seats(s).indexOf(i)),a:p.a}))};g.d=blank(g);save(g);go({v:'play',id:g.id})},
 set(b){const[o,l]=ref(root(),b.dataset.p);o[l]=JSON.parse(b.dataset.v);
  const g=cur(),d=g?.d;if(V.v==='play'){if(b.dataset.p==='hi')d.hv=0;if(b.dataset.p==='kr'&&sum(d.won)>cards(g,V.e??g.r.length)-d.kr)d.won.fill(0);if(b.dataset.p==='w'&&E(g)==='hand')d.p[d.w]=0;if(g.k==='flip'&&V.op==null)V.op=0;local()}draw()},
 inc(b){const[o,l]=ref(root(),b.dataset.p);o[l]=Math.min(+(b.dataset.max??1e6),Math.max(b.dataset.neg?-1e6:0,o[l]+ +b.dataset.v));{const g=cur(),d=g?.d;if(V.v==='play'&&g.k==='lobo'){const w=during(g,d,V.e??g.r.length);if(d.k>=0&&(w[d.k]<0||w.filter(v=>v>=0).length<2))d.k=-1}}if(b.dataset.p==='p')o[l]=Math.min(cur().k==='tarot'?91:162,o[l]);local();draw()},
 tog(b){const[o,l]=ref(root(),b.dataset.p),v=+b.dataset.v,a=o[l];o[l]=a.includes(v)?a.filter(x=>x!==v):[...a,v];local();draw()},
 carte(b){const d=root(),i=+b.dataset.i,v=+b.dataset.v;d.k[i]=d.k[i].includes(v)?d.k[i].filter(x=>x!==v):[...d.k[i],v];d.p[i]=sum(d.k[i]);local();draw()},
 vide(b){const d=root(),i=+b.dataset.i;d.k[i]=[];d.p[i]=0;local();draw()},
 reste(b){const d=root(),i=+b.dataset.i,c=G[cur().k],pris=d.k.flat(),t=c.cartes.map(q=>q[0]).filter(v=>!pris.includes(v)),m=c.total-sum(d.p);if(sum(t)===m&&sum(d.k[i])===d.p[i])d.k[i]=[...d.k[i],...t];else d.k[i]=[];d.p[i]+=m;local();draw()},
 flipsign(b){const[o,l]=ref(root(),b.dataset.p);o[l]=-o[l]||0;local();draw()},
 ball(b){const d=cur().d;d.b[b.dataset.i].push(+b.dataset.v);local();draw()},
 place(b){const g=cur(),o=g.d.o,i=+b.dataset.i;if(o.includes(i))o.splice(o.indexOf(i),1);else o.push(i);if(o.length===g.p.length-1)o.push(g.p.findIndex((_,q)=>!o.includes(q)));local();draw()},
 tap(b){const g=cur();g.d.w=+b.dataset.i;if(V.e!=null)return A.next();g.r.push({w:g.d.w,v:g.d.v});g.d=blank(g);g.done=over(g);if(g.done){g.d=null;save(g);return go({v:'table',id:g.id})}save(g);draw()},
 pop(){const g=cur();g.r.pop();save(g);draw()},
 clear(){V.q='';draw();$('#q').focus()},
 bonus(b){const i=+b.dataset.i;V.op=V.op===i?-1:i;draw()},
 back(){const g=cur();if(g.k==='skull'&&g.d.st>0){if(g.d.st===1&&!g.d.rc&&V.e==null)g.d.rc=1;else{g.d.st--;g.d.rc=0}local();draw();($('#app').scrollTop=0);return}if(V.e!=null){leave();go({v:'table',id:g.id})}else go({v:'home'})},
 next(){const g=cur(),d=g.d;if(g.k==='skull'&&d.st===1&&d.rc){d.rc=0;local();draw();($('#app').scrollTop=0);return}
  if(g.k==='skull'&&d.st<2){d.st++;d.rc=d.st===1&&V.e==null?1:0;if(d.st===2)netB(g,d);V.op=-1;local();draw();($('#app').scrollTop=0);return}
  const ed=V.e!=null;if(g.k==='skull'){d.st=0;netB(g,d)}
  if(ed){g.r[V.e]=d;g.d=V.keep}else{g.r.push(d);g.d=null}
  g.done=over(g);if(!g.done&&!g.d)g.d=blank(g);save(g);
  go({v:'table',id:g.id})},
 table(){const id=V.id;leave();go({v:'table',id})},
 resume(){go({v:'play',id:V.id})},
 edit(b){const g=cur(),i=+b.dataset.i,keep=g.d;g.kp={x:keep};g.d=copy(g.r[i]);go({v:'play',id:g.id,e:i,keep})},
 delround(){const g=cur();g.r.splice(V.e,1);g.d=V.keep;g.done=over(g);if(!g.done)g.d=blank(g);save(g);go({v:'table',id:g.id})},
 end(){const g=cur();g.man=true;g.done=over(g);save(g);draw();($('#app').scrollTop=0)},
 unend(){const g=cur();g.man=false;g.done=over(g);save(g);draw()},
 again(){const g=cur();go(newSetup(g.k,copy(g.p),(g.dl+g.r.length)%g.p.length,{...g.o}))},
 del(b){drop(b.dataset.id);draw();toast()},
 delgame(){drop(V.id);go({v:'home'});toast()},
 undo(){if(gone){const g=gone;gone=null;save(g)}toast();if(V.v!=='setup'&&V.v!=='play')draw()},
 async share(){const g=cur(),s=state(g),t=G[g.k].n+', '+date(g.c)+'\n'+(E(g)==='coop'?s.lead+' : '+s.tot[0]+' '+G[g.k].lab:s.u.map((x,i)=>[s.r[i],x.n,shown(g,s.tot[i],i)]).sort((a,b)=>a[0]-b[0]).map(x=>`${x[0]}. ${x[1]} : ${x[2]}`).join('\n'));
  try{await navigator.clipboard.writeText(t);V.cp='Copié'}catch{V.cp='Copie impossible'}draw();setTimeout(()=>{if(V.cp){V.cp='';if(V.v==='table')draw()}},1800)}
};
const app=$('#app');
R.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b)});
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[role=button]'))e.target.click();if(e.key==='Enter'&&e.target.id==='q'&&V.q){const k=search(V.q)[0];if(k)$(`#res [data-k=${k}]`).click()}});
app.addEventListener('input',e=>{
 if(V.v==='setup'&&e.target.dataset.n)setTimeout(()=>app.querySelectorAll('[data-a=avatar]').forEach(b=>{const p=V.s?.p[b.dataset.i];if(p){b.innerHTML=avi(p);b.classList.toggle('li',!!ini(p))}}));
 const t=e.target;
 if(t.id==='q'){V.q=t.value;const on=!!V.q.trim();$('#res').hidden=!on;$('#hs').hidden=on;$('.find button').hidden=!V.q;if(on)$('#res').innerHTML=found(V.q);return}
 if(t.dataset.n){V.s.p[t.dataset.n].n=t.value;return}
 const g=cur(),d=g?.d;if(!d)return;
 if(t.id==='rng'){d.p=+t.value;$('#pts').textContent=String(d.p).replace('.',',');if($('#dfp'))$('#dfp').textContent=162-d.p;const x=$('#tdf');if(x){x.textContent=tarTxt(d);x.className=d.p<TH[d.b]?'ko':'ok'}}
 const val=()=>Math.min(+t.dataset.max,Math.max(+t.dataset.min,Math.round(+t.value)||0));
 if(t.dataset.h)d.p[t.dataset.h]=val();
 if(t.dataset.h&&G[g.k].cartes){d.k[t.dataset.h]=[];const x=t.closest('.box');x.querySelector('.num').textContent=d.p[t.dataset.h];x.querySelectorAll('[data-a=carte]').forEach(q=>q.setAttribute('aria-pressed','false'));const n=app.querySelector('[data-a=next]');if(n)n.disabled=!!problem(g,d,V.e??g.r.length)}
 if(t.dataset.f){const[i,j]=t.dataset.f.split('.');d.f[i][j]=val();sheet(G[g.k],d.f).forEach((v,q)=>$('#s'+q).textContent=nb(v))}
 if(t.id==='rgn'){d.n=+t.value;t.previousElementSibling.querySelector('.num').firstChild.textContent=d.n;const m=t.previousElementSibling.querySelector('small');if(m)m.textContent=G[g.k].say(d.n)}
 local();if($('#pv'))$('#pv').innerHTML=preview(g,d,V.e??g.r.length);
});

// La fiche ou la feuille ouverte se ferme : sinon la partie se lancerait derrière
const devant=()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();hote.hidden=false};
const montre=v=>{devant();V=v;draw();$('#app').scrollTop=0},prets=()=>games(),resume=g=>{const x=state(g);return{id:g.id,k:g.k,nom:G[g.k].n,fini:!!g.done,gagne:E(g)==='coop'?x.lead:x.lead+(x.r.filter(r=>r===1).length>1?' gagnent':G[g.k].team?' gagnent':' gagne'),score:g.done?nb(x.tot[Math.max(0,x.r.indexOf(1))]):'Reprendre',info:g.done?date(g.c)+', '+g.p.length+' joueurs':(E(g)==='fiche'||E(g)==='coop'?'En cours':G[g.k].r+' '+(g.r.length+1))+', '+g.p.map(p=>p.n).join(', ')}};
QG.scores={CATALOG,vignette,cherche:search,teinte:k=>VIG[k]?.[0]&&(VIG[k][0].length<5?VIG[k][0].replace(/#(.)(.)(.)/,'#$1$1$2$2$3$3'):VIG[k][0]),dessin:k=>VIG[k]?'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 48 48">'+VIG[k][1]+'</svg>'):null,
 enCours:()=>prets().filter(g=>!g.done).map(resume),dernieres:k=>prets().filter(g=>g.k===k).map(resume),ouvre:()=>{direct=false;montre({v:'home',cat:V.cat})},joue:k=>{direct=true;devant();A.new({dataset:{k}})},regle:k=>{direct=true;montre({v:'regle',k})},partie:id=>{const g=DB[id];if(!g)return;direct=true;montre({v:g.done?'table':'play',id})}};
if(window.claude?.use)connect();
}
