import Image from 'next/image';
import Link from 'next/link';
import { ContactActions } from '../components/actions';
import Contact from '../components/contact';
import { Icon } from '../components/icons';
import Motion from '../components/motion';
import { Coverage, RecoverySteps } from '../components/page-sections';
import ServiceCards from '../components/service-cards';
import Reviews from '../components/reviews';

export const metadata = { alternates: { canonical: '/' } };

const faqs = [
  ['Are you available 24/7?', 'Yes. You can get in touch for car recovery, breakdown recovery and towing at any time, including weekends.'],
  ['Which areas do you cover?', 'We cover Nottingham, Derby, Leicester and surrounding areas across the East Midlands. Send us your location so we can confirm coverage.'],
  ['Can you recover my vehicle after an accident?', 'Yes. Share your location, the condition of your vehicle and where it needs to go so we can discuss collection.'],
  ['What details should I have ready?', 'Have your pickup location, vehicle make and model, a brief description of what happened and your preferred destination ready.'],
];

export default function Home() {
  return <>
    <Motion/>
    <section className="home-hero">
      <div className="wrap home-hero-grid">
        <div className="hero-content">
          <p className="eyebrow" data-hero-motion>East Midlands recovery • 24 hours a day</p>
          <h1 data-hero-motion>Back on track.<br/><span>Day or night.</span></h1>
          <p className="hero-lead" data-hero-motion>Car recovery, breakdown help and towing across Nottingham, Derby and Leicester. One call to take the next step.</p>
          <div data-hero-motion><ContactActions/></div>
          <div className="hero-footnote" data-hero-motion><Icon name="pin" size={18}/> Nottingham · Derby · Leicester & surrounding areas</div>
        </div>
        <div className="hero-visual">
          <Image className="hero-photo" src="/images/vehicle-recovery.webp" alt="White recovery truck carrying a blue SUV through the East Midlands" fill sizes="(max-width: 760px) 100vw, 52vw" preload/>
          <div className="photo-caption"><span className="caption-icon"><Icon name="clock" size={25}/></span><div><strong>Recovery around the clock</strong><span>Call or WhatsApp, day or night</span></div></div>
        </div>
      </div>
    </section>
    <div className="trust-band">
      <ul className="wrap trust" aria-label="Service commitments">
        {[['clock', 'Available 24/7', 'Day, night & weekends'], ['pin', 'East Midlands coverage', 'Three cities & surrounding areas'], ['whatsapp', 'A simple way to get help', 'Call or send a message']].map(([icon, title, copy]) =>
          <li key={title}><Icon name={icon} size={26}/><div><strong>{title}</strong><span>{copy}</span></div></li>)}
      </ul>
    </div>

    <section className="wrap section" aria-labelledby="services-heading" data-reveal>
      <div className="section-heading"><div><p className="eyebrow">Recovery & towing</p><h2 id="services-heading">The right help<br/>for your vehicle.</h2></div><div><p>Unexpected breakdown or a planned move?<br/>Find the service you need.</p><Link href="/services" className="text-link">View all services</Link></div></div>
      <ServiceCards/>
    </section>

    <section className="about-band">
      <div className="wrap story-grid" data-reveal>
        <div className="story-photo"><Image src="/images/hero.webp" alt="Recovery technician beside a flatbed truck" fill sizes="(max-width: 760px) 100vw, 45vw"/></div>
        <div className="story-copy">
          <p className="eyebrow">Local help. Clear next steps.</p><h2>A difficult moment.<br/>A simple call.</h2>
          <p>When your vehicle can’t carry on, knowing what happens next makes a difference. We help you arrange collection and transport to your chosen destination.</p>
          <ul className="benefit-list"><li>Recovery enquiries taken day and night</li><li>Local coverage across the East Midlands</li><li>Pickup and drop-off agreed before booking</li></ul>
          <Link href="/about" className="text-link">Get to know us</Link>
        </div>
      </div>
    </section>

    <div className="wrap section"><RecoverySteps/></div>
    <div className="wrap"><Coverage/></div>
    <Reviews/>
    <section className="wrap section faq" aria-labelledby="faq-heading" data-reveal>
      <div><p className="eyebrow">Before you get in touch</p><h2 id="faq-heading">A few common<br/>questions.</h2><p>Need something else? Give us a call.</p></div>
      <div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="contact-band" aria-label="Contact and quotes"><div className="wrap" data-reveal><Contact/></div></section>
  </>;
}
