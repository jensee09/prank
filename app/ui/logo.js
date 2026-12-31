import { WORD, WORD_BOX, CAMERA, FACE } from './logo-art';

export default function Logo({ name }) {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
        <defs><linearGradient id="brand" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff9ed2" /><stop offset="1" stopColor="#8eeaf7" /></linearGradient></defs>
        <path d={CAMERA} fill="url(#brand)" />
        <circle cx="32" cy="37" r="14" fill="#14101f" />
        <path d={FACE} fill="none" stroke="#fff" strokeWidth="3.200" strokeLinecap="round" />
      </svg>
      <svg className="logo-word" viewBox={`0 0 ${WORD_BOX.join(' ')}`} role="img" aria-label={name}>
        <path d={WORD} fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
