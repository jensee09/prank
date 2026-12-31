import Link from 'next/link';
import config from '../../config';
import Faq from '../ui/faq';

export const metadata = { title: 'Pricing', description: `Start with ${config.freePerDay} free images a day. Credit packs are coming soon.` };

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function Page() {
  const { packs, freePerDay } = config;
  const questions = [
    ['Can I buy a pack today?', `Not yet. Packs are coming soon. Until then you can make up to ${freePerDay} images a day for free.`],
    ['Does a failed image use up my free images?', 'No. If the picture could not be made, it is not counted.'],
    ['Do images have a watermark?', `Yes. The ${config.siteName} logo is placed on the lower part of every image.`],
    ['When do my free images reset?', 'Every day at midnight UTC, which is 5:30 am in India.'],
  ];
  return (
    <>
      <div className="page-head"><h1>Start free, <em>top up later</em></h1><p className="lead">Make {freePerDay} images a day at no cost. Credit packs are on the way for bigger plans.</p></div>
      <div className="free"><div><h2>Free</h2><p>{freePerDay} images every day. No account needed.</p></div><Link className="btn" href="/create">Start a prank</Link></div>
      <div className="packs">{packs.map(([name, price, count], i) => (
        <section key={name} className={i === 1 ? 'pack best' : 'pack'}>
          <h2>{name}</h2>
          <p className="price">{rupees(price)}</p>
          <p><b>{count} images</b><br />About {rupees(Math.round(price / count))} each</p>
          <button className="btn ghost" disabled>Coming soon</button>
        </section>
      ))}</div>
      <section className="split"><h2>Pricing questions</h2><Faq items={questions} /></section>
    </>
  );
}
