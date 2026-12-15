/**
 * Global business settings. Replace every value here with your own
 * before launch. Every component reads from this file, so you only
 * change contact details in one place.
 */
export const site = {
  brand: 'Prince Tour & Travels',
  shortBrand: 'Prince',
  tagline: 'Curated journeys across Rajasthan and incredible India.',
  city: 'Jaipur',
  state: 'Rajasthan',
  postalCode: '302044',
  phone: '918769425277',
  phoneDisplay: '+91 87694 25277',
  email: 'princetourandtravels70@gmail.com',
  address: 'NARSINGH VIHAR, PLOT NO 171, Kalwar Rd, Hari Om Nagar, JHOTWARA, Jaipur, Hathoj, Rajasthan 302044',
  mapEmbed:
    'https://www.google.com/maps?q=NARSINGH%20VIHAR%2C%20PLOT%20NO%20171%2C%20Kalwar%20Rd%2C%20Hari%20Om%20Nagar%2C%20JHOTWARA%2C%20Jaipur%2C%20Hathoj%2C%20Rajasthan%20302044&output=embed',
  mapLink: 'https://maps.google.com/?q=NARSINGH%20VIHAR%2C%20PLOT%20NO%20171%2C%20Kalwar%20Rd%2C%20Hari%20Om%20Nagar%2C%20JHOTWARA%2C%20Jaipur%2C%20Hathoj%2C%20Rajasthan%20302044',
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM; Sunday by appointment',
  founded: 2010,
  stats: [
    { value: 100, suffix: '+', label: 'Happy travellers' },
    { value: 6, suffix: '+', label: 'Destinations' },
    { value: 15, suffix: '+', label: 'Years experience' },
  ],
  // Tariff rules applied to every vehicle unless a vehicle overrides them.
  tariff: {
    minKmPerDay: 300,
    driverAllowancePerDay: 500,
    nightChargePerNight: 300,
    exclusions: ['Tolls', 'Parking', 'State entry tax'],
  },
};

export const telLink = `tel:+${site.phone}`;
