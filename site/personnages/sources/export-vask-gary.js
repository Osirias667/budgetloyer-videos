import { W, H, init, frame, g, reset, translate, scale } from './toon.js';
import { vask, gary, PAL } from './chars.js';
init(document.getElementById('c'));
const P27 = { helm: '#9b8f86', helmS: '#7a6f66', vest: '#8f8778', vestS: '#706959', shorts: '#8d8a80', shortsS: '#6e6b62', shoe: '#6f6a66', shoeS: '#55504c', shirt: '#d8d2c4' };
function withPal(P, fn) { const old = {}; for (const k in P) { old[k] = PAL[k]; PAL[k] = P[k]; } fn(); Object.assign(PAL, old); }
const POSES = {
  gary_hype: () => gary({ x: 540, y: 1700, s: 2.4, face: 1, t: 0, nerv: 0, look: [.4, -.5], mouth: { o: .7, w: 1.1, sm: 1 }, armR: { h: [70, -150], bend: 20 }, armL: { h: [-60, -140], bend: -20 } }),
  gary_panic: () => gary({ x: 540, y: 1700, s: 2.4, face: 1, t: 0, nerv: 0, look: [.2, -.3], pupil: 2.3, sweat: 1.3, mouth: { o: .5, w: .8, sm: -1 }, armR: { h: [30, -140], bend: 20 }, armL: { h: [-30, -140], bend: -20 } }),
  gary_wave: () => gary({ x: 540, y: 1700, s: 2.4, face: 1, t: 0, nerv: 0, look: [.3, -.3], mouth: { o: .3, w: 1, sm: 1 }, armR: { h: [80, -160], bend: 30 }, armL: { h: [-20, 100], bend: -16 } }),
  vask_mug: () => vask({ x: 540, y: 1750, s: 2.0, face: -1, t: 0, lid: .6, look: [-.5, .1], mouth: { o: 0, w: 1, sm: -.2 }, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, headTilt: .12 }),
  vask_phone: () => vask({ x: 700, y: 1750, s: 2.0, face: -1, t: 0, lid: .55, look: [-.1, .1], brow: .2, mouth: { o: 0, w: .8, sm: .45, skew: .4 }, armR: { h: [190, 90], bend: -40 }, headTilt: .12 }),
  gary2027: () => withPal(P27, () => gary({ x: 540, y: 1700, s: 2.4, face: -1, t: 0, nerv: 0, look: [-.5, -.2], mouth: { o: .2, w: .8, sm: -.5 }, armR: { h: [-30, 80], bend: 16 }, armL: { h: [30, 80], bend: -16 } })),
};
window.renderExport = name => { frame(0); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); POSES[name](); };
await document.fonts.ready; window.render = () => {}; window.READY = true;
