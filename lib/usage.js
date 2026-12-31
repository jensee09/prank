// Counts how many images each visitor makes. Saved in .data/usage.json, so a restart keeps the count.
// Works for one server with a disk. On hosts without one (such as Vercel) use a database here instead.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import config from '../config';

const FILE = '.data/usage.json';
const today = () => new Date().toISOString().slice(0, 10);

// Shared through globalThis because pages and API routes can load separate copies of this file.
function store() {
  if (!globalThis.prankUsage) {
    try { globalThis.prankUsage = JSON.parse(readFileSync(FILE, 'utf8')); } catch { globalThis.prankUsage = { day: '', total: 0, visitors: {} }; }
  }
  const data = globalThis.prankUsage;
  if (data.day !== today()) {   // a new day: free images start again
    data.day = today(); data.total = 0;
    for (const visitor of Object.values(data.visitors)) visitor.count = 0;
  }
  return data;
}

function save(data) {
  try { mkdirSync('.data', { recursive: true }); writeFileSync(FILE, JSON.stringify(data)); }
  catch (err) { console.error('Image counts could not be saved:', err.message); }
}

// Visitors are told apart by network address, stored scrambled.
function visitorId(headers) {
  const ip = headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (['local', '::1', '127.0.0.1', '::ffff:127.0.0.1'].includes(ip)) return 'local';
  return createHash('sha256').update(ip).digest('hex').slice(0, 24);
}

export function getUsage(headers) {
  const { count = 0, all = 0 } = store().visitors[visitorId(headers)] ?? {};
  const limit = config.freePerDay;
  return { used: count, limit, left: Math.max(0, limit - count), all };
}

// Counts one image before it is made. Returns { error } or { undo }; call undo if making it fails.
export function countImage(headers) {
  const data = store();
  const id = visitorId(headers);
  const visitor = data.visitors[id] ?? { count: 0, all: 0, at: 0 };
  if (visitor.count >= config.freePerDay) return { error: 'You have used all your free images for today. Get a plan first to make more.', limit: true };
  if (data.total >= config.sitePerDay) return { error: 'The site has reached today’s limit.' };
  if (Date.now() - visitor.at < config.waitSeconds * 1000) return { error: 'Please wait a few seconds and try again.' };
  const { day } = data;
  visitor.count++; visitor.all++; visitor.at = Date.now(); data.total++;
  data.visitors[id] = visitor;
  save(data);
  return {
    undo() {
      visitor.all--;
      if (data.day === day) { visitor.count--; data.total--; }
      save(data);
    },
  };
}
