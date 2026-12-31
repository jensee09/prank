import { existsSync } from 'node:fs';
import config from '../config';
import examples from './examples';

import Studio from './studio';

export default function Page() {
  const { siteName, freePerDay, maxPrompt, contactEmail, packs } = config;
  const ready = examples.map(([name]) => name).filter((name) => existsSync(`public/samples/${name}.jpg`));
  return (
    <>
      <nav><b>{siteName}</b><span><a href="#ideas">Pranks</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></span></nav>
      <main>
        <header>
          <h1>Pranks your group chat will talk about</h1>
          <p>Type any harmless scenario and get a picture in moments. {freePerDay} free a day.</p>
          <a className="cta" href="#make">Start a prank</a>
        </header>
        <Studio ready={ready} maxPrompt={maxPrompt} sizes={Object.keys(config.sizes)} styles={Object.keys(config.styles)} />
        <h2>From idea to prank in three steps</h2>
        <ol className="steps"><li><b>Describe it</b>Type a scene or tap a card.</li><li><b>Generate</b>Pick a style and shape.</li><li><b>Send it</b>Download, share, then own up.</li></ol>
        <h2 id="pricing">Credit packs</h2>
        <div className="packs">{packs.map(([name, price, count]) => (
          <div key={name}><h3>{name}</h3><strong>{price}</strong><p>{count} images</p><button disabled>Coming soon</button></div>
        ))}</div>
        <h2 id="faq">Questions</h2>
        <details><summary>Can I upload a photo?</summary><p>Yes, it is optional. Add a photo of your car, kitchen or room and describe the change.</p></details>
        <details><summary>What is not allowed?</summary><p>Sexual content, anything involving children, real people without consent, harassment, fraud or fake evidence.</p></details>
        <details><summary>What happens to my prompt?</summary><p>Your prompt or uploaded photo is sent to Cloudflare to make the image.</p></details>
      </main>
      <footer>Images are fictional and AI-generated. Do not use them to deceive or harm anyone. Contact: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></footer>
    </>
  );
}
