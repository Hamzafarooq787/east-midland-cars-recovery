export const SITE_URL = 'https://east-midland-cars-recovery-lq16.vercel.app';

export const coverageText = 'We cover Leicester, Derby and Nottingham, including the M1, M69, A47 and A46.';

export const areaServed = [
  ...['Leicester', 'Derby', 'Nottingham'].map((name) => ({ '@type': 'City', name })),
  ...['M1', 'M69', 'A47', 'A46'].map((name) => ({ '@type': 'Place', name })),
];

export const business = {
  name: 'East Midland Cars Recovery and Breakdown 24/7',
  phone: '07432 845849',
  tel: 'tel:+447432845849',
  whatsapp: 'https://wa.me/447432845849',
  email: 'info@eastmidlandcarsrecovery.co.uk',
  url: SITE_URL,
};

export const services = [
  { name: 'Car Recovery', slug: 'car-recovery', text: 'Recovery for cars that can no longer be driven.' },
  { name: 'Breakdown Recovery', slug: 'breakdown-recovery', text: 'Roadside recovery when a fault leaves you stuck.' },
  { name: 'Vehicle Recovery', slug: 'vehicle-recovery', text: 'Tell us about your vehicle and where it needs to go.' },
  { name: 'Accident Recovery', slug: 'accident-recovery', text: 'Vehicle collection after a road traffic accident.' },
  { name: 'Car Towing', slug: 'car-towing', text: 'Transport to your garage or chosen destination.' },
];

export const nav = [
  ['Home', '/'], ['Services', '/services'], ['About', '/about'], ['Contact', '/contact'],
];
