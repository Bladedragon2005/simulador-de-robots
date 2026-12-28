// La matriz 0A4 del SCARA frente a la fórmula hecha a mano, en 2000 posiciones
import {SCARA, sistemas, L} from '../src/cinematica.ts';
const g = Math.PI / 180;
let peor = 0;
for (let n = 0; n < 2000; n++) {
  const q = SCARA.limites.map(([a, b]) => a + Math.random() * (b - a)), T = sistemas(SCARA, q)[4];
  const a = q[0] * g, b = (q[0] + q[1]) * g, c = (q[0] + q[1] - q[3]) * g;
  const bien = [
    [Math.cos(c), Math.sin(c), 0, L.l2 * Math.cos(a) + L.l3 * Math.cos(b)],
    [Math.sin(c), -Math.cos(c), 0, L.l2 * Math.sin(a) + L.l3 * Math.sin(b)],
    [0, 0, -1, L.l1 - L.l4 - q[2]],
    [0, 0, 0, 1],
  ];
  bien.forEach((f, i) => f.forEach((v, j) => { peor = Math.max(peor, Math.abs(v - T[i][j])); }));
}
if (peor > 1e-9) { console.error('MAL', peor); process.exit(1); }
console.log('SCARA: 2000 posiciones, todo bien');
