import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './icons';
import { services } from './site';

export default function ServiceCards() {
  return <ul className="service-grid">
    {services.map(({ name, slug, text }) => <li id={slug} key={slug}>
      <Link href={`/services/${slug}`} className="service-card">
        <div className="service-image">
          <Image src={`/images/${slug}.webp`} alt={`${name} in the East Midlands`} width={508} height={508} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"/>
        </div>
        <div className="service-copy">
          <h3>{name}</h3><p>{text}</p><span className="service-more">Explore service</span>
        </div>
      </Link>
    </li>)}
    <li className="service-help">
      <span className="icon-tile"><Icon name="phone" size={27}/></span>
      <h3>Not sure what you need?</h3>
      <p>Tell us what’s happened. We’ll help you work out the next step for your vehicle.</p>
      <Link href="/contact" className="text-link">Talk to us</Link>
    </li>
  </ul>;
}
