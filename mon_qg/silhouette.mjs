// Détoure une photo : reçoit 320 x 320 pixels RVB, rend le masque du modèle Silueta (320 x 320 nombres).
// Lancé à la demande puis arrêté, pour rendre la mémoire. Usage : node silhouette.mjs dossier-du-modele
import fs from 'node:fs';
import path from 'node:path';
import ort from 'onnxruntime-node';
// Si la mémoire vient à manquer, le système arrête ce calcul en premier, jamais Home Assistant
try { fs.writeFileSync('/proc/self/oom_score_adj', '1000'); } catch { /* hors Linux */ }
const S = 320, N = S * S, l = []; for await (const d of process.stdin) l.push(d);
const px = Buffer.concat(l); if (px.length !== N * 3) process.exit(2);
let haut = 1; for (const v of px) if (v > haut) haut = v;
const x = new Float32Array(3 * N), M = [.485, .456, .406], D = [.229, .224, .225];
for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) x[k * N + i] = (px[i * 3 + k] / haut - M[k]) / D[k];
let m = Buffer.concat(['silueta-1.onnx', 'silueta-2.onnx'].map(f => fs.readFileSync(path.join(process.argv[2], f))));
const s = await ort.InferenceSession.create(m, {intraOpNumThreads: 2, graphOptimizationLevel: 'basic', enableCpuMemArena: false, enableMemPattern: false, logSeverityLevel: 3}); m = null; globalThis.gc?.();
const o = (await s.run({[s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, S, S])}, [s.outputNames[0]]))[s.outputNames[0]].data;
process.stdout.write(Buffer.from(o.buffer, o.byteOffset, N * 4), () => process.exit(0));
