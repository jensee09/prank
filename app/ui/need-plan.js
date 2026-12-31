import Link from 'next/link';

export default function NeedPlan({ limit }) {
  return (
    <div className="need-plan" role="alert">
      <b>Get a plan first to make more</b>
      <p>You have used all {limit} free images for today. Choose a plan, or come back when your free images reset at 5:30 am India time.</p>
      <Link className="btn" href="/pricing">See plans</Link>
    </div>
  );
}
