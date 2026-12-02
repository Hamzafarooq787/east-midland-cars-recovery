import Link from 'next/link';
import Header, { Brand } from '../components/header';
import { FloatingActions } from '../components/actions';
import { business, nav, services, SITE_URL, areaServed, coverageText } from '../components/site';
import './globals.css';

const socialImage = new URL('/images/og-image.jpg', SITE_URL).href;

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutomotiveBusiness',
  '@id': `${SITE_URL}/#business`,
  name: business.name,
  url: SITE_URL,
  telephone: business.tel.slice(4),
  email: business.email,
  areaServed,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: '24/7 Car Recovery in the East Midlands', template: '%s | East Midland Cars Recovery' },
  description: '24/7 car recovery, breakdown assistance and towing in Nottingham, Derby, Leicester and surrounding areas.',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: business.name,
    images: [{
      url: socialImage,
      width: 1200,
      height: 630,
      alt: '24/7 Car Recovery & Breakdown Across the East Midlands',
    }],
  },
  twitter: { card: 'summary_large_image', images: [socialImage] },
  robots: { index: false, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="en-GB"><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(businessSchema).replace(/</g, '\u003c'),
    }}/>
    <Header/>
    <main id="main">{children}</main>
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Brand/>
          <p>Car recovery, breakdown help and towing.<br/>Across the East Midlands, around the clock.</p>
        </div>
        <nav aria-label="Footer menu"><h2>Explore</h2>{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <nav aria-label="Recovery services"><h2>Our services</h2>{services.map(({ name, slug }) => <Link key={slug} href={`/services/${slug}`}>{name}</Link>)}</nav>
        <div className="footer-contact"><h2>Here 24/7</h2><a href={business.tel}>{business.phone}</a><a href={business.whatsapp}>Chat on WhatsApp</a><p>{coverageText}</p></div>
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} East Midland Cars Recovery.</p>
        <div className="credit">Designed With <span aria-label="love">♥</span> by <a href="https://linkedo.co.uk/" target="_blank" rel="nofollow noopener noreferrer">Linkedo</a></div>
      </div>
    </footer>
    <FloatingActions/>
  </body></html>;
}
