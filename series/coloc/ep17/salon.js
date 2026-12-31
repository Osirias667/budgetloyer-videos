// La Coloc — le salon en diorama (coupe : mur du fond + mur gauche), le soir. Lumière froide de la ville par la fenêtre,
// lampe chaude, et le sapin dont la guirlande s'allume (les ombres des sprites sautent sur le parquet).
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, woodPlanks, plaster, glow, mulberry } from './px.js';
import { mat, mesh, box } from './kit.js';
import { particles, flick } from './fx.js';
import { makeChar } from './chars.js';
import { T, VO, SHOTS } from './story.js';
import { seg, ss, track, lerp, clamp } from '/core/lib.js';

let LIPS = {};
export async function salonReady() { try { LIPS = await (await fetch('voices/lips.json')).json(); } catch (e) { } }

function fabric(w, h, cols, seed) { const P = new PX(w, h), Rr = ramp(cols, .45); P.fill((x, y) => { let v = .5 + (fbm(x * .2, y * .2, seed) - .5) * .5 + ((x + y) % 3 === 0 ? -.06 : 0); if (y % 12 === 0) v -= .15; return Rr(v, x, y); }); return P.done(); }
function rugTex() { const P = new PX(96, 64), A = ramp(['#3a1622', '#6a2433', '#8e3442', '#b85a52'], .45), B = ramp(['#d8b86a', '#f0d690'], .45);
  P.fill((x, y) => { const bx = Math.min(x, 95 - x), byy = Math.min(y, 63 - y), e = Math.min(bx, byy); if (e < 3) return B(.5, x, y); if (e < 5) return A(.2, x, y); const d = Math.abs(((x - 48) / 40)) + Math.abs((y - 32) / 24); if (Math.abs(d - .6) < .06 || Math.abs(d - .3) < .05) return B(.4, x, y); return A(.5 + (fbm(x * .1, y * .1, 5) - .5) * .4, x, y); }); return P.done(); }
function cityTex() {   // la ville la nuit derrière la vitre (pixels émissifs)
  const W = 64, H = 48, P = new PX(W, H), E = new PX(W, H), S = ramp(['#0b1230', '#18275a', '#2c4686'], .45), B = ramp(['#0a0c1a', '#141a30', '#1e2644'], .45), L = ramp(['#ff9a3a', '#ffc860', '#ffe9b0'], .3);
  const tops = []; let x = 0; const R = mulberry(4); while (x < W) { const w = 5 + Math.floor(R() * 8), hgt = 12 + Math.floor(R() * 26); tops.push([x, w, H - hgt]); x += w + (R() < .3 ? 1 : 0); }
  P.fill((x, y) => { for (const [bx, bw, by] of tops) if (x >= bx && x < bx + bw && y >= by) { if ((x - bx) % 3 === 1 && (y - by) % 4 === 2 && h2(x, y, 7) > .45) { const c = L(h2(x, y, 3), x, y); E.set(x, y, c); return c; } return B(.4 + h2(bx, 0, 2) * .4, x, y); } const c = S(1 - y / H * .9, x, y); if (h2(x, y, 9) > .985 && y < 20) { E.set(x, y, [200, 210, 255]); return [200, 210, 255]; } return c; });
  return { map: texOf(P.done()), em: texOf(E.done()) };
}
function needles() { const P = new PX(48, 48), G = ramp(['#0a2418', '#123c26', '#1d5a34', '#2f7a44', '#4e9a52'], .45); P.fill((x, y) => { const v = .3 + fbm(x * .4, y * .7, 3) * .6 + (((x * 3 + y * 5) % 7) === 0 ? .2 : 0) - (y % 8 === 0 ? .15 : 0); return G(v, x, y); }); return P.done(); }

export function buildSalon() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#141a33', .018);
  scene.background = new THREE.Color('#06070f');
  const hemi = new THREE.HemisphereLight('#4a5c9a', '#140c10', 1.05); scene.add(hemi);
  const moon = new THREE.DirectionalLight('#8fa8e0', .9); moon.position.set(-3, 9, -9); moon.target.position.set(0, 0, 0);
  moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); Object.assign(moon.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 }); moon.shadow.bias = -.0008; moon.shadow.normalBias = .02;
  scene.add(moon, moon.target);

  // —— sol, murs, plinthes ——
  const floorM = mat(woodPlanks(96, 96, { pw: 5, len: 48, seed: 3, cols: ['#2a170f', '#4a2a18', '#6e4124', '#8e5a32', '#a87444'] }));
  scene.add(mesh(new THREE.BoxGeometry(8.4, .3, 6.4).translate(0, -.15, 0), floorM));
  const wallM = mat(plaster(96, 96, { seed: 4, wall: ['#3b4566', '#4d5a82', '#61709c', '#7584b0'], beams: [] }));
  const wallB = mesh(new THREE.BoxGeometry(8.4, 2.8, .2).translate(0, 1.4, -3.1), wallM);
  const wallL = mesh(new THREE.BoxGeometry(.2, 2.8, 6.4).translate(-4.1, 1.4, 0), wallM);
  scene.add(wallB, wallL);
  const trimM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6, nails: false, cols: ['#d8cfc0', '#ece4d6', '#fbf6ea'] }));
  scene.add(box(8.4, .12, .06, trimM).translateZ(-2.98), box(.06, .12, 6.4, trimM).translateX(-3.98));
  // fenêtre (ville la nuit) + encadrement + rebord
  const CT = cityTex();
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.5), new THREE.MeshStandardMaterial({ map: CT.map, emissiveMap: CT.em, emissive: '#ffffff', emissiveIntensity: 1.6, roughness: .5 }));
  win.position.set(-.6, 1.65, -2.995); scene.add(win);
  for (const [w, h, x, y] of [[2.4, .1, -.6, 2.45], [2.4, .12, -.6, .86], [.1, 1.6, -1.75, 1.65], [.1, 1.6, .55, 1.65], [.06, 1.5, -.6, 1.65]]) { const b = box(w, h, .1, trimM); b.position.set(x, y - h / 2, -2.96); scene.add(b); }
  const winL = new THREE.PointLight('#7f9cff', 5, 6, 2); winL.position.set(-.6, 1.7, -2.4); scene.add(winL);
  // guirlande lumineuse au-dessus de la fenêtre
  const bulbCols = ['#ffcf6a', '#ff6a8a', '#7fe0ff', '#9aff8a'];
  const wireBulbs = [];
  for (let i = 0; i < 14; i++) { const u = i / 13, x = -1.8 + u * 2.4, y = 2.55 - Math.sin(u * Math.PI) * .18; const s = new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(bulbCols[i % 4]).multiplyScalar(2.2) })); s.position.set(x, y, -2.92); scene.add(s); wireBulbs.push(s); }
  // tableau + étagère
  const frame = box(.9, .6, .05, mat(fabric(24, 16, ['#2a3a5a', '#e0a83a', '#ff5aa5', '#1fb4a2'], 2))); frame.position.set(2.2, 1.55, -2.98); scene.add(frame);
  const shelf = box(1.0, .06, .3, mat(woodPlanks(48, 48, { pw: 6, seed: 9 }))); shelf.position.set(-3.6, 1.6, 1.2); scene.add(shelf);
  [[-3.85, 1.2, '#c0337e'], [-3.75, 1.35, '#1fb4a2'], [-3.65, 1.0, '#e0a83a']].forEach(([x, z, c]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.08, .26, .2).translate(0, .13, 0), new THREE.MeshStandardMaterial({ color: c, roughness: .8 })); b.position.set(-3.82, 1.63, z); b.castShadow = true; scene.add(b); });
  // porte (mur gauche)
  const door = box(.08, 2.0, .95, mat(woodPlanks(48, 48, { pw: 48, seed: 12, nails: false, cols: ['#3a2a20', '#5a4030', '#77583e'] }))); door.position.set(-3.98, 0, -.6); scene.add(door);

  // —— tapis, canapé, table basse, lampe ——
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2), new THREE.MeshStandardMaterial({ map: texOf(rugTex()), roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(.9, .012, -1.0); rug.receiveShadow = true; scene.add(rug);
  const sofaM = mat(fabric(48, 48, ['#123a3a', '#1c5654', '#2a726c', '#3e8e84'], 5));
  const sofa = new THREE.Group();
  sofa.add(box(2.4, .42, .9, sofaM)); const back = box(2.4, .55, .25, sofaM); back.position.set(0, .42, -.33); sofa.add(back);
  for (const s of [-1, 1]) { const a = box(.22, .62, .9, sofaM); a.position.set(s * 1.2, 0, 0); sofa.add(a); }
  const cush = box(.5, .36, .14, mat(fabric(24, 24, ['#5a2410', '#c85a2a', '#ff8a3c'], 8))); cush.position.set(-.8, .42, -.15); cush.rotation.z = .25; sofa.add(cush);
  sofa.position.set(1.4, 0, -2.45); scene.add(sofa);
  const tableM = mat(woodPlanks(48, 48, { pw: 6, len: 48, seed: 14, cols: ['#1e120c', '#3a2416', '#563620', '#70482a'] }));
  const table = new THREE.Group(); table.add(box(1.2, .06, .6, tableM).translateY(.36)); for (const [x, z] of [[-.52, -.24], [.52, -.24], [-.52, .24], [.52, .24]]) { const l = box(.06, .36, .06, tableM); l.position.set(x, 0, z); table.add(l); }
  table.position.set(1.4, 0, -1.0); scene.add(table);
  // sur la table : tasses + manette + carton de déco
  const mug = (x, z, c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.05, .045, .1, 8).translate(0, .05, 0), new THREE.MeshStandardMaterial({ color: c, roughness: .6 })); m.position.set(x, .42, z); m.castShadow = true; scene.add(m); };
  // ép. 6 : les cadeaux du Secret Santa sur la table basse (gros paquet rose d'Inès, mini boîte dorée de Bastien, enveloppe de Momo)
  const gift = (w, h, d, c, rib, x, z, ry) => { const gr = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), new THREE.MeshStandardMaterial({ color: c, roughness: .55 })); b.castShadow = true; gr.add(b);
    const rm = new THREE.MeshStandardMaterial({ color: rib, roughness: .3, metalness: .3, emissive: rib, emissiveIntensity: .15 });
    gr.add(new THREE.Mesh(new THREE.BoxGeometry(w + .004, h + .004, d * .18).translate(0, h / 2, 0), rm)); gr.add(new THREE.Mesh(new THREE.BoxGeometry(w * .18, h + .004, d + .004).translate(0, h / 2, 0), rm));
    for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.TorusGeometry(Math.min(w, d) * .16, Math.min(w, d) * .05, 6, 12), rm); k.position.set(s * Math.min(w, d) * .14, h + Math.min(w, d) * .1, 0); k.rotation.z = s * .6; gr.add(k); }
    gr.position.set(x, .39, z); gr.rotation.y = ry; scene.add(gr); return gr; };
  // ép. 15 : la caisse commune sur la table basse (bocal en verre + pièces + billets), le paquet de chips vide, la bougie « sapin »
  { const jar = new THREE.Mesh(new THREE.CylinderGeometry(.11, .1, .26, 18, 1, true).translate(0, .13, 0), new THREE.MeshStandardMaterial({ color: '#bfe8ff', transparent: true, opacity: .28, roughness: .05, side: THREE.DoubleSide })); jar.position.set(1.15, .39, -.95); scene.add(jar);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(.115, .115, .03, 18), new THREE.MeshStandardMaterial({ color: '#e0a83a', metalness: .6, roughness: .3 })); lid.position.set(1.15, .67, -.95); scene.add(lid);
    for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .012, 10), new THREE.MeshStandardMaterial({ color: '#f0c850', metalness: .7, roughness: .3, emissive: '#806010', emissiveIntensity: .2 })); c.position.set(1.15 + Math.cos(i * 2.1) * .05, .4 + i * .012, -.95 + Math.sin(i * 2.1) * .05); c.rotation.x = .2 * Math.sin(i); scene.add(c); }
    for (let i = 0; i < 2; i++) { const n = new THREE.Mesh(new THREE.BoxGeometry(.12, .006, .06), new THREE.MeshStandardMaterial({ color: '#8fd0a0', roughness: .7 })); n.position.set(1.15, .52 + i * .03, -.95); n.rotation.set(1.2, i * .7, .3); scene.add(n); }
    const lab = new THREE.Mesh(new THREE.BoxGeometry(.13, .07, .005), new THREE.MeshStandardMaterial({ color: '#f4ecd8', roughness: .8 })); lab.position.set(1.15, .52, -.84); scene.add(lab);
    // ép. 17 : la galette des rois (5 parts sur 6, une part déjà mangée) + la couronne en papier doré
    { const gm = new THREE.MeshStandardMaterial({ color: '#e0a040', roughness: .55, emissive: '#603000', emissiveIntensity: .15 });
      const gal = new THREE.Mesh(new THREE.CylinderGeometry(.19, .19, .045, 30, 1, false, 0, Math.PI * 2 * 5 / 6).translate(0, .0225, 0), gm); gal.position.set(1.52, .39, -1.08); gal.rotation.y = .6; gal.castShadow = true; scene.add(gal);
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(.23, .21, .012, 30), new THREE.MeshStandardMaterial({ color: '#f4efe6', roughness: .5 })); plate.position.set(1.52, .392, -1.08); scene.add(plate);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, .07, 16, 1, true).translate(0, .035, 0), new THREE.MeshStandardMaterial({ color: '#f0c850', metalness: .8, roughness: .25, side: THREE.DoubleSide, emissive: '#806010', emissiveIntensity: .25 })); crown.position.set(1.82, .39, -1.18); crown.rotation.z = .25; crown.castShadow = true; scene.add(crown); }
    const cand = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .1, 14).translate(0, .05, 0), new THREE.MeshStandardMaterial({ color: '#2f7a44', roughness: .6 })); cand.position.set(1.75, .39, -.82); cand.castShadow = true; scene.add(cand);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), new THREE.MeshStandardMaterial({ color: '#ffd27a', emissive: '#ffb040', emissiveIntensity: 3 })); fl.scale.y = 1.8; fl.position.set(1.75, .53, -.82); scene.add(fl);
    const fL = new THREE.PointLight('#ffb050', 1.2, 1.4, 2); fL.position.set(1.75, .6, -.82); scene.add(fL); }
  // ép. 14 : le stock secret de Momo (ép. 9) ressort de sous le canapé à T.stock
  const rollM = new THREE.MeshStandardMaterial({ color: '#f4efe6', roughness: .95 });
  const roll = (r, h) => { const q = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 18), rollM); c.castShadow = true; q.add(c); const hole = new THREE.Mesh(new THREE.CylinderGeometry(r * .42, r * .42, h + .006, 12), new THREE.MeshStandardMaterial({ color: '#5a3a20', roughness: 1 })); q.add(hole); return q; };
  const stock = new THREE.Group();
  for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) for (let z = 0; z < 2; z++) { const r = roll(.115, .21); r.position.set((x - 1) * .235, .11 + y * .215, (z - .5) * .235); stock.add(r); }
  { const film = new THREE.Mesh(new THREE.BoxGeometry(.74, .46, .5).translate(0, .22, 0), new THREE.MeshStandardMaterial({ color: '#7fd8ff', transparent: true, opacity: .16, roughness: .1 })); stock.add(film);
    const band = new THREE.Mesh(new THREE.BoxGeometry(.75, .12, .51).translate(0, .22, 0), new THREE.MeshStandardMaterial({ color: '#1fb4a2', roughness: .5 })); stock.add(band); }
  stock.visible = false; scene.add(stock);
  // ép. 5 : le radiateur sous la fenêtre (rougeoie quand Inès monte le chauffage) + la couette de Momo
  const radM = new THREE.MeshStandardMaterial({ color: '#e8e2d6', roughness: .45, metalness: .2, emissive: '#ff4a1a', emissiveIntensity: 0 });
  const rad = new THREE.Group();
  for (let i = 0; i < 11; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(.11, .52, .1).translate(0, .26, 0), radM); f.position.x = -.62 + i * .124; f.castShadow = true; rad.add(f); }
  rad.add(new THREE.Mesh(new THREE.BoxGeometry(1.42, .05, .06).translate(0, .06, 0), radM)); rad.add(new THREE.Mesh(new THREE.BoxGeometry(1.42, .05, .06).translate(0, .48, 0), radM));
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .06, 10), new THREE.MeshStandardMaterial({ color: '#c0337e', roughness: .4 })); knob.rotation.x = Math.PI / 2; knob.position.set(.78, .3, .02); rad.add(knob);
  rad.position.set(-.6, .12, -2.88); scene.add(rad);
  const radL = new THREE.PointLight('#ff6a30', 0, 3.2, 2); radL.position.set(-.6, .5, -2.4); scene.add(radL);
  const radGl = glow('#ff7a40', 1.1, 1); radGl.material.opacity = 0; radGl.position.set(-.6, .45, -2.6); scene.add(radGl);
  const quilt = new THREE.Mesh(new THREE.BoxGeometry(.78, .5, .5).translate(0, .25, 0), mat(fabric(32, 32, ['#3a2a6a', '#5a44a0', '#7a64c8', '#f0d690'], 21)));
  quilt.position.set(1.15, .05, -1.62); quilt.rotation.y = .1; quilt.castShadow = true; // ép. 6 : couette retirée (Momo visible)
  
  const carton = box(.55, .3, .4, mat(woodPlanks(24, 24, { pw: 24, seed: 3, nails: false, cols: ['#6a4a28', '#8c6a3c', '#a8844e'] }))); carton.position.set(-.3, 0, -1.9); carton.rotation.y = .3; scene.add(carton);
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshStandardMaterial({ color: ['#ff5aa5', '#e0a83a', '#1fb4a2', '#c0337e'][i], roughness: .25, metalness: .4 })); b.position.set(-.45 + i * .1, .33, -1.85 - (i % 2) * .08); scene.add(b); }
  // lampe sur pied
  const lampG = new THREE.Group();
  lampG.add(box(.05, 1.55, .05, tableM));
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(.18, .28, .3, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#f3d6a0', emissive: '#ffb050', emissiveIntensity: 1.4, side: THREE.DoubleSide })); shade.position.y = 1.62; lampG.add(shade);
  const lampL = new THREE.PointLight('#ffb060', 7, 7, 2); lampL.position.set(0, 1.45, .3); lampL.castShadow = true; lampL.shadow.mapSize.set(512, 512); lampL.shadow.bias = -.004; lampG.add(lampL);
  const lampGl = glow('#ffc070', 1.3, .9); lampGl.position.y = 1.62; lampG.add(lampGl);
  lampG.position.set(3.3, 0, -2.5); scene.add(lampG);
  // lueur de la télé (hors champ, devant le canapé)
  const tv = new THREE.PointLight('#6fb8ff', 2.5, 5, 2); tv.position.set(1.6, .9, .9); scene.add(tv);

  // —— le sapin ——
  const sapin = new THREE.Group(), nm = mat(needles());
  [[0, .95, .7], [.55, .8, .56], [1.0, .62, .44], [1.4, .42, .3]].forEach(([y, r, h]) => { const c = mesh(new THREE.ConeGeometry(r, h + .45, 10, 2, false).translate(0, (h + .45) / 2, 0), nm); c.position.y = y + .22; sapin.add(c); });
  const pot = box(.42, .3, .42, mat(woodPlanks(24, 24, { pw: 24, seed: 2, nails: false, cols: ['#4a1e18', '#7a2e24', '#a43c2e'] }))); sapin.add(pot);
  const lights = []; const R = mulberry(11);
  for (let i = 0; i < 34; i++) { const u = i / 34, y = .4 + u * 1.75, r = (1 - u) * .88 + .08, a = u * Math.PI * 9 + R() * .3;
    const s = new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), new THREE.MeshBasicMaterial({ color: '#333', fog: false })); s.position.set(Math.cos(a) * r, y, Math.sin(a) * r); s.userData.c = new THREE.Color(bulbCols[i % 4]); s.userData.ph = R() * 6; sapin.add(s); lights.push(s); }
  for (let i = 0; i < 9; i++) { const u = .15 + i / 10, a = i * 2.3, r = (1 - u) * .8 + .1; const b = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshStandardMaterial({ color: ['#ff5aa5', '#e0a83a', '#1fb4a2'][i % 3], roughness: .25, metalness: .5 })); b.position.set(Math.cos(a) * r, .4 + u * 1.75, Math.sin(a) * r); sapin.add(b); }
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(.11, 0), new THREE.MeshBasicMaterial({ color: '#333' })); star.position.y = 2.5; sapin.add(star);
  const starGl = glow('#ffd070', 1.1, 1.0); starGl.position.y = 2.5; sapin.add(starGl);
  const treeL = new THREE.PointLight('#ffb870', 0, 7, 2); treeL.position.set(.5, 1.3, .9); treeL.castShadow = true; treeL.shadow.mapSize.set(1024, 1024); treeL.shadow.bias = -.004; treeL.shadow.camera.near = .1; sapin.add(treeL);
  const treeL2 = new THREE.PointLight('#ff7aa8', 0, 4, 2); treeL2.position.set(-.3, .8, .7); sapin.add(treeL2);
  const treeGl = glow('#ffc890', 3.2, .5); treeGl.position.y = 1.3; sapin.add(treeGl);
  sapin.position.set(-2.5, 0, -1.9); scene.add(sapin);

  // poussière qui flotte dans la lumière
  const dust = particles(70, (i, t, o) => { o.x = -3 + ((i * 7.31) % 6.5) + Math.sin(t * .3 + i) * .2; o.y = .3 + ((i * 3.17 + t * .05) % 2.3); o.z = -2.6 + ((i * 5.7) % 4); o.a = .22; o.s = .025; o.r = 1; o.g = .9; o.b = .7; }, { soft: 1 });
  scene.add(dust);

  // —— personnages ——
  const ines = makeChar('ines'), bastien = makeChar('bastien'), momo = makeChar('momo'), hugo = makeChar('hugo');
  scene.add(ines.root, bastien.root, momo.root, hugo.root); hugo.root.visible = true;
  ines.root.position.set(-1.35, 0, -.55); bastien.root.position.set(.75, 0, .55); momo.root.position.set(1.15, .0, -1.75); hugo.root.position.set(-1.8, 0, .55);
  const fill = new THREE.PointLight('#ffdcc0', 7, 5, 2); scene.add(fill);
  const fillB = new THREE.PointLight('#ffdcc0', 0, 3.5, 2); scene.add(fillB);   // ép. 10 : Bastien éclairé dans les plans larges

  // —— caméras par plan : [pos a, pos b, look a, look b, fov] ——
  const CAM = {
    hook: [[2.7, 6.3, 8.6], [2.4, 5.85, 7.9], [-.85, .6, -1.2], [-.8, .7, -1.1], 46],
    bastien: [[3.8, 4.2, 7.2], [3.5, 4.0, 6.7], [.75, .9, .1], [.8, .9, .15], 30],
    duo: [[1.5, 3.6, 5.9], [1.15, 3.4, 5.4], [.12, .8, -.05], [.16, .8, 0], 37],
    momo: [[5.0, 4.4, 5.0], [4.7, 4.2, 4.6], [.9, .7, -1.7], [.9, .7, -1.7], 34],
    ines2: [[1.3, 3.1, 4.3], [1.1, 2.95, 4.0], [-1.15, .95, -.6], [-1.15, .95, -.6], 30],
    momo2: [[4.4, 3.6, 4.6], [4.1, 3.4, 4.2], [.95, .7, -1.7], [.95, .7, -1.7], 30],
    bast2: [[2.6, 3.0, 5.0], [2.35, 2.85, 4.6], [.75, .95, .2], [.78, .95, .25], 27],
    ines5: [[1.5, 3.0, 4.2], [1.3, 2.9, 3.9], [-1.15, .95, -.6], [-1.15, .95, -.6], 30],
    ines4: [[1.1, 2.9, 3.9], [.8, 2.6, 3.3], [-1.2, 1.0, -.6], [-1.2, 1.0, -.6], 30],
    ines3: [[1.8, 3.3, 4.8], [1.45, 3.1, 4.3], [-.8, .95, -.6], [-.75, .95, -.55], 32],
    hugo: [[.55, 2.5, 4.4], [.05, 2.2, 3.6], [-1.65, .95, .45], [-1.7, 1.0, .5], 30],
    deco: [[.5, 3.0, 3.5], [.2, 2.8, 3.1], [-1.9, 1.0, -1.25], [-1.95, 1.0, -1.3], 36],
    bast3: [[1.6, 3.4, 5.6], [1.25, 3.2, 5.0], [.6, .9, .1], [.66, .9, .15], 34],
    app: [[3.5, 3.7, 6.0], [3.2, 3.5, 5.5], [1.05, 1.0, .35], [1.1, 1.0, .4], 28],
    wide: [[3.1, 5.0, 7.1], [2.7, 4.6, 6.5], [-.2, .8, -.8], [-.2, .8, -.8], 40],
    momo3: [[5.0, 4.0, 4.6], [4.7, 3.8, 4.2], [1.05, .75, -1.7], [1.05, .75, -1.7], 28],
    final: [[4.6, 4.0, 4.4], [4.3, 3.8, 4.0], [.95, .7, -1.7], [.95, .7, -1.7], 32],
    end: [[2.4, 5.5, 7.6], [3.0, 7.4, 9.8], [-.8, .6, -1.2], [-.8, .6, -1.2], 46],
  };
  const speaking = t => { for (const v of VO) { const L = LIPS[v.id]; if (!L) continue; const k = Math.floor((t - v.t) * 24); if (k >= 0 && k < L.length) return { v, lv: L[k] }; } return null; };
  const blinkAt = (t, off) => ((t + off) % 3.7) < .12;
  const tf = (base, lv) => lv > .5 ? base + 'T2' : lv > .18 ? base + 'T1' : base;
  const L = t => t < T.lightOn ? 0 : t < T.lightOn + .35 ? (Math.sin((t - T.lightOn) * 60) > 0 ? 1 : .15) : 1;

  function update(t, shot, cam, post, renderer) {
    const C = CAM[shot.id], u = ss(seg(t, shot.a, shot.b));
    cam.position.set(...C[0].map((v, i) => lerp(v, C[1][i], u))); cam.fov = C[4]; cam.updateProjectionMatrix(); cam.lookAt(...C[2].map((v, i) => lerp(v, C[3][i], u)));
    // lumière du sapin
    const lv = L(t);
    lights.forEach((s, i) => { const tw = .75 + .25 * Math.sin(t * 2.2 + s.userData.ph); s.material.color.copy(lv > .5 ? s.userData.c.clone().multiplyScalar(2.6 * tw) : new THREE.Color('#2a2a2a')); });
    star.material.color.set(lv > .5 ? new THREE.Color('#ffe08a').multiplyScalar(3) : new THREE.Color('#5a5030'));
    starGl.material.opacity = lv; treeGl.material.opacity = lv * .55;
    treeL.intensity = 11 * lv * flick(t * .3, 2); treeL2.intensity = 4 * lv;
    wireBulbs.forEach((s, i) => { const k = .7 + .3 * Math.sin(t * 1.7 + i); s.material.color.set(new THREE.Color(bulbCols[i % 4]).multiplyScalar(2.2 * k)); });
    { const h = ss(seg(t, T.thermo + .6, T.thermo + 2.2)); radM.emissiveIntensity = .4 * h; radL.intensity = 2.2 * h; radGl.material.opacity = .22 * h; }
    tv.intensity = 2.2 * (.8 + .2 * Math.sin(t * 7.3) * Math.sin(t * 2.1));
    lampL.intensity = 7 * flick(t, 5) ** .3;
    dust.userData.update(t);
    { const k = ss(seg(t, T.stock - .05, T.stock + .45)); stock.visible = t > T.stock - .05; stock.position.set(2.02, 0, lerp(-2.3, -1.62, k)); stock.rotation.y = lerp(0, -.18, k); }
    // personnages : pose de base par moment + bouche selon la voix
    const sp = speaking(t);
    const mouth = who => (sp && sp.v.v === who ? sp.lv : 0);
    // Inès
    const id = shot.id;
    
    let ib = { hook: 'hip', ines5: 'point', duo: 'hip', bastien: 'idle0', momo: 'idle0', ines2: 'up', ines4: 'hip', bast3: 'hip', bast2: 'hip', hugo: 'idle0', ines3: 'idle0', final: 'hip', momo3: 'hip', end: 'idle0' }[id] || 'idle0', iflip = false;
    let ifr = ib === 'idle0' ? (mouth('ines') > .18 ? (mouth('ines') > .5 ? 't2' : 't1') : (blinkAt(t, 0) ? 'blink' : (id === 'hook' || id === 'final' || id === 'ines3' ? 'smile' : 'idle0'))) : (ib === 'up' && mouth('ines') <= .18 ? 'up' : tf(ib, mouth('ines')));
    if (ib === 'up' && mouth('ines') > .18) ifr = mouth('ines') > .5 ? 'upT2' : 'upT1';
    ines.frame(ifr); ines.face(cam, iflip);
    // Bastien (regarde vers la gauche)
    let bb = 'carnet';
    let bfr;
    if (bb === 'idle0') bfr = mouth('bastien') > .18 ? (mouth('bastien') > .5 ? 't2' : 't1') : (blinkAt(t, 1.3) ? 'blink' : 'idle0');
    else bfr = mouth('bastien') > .18 ? tf(bb, mouth('bastien')) : (bb === 'carnet' && blinkAt(t, 1.3) ? 'carnetB' : bb);
    bastien.frame(bfr); bastien.face(cam, true);
    // Hugo : muet, souriant, une assiette à la main
    hugo.frame(blinkAt(t, .7) ? 'plateB' : 'plate'); hugo.face(cam, false);
    // Momo (assis au canapé)
    const mm = mouth('momo');
    let mfr = mm > .18 ? (mm > .5 ? 'sitT2' : 'sitT1') : (blinkAt(t, 2.1) ? 'sitB' : (Math.floor(t * 1.3) % 2 ? 'sit1' : 'sit0'));
    momo.frame(mfr); momo.face(cam, false);
    // remplissage froid devant le personnage cadré
    const hero = { hook: bastien, ines5: ines, bastien: bastien, duo: bastien, ines2: ines, ines3: ines, momo: momo, final: momo, bast2: bastien, bast3: bastien, ines4: ines, hugo: hugo, momo3: momo }[shot.id] || ines;
    fill.position.copy(hero.root.position).add(new THREE.Vector3(.4, 1.6, 2.0));
    const fp = (hero.root.position.clone()).setY(.8);
    post.dof.focus = cam.position.distanceTo(fp); post.dof.aper = 260; post.dof.maxCoc = 20;
    post.bloom.strength = .6; post.bloom.threshold = .8; renderer.toneMappingExposure = 1.25 + .12 * lv;
    post._hero = hero.root;
    { const wide = id === 'hook' || id === 'end'; bastien.root.position.x = wide ? -.25 : .75; fillB.intensity = id === 'hugo' ? 0 : 3; fillB.position.copy(bastien.root.position).add(new THREE.Vector3(.4, 1.5, 1.7)); }
  }
  return { scene, update };
}
