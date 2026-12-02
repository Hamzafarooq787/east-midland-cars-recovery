import { ownerPhotos } from '../../components/owner-photos';
import Motion from '../../components/motion';
import { PageIntro, RecoveryCta, RecoverySteps } from '../../components/page-sections';
import ServiceCards from '../../components/service-cards';

export const metadata = {
  title: 'Recovery Services',
  description: 'Car, breakdown, vehicle and accident recovery, plus car towing in the East Midlands.',
  alternates: { canonical: '/services' },
};

export default function Services() {
  return <>
    <Motion/>
    <PageIntro label="Recovery & towing" title="The right help for your vehicle." photo={ownerPhotos.rampsRear}>
      From an unexpected breakdown to a planned tow, we help you get your vehicle where it needs to be.
    </PageIntro>
    <div className="wrap section page-stack">
      <section aria-labelledby="service-list-heading" data-reveal>
        <div className="section-heading"><div><p className="eyebrow">Our services</p><h2 id="service-list-heading">How can we help?</h2></div><p>Explore collection and transport options.<br/>Get in touch to discuss your vehicle.</p></div>
        <ServiceCards/>
      </section>
      <RecoverySteps/>
      <RecoveryCta/>
    </div>
  </>;
}
