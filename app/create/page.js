import { headers } from 'next/headers';
import { getUsage } from '../../lib/usage';
import config from '../../config';
import examples from '../ui/examples-data';
import Studio from '../ui/studio';

export const metadata = { title: 'Create a prank', description: 'Describe a harmless prank, or add your own photo, and get a picture.' };

export default async function Page({ searchParams }) {
  const { idea } = await searchParams;
  const start = examples.find(([name]) => name === idea);
  return (
    <>
      <div className="page-head"><h1>What do you want <em>to prank?</em></h1><p className="lead">Describe the scene, or add a photo and say what should change.</p></div>
      <Studio usage={getUsage(await headers())} key={start?.[0] ?? 'blank'} start={start?.[3] ?? ''} maxPrompt={config.maxPrompt} sizes={Object.keys(config.sizes)} styles={Object.keys(config.styles)} />
    </>
  );
}
