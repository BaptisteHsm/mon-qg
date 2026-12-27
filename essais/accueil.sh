#!/bin/bash
# Pose deux icônes sur l'écran d'accueil du simulateur (version publiée et version à l'essai), les ouvre et relève les hauteurs
set -x
D=~/Library/Developer/CoreSimulator/Devices/$UDID/data/Library/WebClips; mkdir -p "$D"
rm -rf /tmp/neuf /tmp/vieux; cp -r mon_qg /tmp/neuf; git fetch -q --depth 1 origin main && mkdir /tmp/vieux && git archive FETCH_HEAD mon_qg | tar x -C /tmp/vieux --strip-components 1
i=0; for v in vieux neuf; do i=$((i+1)); P=$((8100+i)); mkdir -p /tmp/d$i/comptes/essai; echo '{}' > /tmp/d$i/options.json; echo '{"id":"essai"}' > /tmp/d$i/principal.json
  echo '{"data/users/moi/a":{"nom":"Alice","jour":3,"mois":2,"lien":"Ami(e)","idees":[],"vus":[]},"data/users/moi/b":{"nom":"Bruno","jour":3,"mois":5,"lien":"Ami(e)","idees":[],"vus":[]},"data/users/moi/c":{"nom":"Chloe","jour":3,"mois":7,"lien":"Ami(e)","idees":[],"vus":[]}}' > /tmp/d$i/comptes/essai/base.json
  cat >> /tmp/$v/www/couleur.js <<J
setTimeout(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),p=document.createElement('i');p.style.cssText='position:fixed;top:0;bottom:0';document.body.append(p);const m={v:'$v',debout:navigator.standalone,inner:innerHeight,ecran:screen.height,fixe:p.offsetHeight,html:document.documentElement.clientHeight,barreBas:q('#nav').bottom,corps:q('body').height,classe:document.documentElement.className,manque:getComputedStyle(document.documentElement).getPropertyValue('--manque')};p.remove();fetch('api/mesure?'+encodeURIComponent(JSON.stringify(m)));QG.dressing.vue('look');setTimeout(()=>QG.dressing.vue('cadeaux'),14000);setTimeout(()=>document.querySelector('[data-a=plus]')?.click(),15000)},3500);
J
  python3 - "$v" <<'PY'
import sys;p=f'/tmp/{sys.argv[1]}/serveur.mjs';s=open(p).read();i=s.index("  route(q, s).catch");s=s[:i]+"  if(q.url.includes('api/mesure'))console.log('MESURE',decodeURIComponent(q.url.split('?')[1]));\n"+s[i:];open(p,'w').write(s)
PY
  (cd /tmp/$v && QG_DATA=/tmp/d$i QG_LOCAL=1 QG_PORT=$P node serveur.mjs &)
  U=$(uuidgen | tr -d - ); C="$D/$U.webclip"; mkdir -p "$C"; cp mon_qg/www/icone-180.png "$C/icon.png"
  cat > "$C/Info.plist" <<P
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>ApplicationBundleVersion</key><integer>1</integer><key>ClassicMode</key><false/><key>ConfigurationIsManaged</key><false/><key>FullScreen</key><true/><key>IconIsPrecomposed</key><true/><key>StatusBarStyle</key><string>UIStatusBarStyleBlackTranslucent</string><key>Title</key><string>QG$v</string><key>URL</key><string>http://127.0.0.1:$P/</string><key>UIStatusBarStyle</key><string>UIStatusBarStyleBlackTranslucent</string></dict></plist>
P
done
xcrun simctl shutdown $UDID; xcrun simctl boot $UDID; xcrun simctl bootstatus $UDID -b >/dev/null
curl -fsSL https://get.maestro.mobile.dev | bash >/dev/null 2>&1; export PATH=$PATH:$HOME/.maestro/bin MAESTRO_CLI_NO_ANALYTICS=1
photo(){ xcrun simctl io $UDID screenshot --type=png /tmp/$1.png >/dev/null 2>&1; sips -Z 900 -s format jpeg -s formatOptions 45 /tmp/$1.png --out /tmp/$1.jpg >/dev/null; set +x; echo "IMG $1 $(base64 < /tmp/$1.jpg | tr -d '\n')"; set -x; }
photo bureau
for v in vieux neuf; do printf 'appId: com.apple.springboard\n---\n- pressKey: Home\n- extendedWaitUntil:\n    visible: "QG%s"\n    timeout: 20000\n- tapOn: "QG%s"\n' $v $v > /tmp/$v.yaml; maestro --device $UDID test /tmp/$v.yaml 2>&1 | tail -15; sleep 3; photo $v; sleep 14; photo $v-feuille; done
