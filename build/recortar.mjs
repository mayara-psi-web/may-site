import sharp from 'sharp';
import path from 'node:path';

const SRC = 'C:/Users/Usuario/Documents/Ideo estudio/08 Mayara - Cliente/03-conteudo/banco-de-imagens/01-fotos-mayara';
const OUT = 'C:/Users/Usuario/Documents/Ideo estudio/08 Mayara - Cliente/02-codigo/site/img';

const W = 1000, H = 1250; // 4:5 retrato

const jobs = [
  { in: '01.jpeg', out: 'mayara-retrato.jpg' }, // hero
  { in: '03.jpeg', out: 'mayara-sobre.jpg' },   // sobre
];

for (const j of jobs) {
  const info = await sharp(path.join(SRC, j.in))
    .resize(W, H, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, j.out));
  console.log(j.out, W + 'x' + H, Math.round(info.size / 1024) + 'KB');
}
