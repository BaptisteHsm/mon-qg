// Sépare les vêtements d'une photo : reçoit 768 x 768 pixels RVB, rend une classe par pixel (0 rien, 1 haut, 2 bas, 3 robe).
// Lancé à la demande puis arrêté, pour rendre la mémoire au NUC.
import ort from 'onnxruntime-node';
const N = 768 * 768, l = []; for await (const d of process.stdin) l.push(d);
const px = Buffer.concat(l); if (px.length !== N * 3) process.exit(2);
const x = new Float32Array(N * 3); for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) x[k * N + i] = px[i * 3 + k] / 127.5 - 1;
const s = await ort.InferenceSession.create(process.argv[2], {intraOpNumThreads: 2, enableCpuMemArena: false});
const o = (await s.run({[s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, 768, 768])}, [s.outputNames[0]]))[s.outputNames[0]].data;
const r = Buffer.alloc(N); for (let i = 0; i < N; i++) { let b = 0; for (let k = 1; k < 4; k++) if (o[k * N + i] > o[b * N + i]) b = k; r[i] = b; }
process.stdout.write(r, () => process.exit(0));
