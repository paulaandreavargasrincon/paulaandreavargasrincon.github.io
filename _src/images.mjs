// Optimiza las capturas de ../_raw y las deja en assets/img como WebP (grande + pequeña).
// Uso: npm run images
import sharp from 'sharp';
import { readdir, mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';

const RAW = path.resolve('../_raw');
const OUT = path.resolve('assets/img');
await mkdir(OUT, { recursive: true });

// Recortes según el origen de la captura
const crops = {
  slide: { left: 151, top: 0, width: 1234, height: 695 },      // láminas de Canva (16:9)
  web: { left: 0, top: 0, width: 1520, height: 695 },          // capturas de sitio web (sin scrollbar)
  dfzm: { left: 0, top: 0, width: 1548, height: 710 },         // sitio DFZM (sin scrollbar)
  page: { left: 3, top: 0, width: 613, height: 869 },          // páginas A4 del artículo
};

const kindOf = (f) =>
  f.startsWith('dfzm') ? 'dfzm' : f.startsWith('polo') ? 'page' : f.startsWith('nails-web') ? 'web' : 'slide';

const files = (await readdir(RAW)).filter((f) => /\.(jpe?g|png)$/i.test(f));
for (const f of files) {
  const name = f.replace(/\.(jpe?g|png)$/i, '');
  const base = sharp(path.join(RAW, f)).extract(crops[kindOf(f)]);
  const big = await base.clone().webp({ quality: 82, effort: 6, smartSubsample: true }).toFile(path.join(OUT, `${name}.webp`));
  const smW = kindOf(f) === 'page' ? 420 : 720;
  await base.clone().resize({ width: smW }).webp({ quality: 76, effort: 6 }).toFile(path.join(OUT, `${name}-sm.webp`));
  console.log(name.padEnd(16), `${big.width}x${big.height}`, `${(big.size / 1024).toFixed(0)}KB`);
}

// Fotos de Paula (../_photos) con recorte manual
const photos = [
  { src: 'paula-retrato.png', out: 'paula-retrato', crop: { left: 190, top: 70, width: 800, height: 1000 } },      // sin mesa ni cubiertos
  { src: 'paula-chicago.png', out: 'paula-chicago', crop: { left: 220, top: 600, width: 800, height: 1000 } },     // sin letrero del edificio
  { src: 'paula-washington.png', out: 'paula-washington', crop: { left: 52, top: 230, width: 1096, height: 1370 } },
];
for (const p of photos) {
  const base = sharp(path.resolve('../_photos', p.src)).extract(p.crop).modulate({ saturation: 0.96 });
  await base.clone().resize({ width: Math.min(900, p.crop.width) }).webp({ quality: 82, effort: 6 }).toFile(path.join(OUT, `${p.out}.webp`));
  await base.clone().resize({ width: 520 }).webp({ quality: 78, effort: 6 }).toFile(path.join(OUT, `${p.out}-sm.webp`));
  console.log(p.out, 'ok');
}

// Logo de Nails Care recortado del tablero de marca
await sharp(path.join(RAW, 'nails-01.jpg'))
  .extract({ left: 618, top: 200, width: 300, height: 300 })
  .webp({ quality: 90 })
  .toFile(path.join(OUT, 'nails-logo.webp'));

// CV en PDF
await mkdir('cv', { recursive: true });
const pdf = (await readdir(path.resolve('..'))).find((f) => /\.pdf$/i.test(f));
if (pdf) await copyFile(path.resolve('..', pdf), 'cv/Paula-Vargas-Rincon-CV.pdf');
console.log('listo');
