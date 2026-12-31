import sharp from 'sharp';
import config from '../../../config';
import presets, { fullPrompt, CUSTOM, clean, fullFrame, customPrompt, peopleWords } from '../../presets';

export const maxDuration = 60;

// Kept in memory: resets on restart and assumes a single server.
let usage = { day: '', total: 0, ips: new Map() };
const fail = (error, status) => Response.json({ error }, { status });

export async function POST(req) {
  if (config.maintenance) return fail('We are doing maintenance. Try again later.', 503);
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail('Request not allowed.', 403);
  if (!config.cfAccountId || !config.cfToken || config.cfToken.startsWith('PASTE_')) return fail('Add cfAccountId and cfToken in config.js and restart.', 500);

  const isPhoto = req.headers.get('content-type')?.startsWith('multipart/form-data');
  let prompt, size, style, photo, custom = '';
  const hasWord = (text, words) => words.some((w) => new RegExp(`\\b${w}s?\\b`, 'i').test(text));
  if (isPhoto) {
    if (Number(req.headers.get('content-length')) > 4.4e6) return fail('Use a photo under 4 MB.', 413);
    const form = await req.formData().catch(() => null);
    const file = form?.get('photo');
    prompt = String(form?.get('preset'));
    if (prompt === CUSTOM) {
      custom = String(form.get('custom') ?? '').trim();
      if (clean(custom).length < 5 || custom.length > config.maxPrompt) return fail('Describe the change in a few words.', 422);
      if (hasWord(custom, [...config.blocked, ...peopleWords]))
        return fail('Typed changes can only affect objects and places, such as a car or a room.', 422);
    } else if (!Object.hasOwn(presets, prompt)) return fail('Choose what should happen to your photo.', 422);
    if (form.get('consent') !== 'yes') return fail('Tick the permission box first.', 422);
    if (!file?.arrayBuffer || file.size > 4e6) return fail('Add a photo under 4 MB.', 422);
    try {   // checks it is a real image, shrinks it and strips metadata
      const input = sharp(Buffer.from(await file.arrayBuffer()));
      if (!['jpeg', 'png', 'webp'].includes((await input.metadata()).format)) throw new Error();
      photo = await input.rotate().resize(1024, 1024, { fit: 'inside' }).jpeg().toBuffer();
    } catch {
      return fail('Use a JPG, PNG or WebP photo.', 422);
    }
  } else {
    const body = await req.json().catch(() => ({}));
    prompt = String(body.prompt ?? '').trim();
    size = config.sizes[body.size];
    style = config.styles[body.style];
    if (prompt.length < 5 || prompt.length > config.maxPrompt || !size || !style)
      return fail(`Describe your prank in 5 to ${config.maxPrompt} characters.`, 422);
    if (config.blocked.some((w) => new RegExp(`\\b${w}s?\\b`, 'i').test(prompt)))
      return fail('That idea is not allowed. Try a harmless, silly one.', 422);
  }

  const day = new Date().toISOString().slice(0, 10);
  if (usage.day !== day) usage = { day, total: 0, ips: new Map() };
  const current = usage;
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const user = current.ips.get(ip) ?? { count: 0, at: 0 };
  if (user.count >= config.freePerDay) return fail('You have used today’s free images.', 429);
  if (current.total >= config.sitePerDay) return fail('The site has reached today’s limit.', 429);
  if (Date.now() - user.at < config.waitSeconds * 1000) return fail('Please wait a few seconds and try again.', 429);
  user.count++; user.at = Date.now(); current.total++;   // reserve before calling the API
  current.ips.set(ip, user);

  try {
    const data = new FormData();
    let width, height;
    if (isPhoto) {
      const meta = await sharp(photo).metadata();
      const step = (n) => Math.max(256, Math.round(n / 16) * 16);
      [width, height] = [step(meta.width), step(meta.height)];
      // Cloudflare needs input images smaller than 512x512.
      const small = await sharp(photo).resize(511, 511, { fit: 'inside' }).jpeg().toBuffer();
      data.append('input_image_0', new Blob([small], { type: 'image/jpeg' }), 'photo.jpg');
      data.append('prompt', custom ? customPrompt(custom) : fullPrompt(prompt) + fullFrame);
    } else {
      [width, height] = size;
      data.append('prompt', `${clean(prompt)}, ${style}.${fullFrame}`);
    }
    data.append('width', String(width));
    data.append('height', String(height));
    const model = config.cfModel ?? '@cf/black-forest-labs/flux-2-klein-4b';
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${config.cfAccountId}/ai/run/${model}`, {
      method: 'POST', headers: { Authorization: `Bearer ${config.cfToken}` }, body: data,
      signal: AbortSignal.timeout(config.timeoutSeconds * 1000),
    });
    if (!res.ok) {
      const detail = await res.text();
      if (detail.includes('"code":3030')) {
        user.count--; current.total--;
        return fail('The safety filter blocked this picture. Try a gentler idea or another photo.', 422);
      }
      throw new Error(`Cloudflare ${res.status}: ${detail.slice(0, 300)}`);
    }
    const image64 = (await res.json()).result?.image;
    if (!image64) throw new Error('Cloudflare returned no image');
    const raw = Buffer.from(image64, 'base64');
    const label = Buffer.from(`<svg width="${width}" height="44"><rect width="100%" height="100%" fill="#000"/>
      <text x="14" y="29" font-family="sans-serif" font-size="20" fill="#fff">${config.watermark}</text></svg>`);
    const image = await sharp(raw)
      .resize(width, height).composite([{ input: label, gravity: 'south' }]).jpeg({ quality: 95 }).toBuffer();
    return Response.json({ url: `data:image/jpeg;base64,${image.toString('base64')}`, prompt: custom || prompt });
  } catch (err) {
    user.count--; current.total--;   // failures are free
    console.error(err.message);
    return fail('The image could not be made. See the terminal for the reason.', 502);
  }
}
