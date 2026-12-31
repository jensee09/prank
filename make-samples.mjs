// Run once: node make-samples.mjs  (creates the example pictures with your Cloudflare account)
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import config from './config.js';
import { stamp } from './app/watermark.js';
import examples from './app/ui/examples-data.js';

mkdirSync('public/samples', { recursive: true });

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
  writeFileSync(file, await stamp(await sharp(Buffer.from(image, 'base64')).resize(1024, 1024).png().toBuffer()));
  console.log(`Saved ${file}`);
}
