'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './logo';

const links = [['/examples', 'Examples'], ['/guides', 'Guides'], ['/pricing', 'Pricing'], ['/dashboard', 'Dashboard']];

export default function Header({ name }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  return (
    <header className="top" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="wrap top-row">
        <Link href="/" className="home" onClick={close}><Logo name={name} /></Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
        <nav id="nav" aria-label="Main" data-open={open}>
          {links.map(([href, text]) => <Link key={href} href={href} onClick={close} aria-current={path.startsWith(href) ? 'page' : undefined}>{text}</Link>)}
          <Link href="/create" className="btn small" onClick={close}>Start a prank</Link>
        </nav>
      </div>
    </header>
  );
}
