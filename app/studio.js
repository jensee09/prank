'use client';
import { useState } from 'react';
import examples from './examples';
import { CUSTOM } from './presets';

export default function Studio({ maxPrompt, sizes, styles, ready }) {
  const [form, setForm] = useState({ prompt: '', style: styles[0], size: sizes[0] });
  const [images, setImages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [consent, setConsent] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function generate(e) {
    e.preventDefault();
    setBusy(true); setError('');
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
      if (!res.ok) throw new Error(data.error);
      setImages((list) => [data, ...list].slice(0, 6));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <>
      <h2 id="ideas">Examples you can try</h2>
      <div className="ideas">{examples.map(([name, icon, title, text]) => (
        <button key={name} onClick={() => { setForm({ ...form, prompt: text }); document.getElementById('make').scrollIntoView(); }}>
          {ready.includes(name) ? <img src={`/samples/${name}.jpg`} alt={text} /> : <i>{icon}</i>}
          <span>{title}</span><b>Try this</b>
        </button>
      ))}</div>
      <h2 id="make">What do you want to prank?</h2>
      <section className="studio">
        <form onSubmit={generate}>
          {!file
            ? <label className="upload">＋ Add a photo (optional)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0] ?? null)} /></label>
            : <p>Photo: {file.name} <button type="button" onClick={() => { setFile(null); setConsent(false); }}>Remove</button></p>}
          <label>Your prompt<textarea rows="4" required minLength="5" maxLength={maxPrompt} value={form.prompt} onChange={set('prompt')} placeholder={file ? 'Cover the car in colourful sticky notes' : 'An office suddenly full of friendly animals'} /></label>
          {file
            ? <p><input type="checkbox" id="ok" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> <label htmlFor="ok" className="inline">This is my photo or I have permission, and I agree to send it to Cloudflare.</label></p>
            : <div className="fixed"><span>Style: {styles[0]}</span><span>Shape: {sizes[0]}</span></div>}
          <button id="go" disabled={busy}>{busy ? 'Generating…' : 'Generate image'}</button>
          <p id="msg" role="status">{error}</p>
        </form>
        <figure>
          {images[0] ? <><img src={images[0].url} alt={images[0].prompt} /><a id="download" href={images[0].url} download="prank.jpg">Download image</a></> : <div id="empty">Your picture appears here</div>}
        </figure>
      </section>
      {images.length > 1 && <><h2>Earlier images</h2><div className="mine">{images.slice(1).map((img) => <a key={img.url.slice(-40)} href={img.url} download="prank.jpg"><img src={img.url} alt={img.prompt} /></a>)}</div></>}
    </>
  );
}
