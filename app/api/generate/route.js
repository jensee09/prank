import sharp from 'sharp';
import { stamp } from '../../watermark';
import { countImage, getUsage } from '../../../lib/usage';
import config from '../../../config';
import presets, { fullPrompt, CUSTOM, clean, fullFrame, customPrompt, peopleWords } from '../../presets';

export const maxDuration = 60;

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

  const counted = countImage(req.headers);   // counted before calling the API
  if (counted.error) return Response.json({ error: counted.error, limit: counted.limit, usage: getUsage(req.headers) }, { status: 429 });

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
        counted.undo();
        return fail('The safety filter blocked this picture. Try a gentler idea or another photo.', 422);
      }
      throw new Error(`Cloudflare ${res.status}: ${detail.slice(0, 300)}`);
    }
    const image64 = (await res.json()).result?.image;
    if (!image64) throw new Error('Cloudflare returned no image');
    const raw = Buffer.from(image64, 'base64');
    const image = await stamp(await sharp(raw).resize(width, height).png().toBuffer());
    return Response.json({ url: `data:image/jpeg;base64,${image.toString('base64')}`, prompt: custom || prompt, usage: getUsage(req.headers) });
  } catch (err) {
    counted.undo();   // failures are free
    console.error('Image failed:', err.message, err.cause?.code ?? '', err.cause?.message ?? '');
    return fail('The image could not be made. Please try again in a moment.', 502);
  }
}
