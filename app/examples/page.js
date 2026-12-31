import Card from '../ui/card';
import readyExamples from '../ui/ready';

export const metadata = { title: 'Prank examples', description: 'Harmless AI prank pictures you can copy, change and make your own.' };

export default function Page() {
  return (
    <>
      <div className="page-head"><h1>Prank <em>examples</em></h1><p className="lead">Choose a picture you like. Its prompt opens ready to edit, so you can make it your own.</p></div>
      <div className="cards">{readyExamples().map((e) => <Card key={e[0]} example={e} />)}</div>
    </>
  );
}
