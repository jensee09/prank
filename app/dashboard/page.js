import Link from 'next/link';
import { headers } from 'next/headers';
import { getUsage } from '../../lib/usage';
import Meter from '../ui/meter';
import NeedPlan from '../ui/need-plan';

export const metadata = { title: 'Dashboard', description: 'See how many images you have made and how many free ones are left today.' };

export default async function Page() {
  const usage = getUsage(await headers());
  const { used, limit, left, all } = usage;
  return (
    <>
      <div className="page-head"><h1>Your <em>dashboard</em></h1><p className="lead">See what you have made and how many free images are left today.</p></div>
      <div className="dash">
        <div className="panel dash-main">
          <h2>Free images today</h2>
          <p className="dash-big">{used} <span>of {limit} used</span></p>
          <Meter used={used} limit={limit} />
          {left > 0
            ? <><p className="soft">{left} left. They reset every day at 5:30 am India time.</p><Link className="btn" href="/create">Create an image</Link></>
            : <NeedPlan limit={limit} />}
        </div>
        <div className="panel"><h2>Images made in total</h2><p className="dash-big">{all}</p><p className="soft">Counted since the dashboard was added.</p></div>
        <div className="panel"><h2>Your plan</h2><p className="dash-big">Free</p><p className="soft">{limit} images a day. <Link href="/pricing">See plans</Link></p></div>
      </div>
    </>
  );
}
