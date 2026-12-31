import sharp from 'sharp';
import { WORD, CAMERA, FACE } from './ui/logo-art.js';

const SIZE = 0.56;      // watermark width as a share of the picture width
const DOWN = 0.77;      // how far down the picture it sits: 0.5 is the middle, 1 is the bottom edge
const OPACITY = 0.78;   // 0 is invisible, 1 is solid

// Stamps the logo on the lower part of a picture, centred left to right. White with a soft dark edge, so it
// stays readable on both bright and dark photos.
export async function stamp(picture) {
  const { width, height } = await sharp(picture).metadata();
  const w = Math.round(width * SIZE);
  const h = Math.round((w * 144) / 616);
  const shapes = (ink, extra) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="${ink}">
    <path transform="translate(20 20) scale(1.6)" d="${CAMERA}" stroke-width="${(5 + extra) / 1.6}"/>
    <circle cx="71.200" cy="79.200" r="22.400" stroke-width="${5 + extra}"/>
    <path transform="translate(20 20) scale(1.6)" d="${FACE}" stroke-width="${(4.500 + extra) / 1.6}"/>
    <path transform="translate(140 31)" d="${WORD}" stroke-width="${12 + extra}"/></g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 616 144">
    <defs><filter id="soft" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="4"/></filter></defs>
    <g opacity="${OPACITY}"><g filter="url(#soft)" opacity=".6">${shapes('#0b0814', 5)}</g>${shapes('#ffffff', 0)}</g></svg>`;
  return sharp(picture).composite([{ input: Buffer.from(svg), left: Math.round((width - w) / 2), top: Math.round(height * DOWN - h / 2) }]).jpeg({ quality: 95 }).toBuffer();
}
