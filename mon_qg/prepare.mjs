// Télécharge l'outil de détourage à l'installation et vérifie chaque fichier
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const out = process.argv[2]; fs.mkdirSync(out, {recursive: true});
const lit = async u => { for (let i = 0; ; i++) try { const r = await fetch(u); if (!r.ok) throw Error('HTTP ' + r.status); return Buffer.from(await r.arrayBuffer()); } catch (e) { if (i === 3) throw Error(u + ' : ' + e.message); await new Promise(k => setTimeout(k, 3000 * (i + 1))); } };
const ecrit = (nom, b, attendu) => { const h = createHash('sha256').update(b).digest('hex'); if (h !== attendu) throw Error(nom + ' : contenu inattendu ' + h); fs.writeFileSync(path.join(out, nom), b); console.log(nom, b.length); };
const t = fs.mkdtempSync(path.join(os.tmpdir(), 'ort-'));
fs.writeFileSync(t + '/o.tgz', await lit('https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.31.1.tgz'));
execFileSync('tar', ['xzf', t + '/o.tgz', '-C', t]);
const d = t + '/package/dist/';
ecrit('ort.js', fs.readFileSync(d + 'ort.wasm.min.js'), 'b8a78c408c40da65fdc8ba0846f7b2948e92a4c6d6b23cc8e4165e428ad95443');
ecrit('ort-wasm.js', fs.readFileSync(d + 'ort-wasm-simd-threaded.mjs'), '30ed0b5cd1182ede931fea448afb567d4dc705ec957af09f108a2be5f770dac3');
ecrit('ort.wasm', fs.readFileSync(d + 'ort-wasm-simd-threaded.wasm'), '4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d');
fs.rmSync(t, {recursive: true, force: true});
const m = await lit('https://github.com/danielgatis/rembg/releases/download/v0.0.0/silueta.onnx');
ecrit('silueta-1.onnx', m.subarray(0, 22100000), 'd38f0633ec3fff44d490256876f13e6154a9df5346e28b0f62da22cf1cf50e26');
ecrit('silueta-2.onnx', m.subarray(22100000), '33627a72e9f64bdca600da6f6a9ac68cabc98ed633f37b84b4b115ce57eb0c4e');
// Modèle qui sépare haut, bas et robe : il reste côté serveur
const v = process.argv[3]; fs.mkdirSync(v, {recursive: true});
{ const b = await lit('https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2net_cloth_seg.onnx'), h = createHash('sha256').update(b).digest('hex'); if (h !== '6d2cbc27bfbdc989e1fd325656d65902ecc6a3ccbe94b2d3655ec114efcb128e') throw Error('vetements.onnx : contenu inattendu ' + h); fs.writeFileSync(path.join(v, 'vetements.onnx'), b); console.log('vetements.onnx', b.length); }
