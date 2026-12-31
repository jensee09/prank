import './globals.css';
import config from '../config';

export const metadata = { title: `${config.siteName} | AI prank image generator` };

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
