// Matrices 4x4 y tabla DH. Los ángulos van en grados, como en el examen.
export type Matriz = number[][];
export interface FilaDH { giro: number; d: number; a: number; alfa: number }
export type Tipo = 'gira' | 'desliza';
export interface Robot { nombre: string; tipos: Tipo[]; limites: [number, number][]; tabla(q: number[]): FilaDH[] }

const cos = (g: number) => Math.cos(g * Math.PI / 180);
const sen = (g: number) => Math.sin(g * Math.PI / 180);

export const identidad = (): Matriz => [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
export const multiplica = (A: Matriz, B: Matriz): Matriz =>
  A.map(f => B[0].map((_, j) => f.reduce((s, v, k) => s + v * B[k][j], 0)));

export const matrizDH = ({giro: t, d, a, alfa}: FilaDH): Matriz => [
  [cos(t), -sen(t) * cos(alfa), sen(t) * sen(alfa), a * cos(t)],
  [sen(t), cos(t) * cos(alfa), -cos(t) * sen(alfa), a * sen(t)],
  [0, sen(alfa), cos(alfa), d],
  [0, 0, 0, 1],
];

/** Sistemas 0, 1, 2… vistos desde la base. El último es la punta. */
export function sistemas(r: Robot, q: number[]): Matriz[] {
  const S = [identidad()];
  for (const f of r.tabla(q)) S.push(multiplica(S[S.length - 1], matrizDH(f)));
  return S;
}

export const L = {l1: 119, l2: 105, l3: 75, l4: 72};
export const SCARA: Robot = {
  nombre: 'SCARA',
  tipos: ['gira', 'gira', 'desliza', 'gira'],
  limites: [[-180, 180], [-150, 150], [0, 50], [-180, 180]],
  tabla: ([q1, q2, q3, q4]) => [
    {giro: q1, d: L.l1, a: L.l2, alfa: 0},
    {giro: q2, d: 0, a: L.l3, alfa: 180},
    {giro: 0, d: L.l4 + q3, a: 0, alfa: 0},
    {giro: q4, d: 0, a: 0, alfa: 0},
  ],
};
