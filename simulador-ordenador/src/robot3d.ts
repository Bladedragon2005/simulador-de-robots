// El SCARA en 3D en directo: las piezas están montadas una dentro de otra y solo se mueve lo que toca.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {L, SCARA, sistemas} from './cinematica.ts';

const E = 0.01; // de las medidas del robot a las del dibujo
const material = (color: number, rugoso: number, metal = 0) => new THREE.MeshStandardMaterial({color, roughness: rugoso, metalness: metal});
const verde = material(0x3fae9c, .45), azul = material(0x2463b4, .38), naranja = material(0xe8791a, .38), acero = material(0xc4ccd2, .25, .8), oscuro = material(0x59636c, .6);

/** Perfil [radio, altura] torneado, con las esquinas redondeadas. */
function torno(perfil: [number, number][], redondo: number): THREE.LatheGeometry {
  const p: THREE.Vector2[] = [];
  perfil.forEach((v, i) => {
    const a = perfil[i - 1], c = perfil[i + 1], P = new THREE.Vector2(...v);
    if (!a || !c) { p.push(P); return; }
    const u = new THREE.Vector2(...a).sub(P), w = new THREE.Vector2(...c).sub(P), r = Math.min(redondo, u.length() * .45, w.length() * .45);
    const A = P.clone().addScaledVector(u.normalize(), r), C = P.clone().addScaledVector(w.normalize(), r);
    for (let j = 0; j <= 6; j++) { const t = j / 6, s = 1 - t; p.push(new THREE.Vector2(s * s * A.x + 2 * s * t * P.x + t * t * C.x, s * s * A.y + 2 * s * t * P.y + t * t * C.y)); }
  });
  return new THREE.LatheGeometry(p, 72).rotateX(Math.PI / 2) as THREE.LatheGeometry;
}
const pieza = (g: THREE.BufferGeometry, m: THREE.Material) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; };
/** Cilindro de z0 a z1, a lo largo de Z. */
const cilindro = (z0: number, z1: number, r: number, m: THREE.Material, b = .025) => pieza(torno([[0, z0], [r, z0], [r, z1], [0, z1]], b), m);
const tubo = (z0: number, z1: number, r: number, hueco: number, m: THREE.Material) => { const c = (z0 + z1) / 2; return pieza(torno([[hueco, c], [hueco, z0], [r, z0], [r, z1], [hueco, z1], [hueco, c]], .025), m); };
/** Brazo plano de 0 a l en X. */
function brazo(l: number): THREE.Mesh {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape([[0, -.1], [l, -.1], [l, .1], [0, .1]].map(v => new THREE.Vector2(...v as [number, number]))), {depth: .15, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3});
  return pieza(g.translate(0, 0, -.075), verde);
}
/** Flecha curva alrededor de Z, para lo que gira. */
function flechaGiro(r: number, m: THREE.Material): THREE.Group {
  const G = new THREE.Group(), a0 = -1.5, a1 = 2.3;
  class Arco extends THREE.Curve<THREE.Vector3> { getPoint(t: number, v = new THREE.Vector3()) { const a = a0 + (a1 - a0) * t; return v.set(r * Math.cos(a), r * Math.sin(a), 0); } }
  const punta = new THREE.Mesh(new THREE.ConeGeometry(.045, .13, 20), m);
  punta.position.set(r * Math.cos(a1 + .1), r * Math.sin(a1 + .1), 0); punta.rotation.z = a1 + .1;
  G.add(new THREE.Mesh(new THREE.TubeGeometry(new Arco(), 64, .011, 8), m), punta); return G;
}
function flecha(dir: THREE.Vector3, l: number, r: number, m: THREE.Material): THREE.Group {
  const G = new THREE.Group(), palo = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 12).translate(0, l / 2, 0), m), punta = new THREE.Mesh(new THREE.ConeGeometry(r * 3.6, r * 11, 20).translate(0, l + r * 5, 0), m);
  G.add(palo, punta); G.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); return G;
}
const plano = (color: number) => new THREE.MeshBasicMaterial({color, toneMapped: false});
const RGB = [0xe00000, 0x008a00, 0x1414e6].map(c => { const m = plano(c); m.depthTest = false; m.transparent = true; return m; }), cota = plano(0x0072bd);
const terna = (l: number, r: number) => { const G = new THREE.Group(); [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((v, i) => G.add(flecha(new THREE.Vector3(...v as [number, number, number]), l, r, RGB[i]))); /* los ejes se ven aunque estén dentro de una pieza */ G.traverse(o => { o.renderOrder = 9; }); return G; };

export interface Letra { html: string; clase: string; punto: THREE.Object3D; soloEjes?: boolean }

export class Escena {
  readonly letras: Letra[] = [];
  readonly motor: THREE.WebGLRenderer;
  readonly camara = new THREE.PerspectiveCamera(26, 1, .1, 60);
  readonly mando: OrbitControls;
  alPintar?: () => void;
  private mundo = new THREE.Scene();
  private giro1 = new THREE.Group();
  private giro2 = new THREE.Group();
  private barra = new THREE.Group();
  private giro4 = new THREE.Group();
  private ternas: THREE.Group[] = [];
  private flechas = new THREE.Group();
  private sombra = new THREE.ShadowMaterial({opacity: .16});
  private pendiente = 0;

  constructor(caja: HTMLElement) {
    this.motor = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
    this.motor.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.motor.toneMapping = THREE.ACESFilmicToneMapping;
    this.motor.shadowMap.enabled = true;
    caja.prepend(this.motor.domElement);
    THREE.Object3D.DEFAULT_UP.set(0, 0, 1); this.camara.up.set(0, 0, 1);
    const pm = new THREE.PMREMGenerator(this.motor), cuarto = new RoomEnvironment();
    cuarto.rotation.x = Math.PI / 2;
    this.mundo.environment = pm.fromScene(cuarto, .03).texture; this.mundo.environmentIntensity = .55; pm.dispose();
    const sol = new THREE.DirectionalLight(0xffffff, 2.2); sol.position.set(2.5, -2, 6); sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 5; sol.shadow.normalBias = .02;
    Object.assign(sol.shadow.camera, {left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14});
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), this.sombra); suelo.position.z = -.42; suelo.receiveShadow = true;
    this.mundo.add(sol, suelo);
    this.monta();
    this.camara.position.set(3.6, -5.9, 3.2);
    this.mando = new OrbitControls(this.camara, this.motor.domElement);
    this.mando.target.set(.75, 0, .72); this.mando.enableDamping = true; this.mando.dampingFactor = .09; this.mando.minDistance = 2.5; this.mando.maxDistance = 14; this.mando.maxPolarAngle = 1.62; this.mando.enablePan = false;
    this.mando.addEventListener('change', () => this.pide()); this.mando.update();
    new ResizeObserver(() => { const w = caja.clientWidth, h = caja.clientHeight; if (!w || !h) return; this.motor.setSize(w, h); this.camara.aspect = w / h; this.camara.fov = w < h * 1.1 ? 34 : 26; this.camara.updateProjectionMatrix(); this.pinta(); }).observe(caja);
  }

  private marca(en: THREE.Object3D, p: [number, number, number], html: string, clase: string, soloEjes = false) {
    const o = new THREE.Object3D(); o.position.set(...p); en.add(o); this.letras.push({html, clase, punto: o, soloEjes});
  }

  private monta() {
    const {l1, l2, l3, l4} = L, h = l1 * E, a = l2 * E, b = l3 * E, c = l4 * E, q = (n: number) => `q<sub>${n}</sub>`;
    const w = this.mundo;
    w.add(cilindro(-.42, -.3, .42, oscuro), cilindro(-.3, .1, .15, azul), this.giro1);
    // primer giro: columna y primer brazo
    const f1 = flechaGiro(.34, cota); f1.position.z = .3; this.flechas.add(f1); w.add(this.flechas); this.marca(w, [.3, -.36, .3], q(1), 'cota');
    const b1 = brazo(a); b1.position.z = h;
    this.giro1.add(cilindro(.1, h + .1, .1, verde), b1);
    // codo
    this.giro2.position.set(a, 0, h); this.giro1.add(this.giro2);
    this.giro2.add(cilindro(-.19, .19, .155, azul), brazo(b));
    const f2 = flechaGiro(.3, cota); f2.position.z = .36; this.giro2.add(f2); this.marca(this.giro2, [.26, -.32, .36], q(2), 'cota');
    // funda fija al brazo y barra que la atraviesa
    const f = new THREE.Group(); f.position.x = b; this.giro2.add(f);
    f.add(tubo(-.2, .22, .14, .072, naranja), this.barra);
    this.barra.add(cilindro(-c, .5 + .3, .066, acero, .015), this.giro4);
    const f3 = flecha(new THREE.Vector3(0, 0, -1), .4, .011, cota); f3.position.set(.3, 0, .1); f.add(f3); this.marca(f, [.4, 0, -.2], q(3), 'cota');
    // último giro: la mano, con una marca para ver cuánto ha girado
    this.giro4.position.z = -c;
    const raya = pieza(new THREE.BoxGeometry(.09, .03, .1).translate(.155, 0, .06), naranja);
    this.giro4.add(cilindro(0, .12, .14, azul), raya, new THREE.Mesh(new THREE.SphereGeometry(.035, 24, 16), plano(0x111111)));
    const f4 = flechaGiro(.27, cota); f4.scale.y = -1; this.barra.add(f4); f4.position.z = -c - .06; this.marca(this.barra, [.32, 0, -c - .1], q(4), 'cota');
    this.marca(this.giro4, [0, 0, -.13], 'P', 'punto');
    // sistemas de la tabla DH
    for (let i = 0; i < 5; i++) { const t = terna(i ? .3 : .55, i ? .012 : .014); t.matrixAutoUpdate = false; t.visible = !i; this.ternas.push(t); w.add(t);
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((v, k) => this.marca(t, v.map(x => x * (i ? .46 : .74)) as [number, number, number], `${'xyz'[k]}<sub>${i}</sub>`, 'eje' + k, i > 0)); }
  }

  /** Pone el robot en la posición q (grados y mm). */
  mueve(q: number[]) {
    const g = Math.PI / 180;
    this.giro1.rotation.z = q[0] * g; this.giro2.rotation.z = q[1] * g; this.barra.position.z = -q[2] * E; this.giro4.rotation.z = -q[3] * g;
    sistemas(SCARA, q).forEach((T, i) => { const t = this.ternas[i]; t.matrix.set(...[...T[0].slice(0, 3), T[0][3] * E, ...T[1].slice(0, 3), T[1][3] * E, ...T[2].slice(0, 3), T[2][3] * E, 0, 0, 0, 1] as Parameters<THREE.Matrix4['set']>); t.matrixWorldNeedsUpdate = true; });
    this.pide();
  }
  ejes(si: boolean) { this.ternas.forEach((t, i) => { t.visible = !i || si; }); this.letras.forEach(l => { if (l.soloEjes) l.punto.visible = si; }); this.pide(); }
  /** Con los sistemas a la vista, el robot se vuelve translúcido para que no los tape. */
  transparente(si: boolean) { for (const m of [verde, azul, naranja, acero]) { m.transparent = si; m.opacity = si ? .4 : 1; m.depthWrite = !si; m.needsUpdate = true; } this.pide(); }
  tema(noche: boolean) { this.sombra.opacity = noche ? .5 : .16; RGB[2].color.set(noche ? 0x7d90ff : 0x1414e6); RGB[1].color.set(noche ? 0x35c435 : 0x008a00); RGB[0].color.set(noche ? 0xff5a5a : 0xe00000); cota.color.set(noche ? 0x5bb4f0 : 0x0072bd); this.pide(); }
  /** Punta del robot según las piezas montadas, para compararla con la tabla DH. */
  punta(): number[] { this.mundo.updateMatrixWorld(true); return new THREE.Vector3().setFromMatrixPosition(this.giro4.matrixWorld).toArray().map(v => v / E); }
  /** Solo se pinta si algo ha cambiado, y como mucho una vez por imagen de la pantalla. */
  pide() { this.pendiente ||= requestAnimationFrame(() => this.pinta()); }
  private pinta() { cancelAnimationFrame(this.pendiente); this.pendiente = 0; this.mando?.update(); this.motor.render(this.mundo, this.camara); this.alPintar?.(); }
}
