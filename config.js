// All settings live here. Server only: never import this in a 'use client' file.
const config = {
  cfAccountId: process.env.CF_ACCOUNT_ID || '',
  cfToken: process.env.CF_API_TOKEN || '',
  timeoutSeconds: 90,

  siteName: 'PrankSnap',   // text only; the logo is drawn in app/ui/logo-art.js
  maintenance: false,

  freePerDay: 50,       // successful images per visitor per day
  sitePerDay: 100,     // cap for the whole site
  waitSeconds: 5,
  maxPrompt: 300,

  sizes: { Square: [1024, 1024], Portrait: [768, 1024], Landscape: [1024, 768] },
  styles: { Photo: 'realistic phone photo', Cartoon: 'bright cartoon illustration', '3D': 'playful 3D render' },
  blocked: ['nude', 'naked', 'nsfw', 'porn', 'sex', 'sexual', 'child', 'kid', 'minor', 'gore', 'blood', 'dead',
    'corpse', 'kill', 'suicide', 'weapon', 'gun', 'bomb', 'terror', 'arrest', 'passport', 'aadhaar',
    'currency', 'banknote', 'receipt', 'bank statement'],
  packs: [['Starter', 199, 10], ['Popular', 499, 30], ['Mega', 1299, 100]],   // name, price in ₹, images
};
export default config;
