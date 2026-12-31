'use client';
import { useRef, useState } from 'react';
import examples from './examples-data';
import { CUSTOM } from '../presets';
import Meter from './meter';
import NeedPlan from './need-plan';

export default function Studio({ usage: firstUsage, start, maxPrompt, sizes, styles }) {
  const [form, setForm] = useState({ prompt: start, style: styles[0], size: sizes[0] });
  const [images, setImages] = useState([]);
  const [usage, setUsage] = useState(firstUsage);
  const [busy, setBusy] = useState(false);
  const result = useRef(null);
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [consent, setConsent] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function generate(e) {
    e.preventDefault();
    if (busy || usage.left < 1) return;
    setBusy(true); setError('');
    result.current.scrollIntoView({ block: 'nearest' });   // on phones the picture sits below the form
    try {
      let options = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) };
      if (file) {
        const upload = new FormData();
        upload.append('photo', file);
        upload.append('preset', CUSTOM);
        upload.append('custom', form.prompt);
        upload.append('consent', consent ? 'yes' : 'no');
        options = { method: 'POST', body: upload };
      }
      const res = await fetch('/api/generate', options);
      const data = await res.json();
      if (data.usage) setUsage(data.usage);
      if (data.limit) { setBusy(false); return; }   // the plan message replaces the button
      if (!res.ok) throw new Error(data.error);
      setImages((list) => [data, ...list].slice(0, 6));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <>
      <div className="studio">
        <form className="panel" onSubmit={generate}>
          <label htmlFor="prompt">Your prompt</label>
          <textarea id="prompt" rows="5" required minLength="5" maxLength={maxPrompt} value={form.prompt} onChange={set('prompt')} placeholder={file ? 'Wrap the car like a giant birthday present' : 'An office suddenly full of friendly animals'} />
          <p className="count">{form.prompt.length} / {maxPrompt}</p>
          <div className="chips" role="group" aria-label="Quick ideas">{examples.slice(0, 5).map(([name, icon, title, text]) => (
            <button type="button" key={name} onClick={() => setForm({ ...form, prompt: text })}><span aria-hidden="true">{icon}</span> {title}</button>
          ))}</div>
          {!file
            ? <label className="upload">Add a photo (optional)<small>JPG, PNG or WebP, under 4 MB</small><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0] ?? null)} /></label>
            : <>
              <p className="file"><span>{file.name}</span><button type="button" onClick={() => { setFile(null); setConsent(false); }}>Remove</button></p>
              <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>This is my photo or I have permission, and I agree to send it to Cloudflare.</span></label>
            </>}
          {!file && <p className="fixed">Style: {styles[0]}. Shape: {sizes[0]}.</p>}
          <div className="left"><p>{usage.used} of {usage.limit} free images used today</p><Meter used={usage.used} limit={usage.limit} /></div>
          {usage.left > 0 || busy
            ? <button className="btn" disabled={busy}>{busy ? 'Generating…' : 'Generate image'}</button>
            : <NeedPlan limit={usage.limit} />}
          <p className="error" role="status">{error}</p>
        </form>
        <figure ref={result} className="panel result" aria-busy={busy}>
          {busy ? <div className="empty loading">Making your picture…</div>
            : images[0] ? <><img src={images[0].url} alt={images[0].prompt} /><a className="btn" href={images[0].url} download="prank.jpg">Download image</a></>
              : <div className="empty">Your picture appears here</div>}
        </figure>
      </div>
      {images.length > 1 && <section><h2>Earlier images</h2><div className="mine">{images.slice(1).map((img) => <a key={img.url.slice(-40)} href={img.url} download="prank.jpg"><img src={img.url} alt={img.prompt} /></a>)}</div></section>}
    </>
  );
}
