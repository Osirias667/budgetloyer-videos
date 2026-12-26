// node core/render/export_png.mjs <dir> <outdir> name1 name2 ... (transparent PNGs via window.renderExport)
import fs from 'fs'; import path from 'path';
import { openDemo, closeServer } from './page.mjs';
const [dir, out, ...names] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920 });
for (const n of names) { await page.evaluate(n => window.renderExport(n), n); await page.screenshot({ path: path.join(out, n + '.png'), omitBackground: true }); console.log(n); }
await browser.close(); closeServer();
