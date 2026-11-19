import { ContactActions } from './actions';
import { Icon } from './icons';
import QuoteForm from './quote-form';
import { business } from './site';

export default function Contact({ showAddress = false }) {
  return <div className="contact-grid">
    <div className="contact-info">
      <p className="eyebrow">Let’s talk recovery</p>
      <h2>We’re here.<br/>Day and night.</h2>
      <p>Tell us where you are and what’s happened. We’ll discuss the pickup, destination and quote with you.</p>
      <a className="contact-phone" href={business.tel}>{business.phone}</a>
      <a className="contact-email" href={`mailto:${business.email}`}><Icon name="mail" size={19}/><span>{business.email}</span></a>
      {showAddress && <address className="contact-address"><Icon name="pin" size={19}/> East Midlands, UK</address>}
      <ContactActions/>
    </div>
    <QuoteForm/>
  </div>;
}
