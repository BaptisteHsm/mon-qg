// Sépare les vêtements d'une photo : reçoit 768 x 768 pixels RVB, rend une classe par pixel (0 rien, 1 haut, 2 bas, 3 robe).
// Lancé à la demande puis arrêté, pour rendre la mémoire. Usage : node vetement.mjs modele [taille de calcul : 768, 640, 512 ou 384]
import fs from 'node:fs';
import ort from 'onnxruntime-node';
// Si la mémoire vient à manquer, le système arrête ce calcul en premier, jamais Home Assistant
try { fs.writeFileSync('/proc/self/oom_score_adj', '1000'); } catch { /* hors Linux */ }
const E = 768, C = +process.argv[3] || 768;
let px = Buffer.alloc(E * E * 3), lu = 0; for await (const d of process.stdin) { if (lu + d.length > px.length) process.exit(2); d.copy(px, lu); lu += d.length; } if (lu !== px.length) process.exit(2);
// Réduction par moyenne pondérée
let x = new Float32Array(C * C * 3); const k = E / C, poids = [];
for (let i = 0; i < C; i++) { const a = i * k, b = a + k, l = []; for (let j = Math.floor(a); j < b - 1e-6; j++) l.push([j, (Math.min(b, j + 1) - Math.max(a, j)) / k]); poids.push(l); }
for (let y = 0; y < C; y++) for (let X = 0; X < C; X++) { let r = 0, g = 0, b = 0; for (const [j, v] of poids[y]) for (const [i, u] of poids[X]) { const p = (j * E + i) * 3, w = u * v; r += px[p] * w; g += px[p + 1] * w; b += px[p + 2] * w; } const p = y * C + X; x[p] = r / 127.5 - 1; x[C * C + p] = g / 127.5 - 1; x[2 * C * C + p] = b / 127.5 - 1; }
px = null;
// Le modèle annonce une entrée de 768 : on réécrit cette taille (même longueur en octets), le reste du réseau s'y adapte
let m = fs.readFileSync(process.argv[2]);
if (C !== E) { const v = Buffer.from([0x0a, 3, 8, 0x80, 6, 0x0a, 3, 8, 0x80, 6].map((o, i) => i % 5 === 0 ? 0x0a : o)), n = Buffer.from([C & 127 | 128, C >> 7]); let i = -1, t = 0; while ((i = m.indexOf(v, i + 1)) >= 0) { if (m.subarray(Math.max(0, i - 60), i).includes('input')) { n.copy(m, i + 3); n.copy(m, i + 8); t++; } } if (!t) { console.error('taille du modèle introuvable'); process.exit(3); } }
const s = await ort.InferenceSession.create(m, {intraOpNumThreads: 2, enableCpuMemArena: false, enableMemPattern: false, graphOptimizationLevel: 'basic', logSeverityLevel: 3}); m = null; globalThis.gc?.();
const o = (await s.run({[s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, C, C])}, [s.outputNames[0]]))[s.outputNames[0]].data;
// Agrandissement lissé, puis la classe la plus forte
const r = Buffer.alloc(E * E), N = C * C;
for (let y = 0; y < E; y++) { const b = Math.max(0, Math.min(C - 1, (y + .5) / k - .5)), y0 = Math.floor(b), y1 = Math.min(C - 1, y0 + 1), v = b - y0;
  for (let X = 0; X < E; X++) { const a = Math.max(0, Math.min(C - 1, (X + .5) / k - .5)), x0 = Math.floor(a), x1 = Math.min(C - 1, x0 + 1), u = a - x0; let g = 0, f = -1e9;
    for (let c = 0; c < 4; c++) { const z = c * N, q = (o[z + y0 * C + x0] * (1 - u) + o[z + y0 * C + x1] * u) * (1 - v) + (o[z + y1 * C + x0] * (1 - u) + o[z + y1 * C + x1] * u) * v; if (q > f) { f = q; g = c; } } r[y * E + X] = g; } }
process.stdout.write(r, () => process.exit(0));
