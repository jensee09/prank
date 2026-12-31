'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Home page picture viewer: tap a small picture to see it large with its prompt.
export default function Showcase({ examples }) {
  const [active, setActive] = useState(0);
  const [name, , title, prompt] = examples[active];
  return (
    <div className="show">
      <div className="show-main">
        <Image key={name} src={`/samples/${name}.jpg`} alt={prompt} width={980} height={980} sizes="(max-width: 960px) 90vw, 460px" preload={active === 0} />
      </div>
      <div className="show-thumbs" role="group" aria-label="Choose a picture">{examples.map(([id, , label], i) => (
        <button key={id} aria-label={label} aria-pressed={i === active} onClick={() => setActive(i)}>
          <Image src={`/samples/${id}.jpg`} alt="" width={980} height={980} sizes="110px" />
        </button>
      ))}</div>
      <div className="show-text">
        <div aria-live="polite"><b>{title}</b><p>{prompt}</p></div>
        <Link className="btn ghost small" href={`/create?idea=${name}`} aria-label={`Try this prank: ${title}`}>Try this</Link>
      </div>
    </div>
  );
}
