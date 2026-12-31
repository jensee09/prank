import Link from 'next/link';
import guides from './data';

export const metadata = { title: 'Prank guides', description: 'Short guides to better prompts, kinder pranks and a good reveal.' };

export default function Page() {
  return (
    <>
      <div className="page-head"><h1>Prank <em>guides</em></h1><p className="lead">Short reads on better prompts, kinder jokes and a good reveal.</p></div>
      <div className="guides">{guides.map((g) => <Link className="guide" key={g.slug} href={`/guides/${g.slug}`}><h2>{g.title}</h2><p>{g.summary}</p></Link>)}</div>
    </>
  );
}
