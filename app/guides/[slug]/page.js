import Link from 'next/link';
import guides from '../data';

export const dynamicParams = false;   // unknown guides show the 404 page
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  return { title: guide?.title, description: guide?.summary };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const at = guides.findIndex((g) => g.slug === slug);
  const guide = guides[at];
  const next = guides[(at + 1) % guides.length];
  return (
    <article className="article">
      <Link className="back" href="/guides">All guides</Link>
      <h1>{guide.title}</h1>
      <p className="lead">{guide.summary}</p>
      {guide.sections.map(([title, ...text]) => <section key={title}><h2>{title}</h2>{text.map((p) => <p key={p}>{p}</p>)}</section>)}
      <div className="actions"><Link className="btn" href="/create">Start a prank</Link><Link className="btn ghost" href={`/guides/${next.slug}`}>Next: {next.title}</Link></div>
    </article>
  );
}
