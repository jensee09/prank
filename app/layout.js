import './globals.css';
import Link from 'next/link';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import config from '../config';
import Header from './ui/header';
import Logo from './ui/logo';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--display' });
const text = Figtree({ subsets: ['latin'], variable: '--text' });

export const metadata = {
  title: { default: `${config.siteName} | AI prank image generator`, template: `%s | ${config.siteName}` },
  description: 'Describe a harmless prank and get a picture to send to your group chat. Works in any browser.',
};
export const viewport = { themeColor: '#100c1a' };

export default function Layout({ children }) {
  const { siteName } = config;
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} data-scroll-behavior="smooth">
      <body>
        <Header name={siteName} />
        <main className="wrap">{children}</main>
        <footer className="bottom">
          <div className="wrap bottom-row">
            <div><Logo name={siteName} /><p>Images are fictional and AI-generated. Do not use them to deceive or harm anyone.</p></div>
            <nav aria-label="Footer">
              <Link href="/create">Create</Link><Link href="/examples">Examples</Link><Link href="/guides">Guides</Link><Link href="/pricing">Pricing</Link><Link href="/dashboard">Dashboard</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
