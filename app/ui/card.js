import Image from 'next/image';
import Link from 'next/link';

export default function Card({ example: [name, , title, prompt] }) {
  return (
    <Link className="card" href={`/create?idea=${name}`}>
      <span className="card-photo">
        <Image src={`/samples/${name}.jpg`} alt={prompt} width={980} height={980} sizes="(max-width: 560px) 92vw, (max-width: 960px) 46vw, 360px" />
      </span>
      <span className="card-text"><b>{title}</b><span>{prompt}</span></span>
      <span className="card-go">Try this prank</span>
    </Link>
  );
}
