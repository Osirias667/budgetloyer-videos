import { frameCanvas, FW, FH } from './chars.js';
const cv = document.getElementById('ov'), g = cv.getContext('2d');
const POSES = { ines_up: ['ines', 'up'], ines_point: ['ines', 'pointT1'], bastien_carnet: ['bastien', 'carnet'], bastien_hip: ['bastien', 'hipT1'], momo_sit: ['momo', 'sit0'], momo_up: ['momo', 'up'], hugo_plate: ['hugo', 'plate'] };
window.renderExport = name => {
  const [k, f] = POSES[name], c = frameCanvas(k, f), S = 20;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920); g.imageSmoothingEnabled = false;
  g.drawImage(c, (1080 - FW * S) / 2, 1820 - FH * S, FW * S, FH * S);
};
window.render = () => {}; window.READY = true;
