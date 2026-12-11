// La Coloc · ép. 7 « Les étrennes du gardien » — diorama pixel éclairé (style 2.5D pixel art de Lemo-Opuscar), 1080×1920, 24 fps
import * as THREE from 'three';
import { makePost } from './post_ts.js';
import { DUR, shotAt } from './story.js';
import { buildSalon, salonReady } from './salon.js';
import { drawOverlay, overlayReady } from './ui.js';

const W = 1080, H = 1920, Q = new URLSearchParams(location.search);
const SS = +(Q.get('ss') ?? 1);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const camera = new THREE.PerspectiveCamera(40, W / H, .1, 200);
await salonReady();
const S = buildSalon();
const post = makePost(renderer, S.scene, camera, W, H, { ssaa: SS });
post.bloom.strength = .6; post.bloom.radius = .7; post.bloom.threshold = .8;
const V = post.vig.uniforms; V.amt.value = .55; V.warm.value = .12; V.contrast.value = .22; V.sat.value = 1.1;
renderer.domElement.style.width = W + 'px'; renderer.domElement.style.height = H + 'px';
await overlayReady();
const TILT = !Q.has('notilt'), _v = new THREE.Vector3();
function tiltCenter() {
  const o = post._hero; if (!o) return .45;
  camera.updateMatrixWorld(); S.scene.updateMatrixWorld(); o.getWorldPosition(_v); _v.y += .8; _v.project(camera);
  return Math.min(.75, Math.max(.25, _v.y * .5 + .5));
}
window.DUR = DUR;
window.render = t => {
  const shot = shotAt(t);
  post.vig.uniforms.fade.value = 1;
  S.update(t, shot, camera, post, renderer);
  if (TILT) { post.dof.tiltAmt = 14; post.dof.tiltC = tiltCenter(); post.dof.tiltW = .11; post.dof.tiltF = .25; post.dof.maxCoc = Math.max(post.dof.maxCoc, 20); V.contrast.value = .26; }
  post.composer.render();
  drawOverlay(t, shot);
};
window.READY = true;
