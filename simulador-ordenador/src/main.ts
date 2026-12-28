import './estilo.css';
import * as THREE from 'three';
import {SCARA, sistemas} from './cinematica.ts';
import {Escena} from './robot3d.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const num = (v: number, d = 2) => { const s = String(+v.toFixed(d)); return s.replace('-', '−').replace('.', ','); };

const vista = $('vista'), letras = $('letras'), escena = new Escena(vista);
const q = [0, 0, 0, 0], meta = [...q];
let solo = false, ejes = false, noche = matchMedia('(prefers-color-scheme: dark)').matches, anda = 0;

// mandos
const barras = SCARA.tipos.map((t, i) => {
  const f = document.createElement('label'), [a, b] = SCARA.limites[i];
  f.innerHTML = `<span>q<sub>${i + 1}</sub></span><input type="range" min="${a}" max="${b}" step="any" value="0"><output></output>`;
  $('mandos').append(f);
  const barra = f.querySelector('input')!, dato = f.querySelector('output')!;
  barra.addEventListener('input', () => { ponSolo(false); meta[i] = Math.round(barra.valueAsNumber); sigue(); });
  return {barra, dato, u: t === 'gira' ? '°' : ' mm'};
});
// matriz: las casillas se crean una vez y luego solo cambia el texto
const casillas = Array.from({length: 4}, () => { const f = $('matriz').querySelector('tbody')!.insertRow(); return Array.from({length: 4}, () => f.insertCell()); });
const etiquetas = escena.letras.map(l => { const e = document.createElement('span'); e.className = l.clase; e.innerHTML = l.html; letras.append(e); return e; });

function pon() {
  escena.mueve(q);
  const T = sistemas(SCARA, q)[4];
  T.forEach((f, i) => f.forEach((v, j) => { casillas[i][j].textContent = num(v); }));
  $('punta').textContent = `P = (${[0, 1, 2].map(i => num(T[i][3], 1)).join('; ')}) mm`;
  barras.forEach(({barra, dato, u}, i) => { if (document.activeElement !== barra || solo) barra.valueAsNumber = q[i]; dato.textContent = num(q[i], 0) + u; });
}
// el robot va hacia lo que pide el mando sin dar saltos
function sigue() { if (!anda) { let antes = performance.now(); const paso = (t: number) => {
  const dt = Math.min(.05, (t - antes) / 1000); antes = t;
  if (solo) { reloj += dt; meta[0] = 70 * Math.sin(reloj * .7); meta[1] = 80 * Math.sin(reloj * 1.1); meta[2] = 25 - 25 * Math.cos(reloj * 1.7); meta[3] = 120 * Math.sin(reloj * .9); }
  let queda = 0; q.forEach((v, i) => { const d = meta[i] - v; queda = Math.max(queda, Math.abs(d)); q[i] = Math.abs(d) < .02 ? meta[i] : v + d * (1 - Math.exp(-16 * dt)); });
  pon(); anda = solo || queda >= .02 ? requestAnimationFrame(paso) : 0;
}; anda = requestAnimationFrame(paso); } }
let reloj = 0;
const ponSolo = (v: boolean) => { solo = v; $('solo').setAttribute('aria-pressed', String(v)); $('solo').textContent = v ? 'Parar' : 'Mover solo'; };

const v3 = new THREE.Vector3(), marcas: number[] = [];
let ultima = 0;
escena.alPintar = () => {
  const w = vista.clientWidth, h = vista.clientHeight;
  escena.letras.forEach((l, i) => { const e = etiquetas[i]; if (!l.punto.visible) { e.hidden = true; return; } e.hidden = false; v3.setFromMatrixPosition(l.punto.matrixWorld).project(escena.camara); e.style.transform = `translate(${((v3.x + 1) / 2 * w).toFixed(1)}px,${((1 - v3.y) / 2 * h).toFixed(1)}px) translate(-50%,-50%)`; });
  // imágenes por segundo, mientras hay movimiento seguido
  const t = performance.now(); if (t - ultima > 200) marcas.length = 0; ultima = t; marcas.push(t); if (marcas.length > 40) marcas.shift();
  if (marcas.length > 15) $('fps').textContent = `${Math.round((marcas.length - 1) * 1000 / (t - marcas[0]))} imágenes por segundo`;
};

const ponTema = () => { document.documentElement.dataset.tema = noche ? 'oscuro' : 'claro'; $('tema').textContent = noche ? 'Modo claro' : 'Modo oscuro'; escena.tema(noche); };
$('solo').onclick = () => { ponSolo(!solo); sigue(); };
$('ejes').onclick = () => { ejes = !ejes; $('ejes').setAttribute('aria-pressed', String(ejes)); $('ejes').textContent = ejes ? 'Ocultar ejes' : 'Ver ejes'; escena.ejes(ejes); escena.transparente(ejes); };
$('casa').onclick = () => { ponSolo(false); meta.fill(0); sigue(); };
$('tema').onclick = () => { noche = !noche; ponTema(); };
escena.ejes(false); ponTema(); pon();
Object.assign(window, {prueba: {q, meta, escena, sigue}});
