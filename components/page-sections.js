import Image from 'next/image';
import { ContactActions } from './actions';
import { Icon } from './icons';

export function PageIntro({ label, title, children, image = 'vehicle-recovery', imageAlt = 'Vehicle secured on a recovery truck in the East Midlands' }) {
  return <section className="page-intro">
    <div className="wrap intro-grid">
      <div>
        <p className="eyebrow" data-hero-motion>{label}</p>
        <h1 data-hero-motion>{title}</h1>
        <p className="page-lead" data-hero-motion>{children}</p>
      </div>
      <div className="intro-image">
        <Image src={`/images/${image}.webp`} alt={imageAlt} fill sizes="(max-width: 760px) 100vw, 40vw" preload/>
      </div>
    </div>
  </section>;
}

export function Coverage() {
  return <section className="coverage" aria-labelledby="coverage-title" data-reveal>
    <div className="coverage-copy">
      <p className="eyebrow">Our local area</p>
      <h2 id="coverage-title">Across the<br/>East Midlands.</h2>
      <p>From city streets to surrounding towns, we help drivers in Nottingham, Derby, Leicester and nearby areas.</p>
      <ul className="coverage-cities">{['Nottingham', 'Derby', 'Leicester'].map(city => <li key={city}><Icon name="pin" size={18}/>{city}</li>)}</ul>
      <p className="coverage-note">Send your postcode or a map pin to check pickup availability.</p>
    </div>
    <iframe
      className="area-map"
      src="https://www.google.com/maps?q=East+Midlands,+UK&output=embed"
      title="Google Maps showing our East Midlands recovery service area"
      loading="lazy"
    />
  </section>;
}

export function RecoveryCta({ title = 'Let’s get your vehicle moving.' }) {
  return <section className="page-cta" data-reveal>
    <div><p className="eyebrow">Here when you need us</p><h2>{title}</h2><p>Share your location and vehicle details. We’ll help you work out the next step.</p></div>
    <ContactActions/>
  </section>;
}

export function RecoverySteps() {
  return <section className="process-section" data-reveal>
    <div className="section-heading"><div><p className="eyebrow">A straightforward process</p><h2>From roadside to destination.</h2></div><p>Three things to help us plan your recovery.</p></div>
    <div className="process-grid">
      {[['pin', 'Share your location', 'Send your postcode, road name or map pin so we know where to collect.'],
        ['truck', 'Tell us about the vehicle', 'Let us know the make, model and condition, along with any access restrictions.'],
        ['phone', 'Agree the next step', 'We’ll discuss availability, the quote and your chosen drop-off before booking.']].map(([icon, title, copy]) =>
        <div className="process-item" key={title}><span className="icon-tile"><Icon name={icon} size={26}/></span><h3>{title}</h3><p>{copy}</p></div>)}
    </div>
  </section>;
}
