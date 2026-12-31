import Link from 'next/link';
import config from '../config';
import Card from './ui/card';
import Faq from './ui/faq';
import Showcase from './ui/showcase';
import readyExamples from './ui/ready';
import guides from './guides/data';

const steps = [
  ['Describe it', 'Type a scene, start from an example, or add your own photo of a car, kitchen or room.'],
  ['Generate it', 'Press one button and wait a few moments for your picture.'],
  ['Send it', 'Download, drop it in the chat, enjoy the replies, then own up.'],
];
const questions = [
  ['Can I upload a photo?', 'Yes, it is optional. Add a photo of your car, kitchen or room and describe the change.'],
  ['What is not allowed?', 'Sexual content, anything involving children, real people without consent, harassment, fraud or fake evidence.'],
  ['What happens to my prompt?', 'Your prompt or uploaded photo is sent to Cloudflare to make the image.'],
];

export default function Page() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Pranks your <em>group chat</em> will talk about</h1>
          <p className="lead">Type any harmless scenario and get a picture in moments. {config.freePerDay}&nbsp;free a&nbsp;day.</p>
          <div className="actions"><Link className="btn" href="/create">Start a prank</Link><Link className="btn ghost" href="/examples">See examples</Link></div>
        </div>
        <Showcase examples={readyExamples().slice(0, 4)} />
      </section>

      <section>
        <div className="section-head"><h2>Pick one and make it yours</h2><Link href="/examples">All examples</Link></div>
        <div className="cards four">{readyExamples().slice(-4).map((e) => <Card key={e[0]} example={e} />)}</div>
      </section>

      <section>
        <h2>From idea to prank in three steps</h2>
        <ol className="steps">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section>
        <div className="section-head"><h2>Get a better reaction</h2><Link href="/guides">All guides</Link></div>
        <div className="guides">{guides.slice(0, 2).map((g) => <Link className="guide" key={g.slug} href={`/guides/${g.slug}`}><h3>{g.title}</h3><p>{g.summary}</p></Link>)}</div>
      </section>

      <section id="faq" className="split"><h2>Questions</h2><Faq items={questions} /></section>
    </>
  );
}
