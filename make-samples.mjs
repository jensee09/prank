// Run once: node make-samples.mjs  (creates the example pictures with your Cloudflare account)
import { existsSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';
import config from './config.js';
import examples from './app/examples.js';

mkdirSync('public/samples', { recursive: true });
const label = Buffer.from(`<svg width="1024" height="44"><rect width="100%" height="100%" fill="#000"/>
  <text x="14" y="29" font-family="sans-serif" font-size="20" fill="#fff">${config.watermark}</text></svg>`);

for (const [name, , title, prompt] of examples) {
  const file = `public/samples/${name}.jpg`;
  if (existsSync(file)) continue;
  const data = new FormData();
  data.append('prompt', `${prompt}. Sharp, clear, realistic photograph filling the whole frame.`);
  data.append('width', '1024');
  data.append('height', '1024');
  const model = config.cfModel ?? '@cf/black-forest-labs/flux-2-klein-4b';
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${config.cfAccountId}/ai/run/${model}`,
    { method: 'POST', headers: { Authorization: `Bearer ${config.cfToken}` }, body: data });
  const image = res.ok ? (await res.json()).result?.image : null;
  if (!image) { console.log(`Failed: ${title} (${res.status})`); continue; }
  await sharp(Buffer.from(image, 'base64')).resize(1024, 1024).composite([{ input: label, gravity: 'south' }])
    .jpeg({ quality: 92 }).toFile(file);
  console.log(`Saved ${file}`);
}
