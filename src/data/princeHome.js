const image = (name) => `${import.meta.env.BASE_URL}images/prince/${name}`;

export const homeSlides = [
  {
    image: image('royal-rajasthan.jpg'),
    eyebrow: 'Experience royal Rajasthan',
    title: 'Discover the Royal Soul of Rajasthan',
    description: 'Explore majestic forts, magnificent palaces, vibrant culture and unforgettable journeys with Prince Tour & Travels.',
    action: 'Explore destinations',
    href: '/destinations',
  },
  {
    image: image('desert-dunes.jpg'),
    eyebrow: 'Journey through the Golden City',
    title: 'Into the Golden Sands of Jaisalmer',
    description: "Experience desert adventures, golden forts, traditional villages, luxury camps and the magic of Rajasthan's Thar Desert.",
    action: 'View journeys',
    href: '/rajasthan-tour-packages/jaisalmer-desert-experience',
  },
  {
    image: image('india-heritage.jpg'),
    eyebrow: 'Curated private journeys',
    title: 'Travel Beyond Ordinary Experiences',
    description: "From Rajasthan's royal heritage to India's timeless wonders, discover beautifully crafted journeys designed around you.",
    action: 'Plan your journey',
    href: '/booking-now',
  },
];

export const destinations = [
  { name: 'Rajasthan', label: 'The land of royals', details: 'Royal Palaces · Forts · Culture', image: image('rajasthan.png') },
  { name: 'Uttar Pradesh', label: 'Land of heritage', details: 'Taj Mahal · Temples · Heritage', image: image('uttar-pradesh.png') },
  { name: 'Uttarakhand', label: 'Land of mountains', details: 'Mountains · Temples · Nature', image: image('uttarakhand.png') },
  { name: 'Himachal Pradesh', label: 'Paradise of hills', details: 'Hills · Valleys · Adventure', image: image('himachal-pradesh.png') },
  { name: 'Delhi', label: 'Heart of India', details: 'History · Monuments · Modern Life', image: image('delhi.png') },
  { name: 'Madhya Pradesh', label: 'Heart of India', details: 'Wildlife · Heritage · Temples', image: image('madhya-pradesh.png') },
];

export const curatedJourneys = [
  {
    label: 'Signature journey',
    title: 'Golden Triangle With Rajasthan',
    description: "Combine Delhi, Agra and Jaipur with Rajasthan's royal forts, palaces, colourful markets and cultural experiences.",
    image: image('royal-rajasthan.jpg'),
    slug: 'golden-triangle-with-rajasthan',
  },
  {
    label: 'Desert escape',
    title: 'Jaisalmer Desert Experience',
    description: 'Explore the golden city and enjoy a camel safari, desert sunset, folk performances and a traditional camp stay.',
    image: image('desert-camp.jpg'),
    slug: 'jaisalmer-desert-experience',
  },
  {
    label: 'Luxury escape',
    title: 'Luxury Rajasthan Journey',
    description: 'Private travel, handpicked stays, premium vehicles and personalised experiences designed around you.',
    image: image('luxury-rajasthan.webp'),
    slug: 'luxury-rajasthan-journey',
  },
  {
    label: 'Family holiday',
    title: 'Rajasthan Family Holiday',
    description: 'Enjoy a comfortable family vacation with carefully planned sightseeing, cultural attractions and flexible travel.',
    image: image('rajasthan-family.webp'),
    slug: 'rajasthan-family-holiday',
  },
  {
    label: 'Heritage tour',
    title: 'Rajasthan Heritage Tour',
    description: 'Discover the royal heritage of Jaipur, Jodhpur, Udaipur and Jaisalmer on a private Rajasthan journey.',
    image: image('jodhpur-tour.jpg'),
    slug: 'rajasthan-heritage-tour',
  },
  {
    label: 'Romantic escape',
    title: 'Udaipur Romantic Escape',
    description: 'Discover Udaipur’s lakes, royal palaces, sunset views and memorable experiences designed for couples.',
    image: image('udaipur-lake-pichola.jpg'),
    slug: 'udaipur-romantic-escape',
  },
];

export const travelServices = [
  { label: 'Private transport', title: 'Luxury Car Rental', description: 'Travel comfortably with premium cars, reliable vehicles and flexible rental options.', href: '/car-rental' },
  { label: 'Personalised travel', title: 'Chauffeur Driven Cars', description: 'Enjoy a stress-free journey with professional chauffeurs and comfortable private vehicles.', href: '/car-rental' },
  { label: 'Arrival & departure', title: 'Airport Transfers', description: 'Smooth and timely airport transfers with comfortable vehicles and professional service.', href: '/car-rental' },
  { label: 'Handpicked stays', title: 'Tour Book Now', description: 'Stay at carefully selected hotels and resorts chosen for comfort, location and hospitality.', href: '/booking-now' },
  { label: 'Discover more', title: 'Private Sightseeing', description: 'Explore destinations at your own pace with private sightseeing and personalised itineraries.', href: '/destinations' },
  { label: 'Business travel', title: 'Corporate Travel', description: 'Professional travel solutions for meetings, business trips, events and corporate groups.', href: '/contact-us' },
];

export const travellerStories = [
  {
    name: 'Rahul Kumar',
    location: 'New Delhi, India',
    trip: 'Rajasthan Tour',
    quote: 'Our Rajasthan trip was beautifully planned from start to finish. The hotels, sightseeing and driver service were excellent. Everything felt comfortable and perfectly organised.',
  },
  {
    name: 'Sarah Miller',
    location: 'United Kingdom',
    trip: 'Family Holiday',
    quote: 'We had an amazing family holiday covering Jaipur, Jodhpur and Jaisalmer. The team was very helpful and responsive throughout the trip. Highly recommended.',
  },
  {
    name: 'David Laurent',
    location: 'France',
    trip: 'Luxury Rajasthan Tour',
    quote: 'A wonderful experience with a very professional team. We loved the royal atmosphere, local culture and desert experience. Prince Tour & Travels made our Rajasthan journey unforgettable.',
  },
];

export const experiences = [
  { label: 'Adventure', title: 'Desert Adventures', description: 'Discover golden dunes, desert sunsets, camel rides and magical evenings under the stars.', image: image('desert-dunes.jpg') },
  { label: 'Culture', title: 'Cultural Experiences', description: 'Meet local communities, enjoy folk performances and discover the authentic spirit of Rajasthan.', image: image('rajasthan-culture.jpg') },
  { label: 'Romance', title: 'Romantic Getaways', description: 'Create beautiful memories with private escapes, scenic stays and intimate experiences.', image: image('romantic-getaway.jpg') },
  { label: 'Food & flavours', title: 'Culinary Journeys', description: "Taste authentic Indian flavours and discover the traditions behind Rajasthan's royal cuisine.", image: image('culinary-journey.jpg') },
];

export const travelGallery = [
  { label: 'Royal heritage', title: 'Where Every Wall Tells A Story', location: 'Rajasthan · India', image: image('royal-rajasthan.jpg') },
  { label: 'Jaipur', title: 'The Pink City', image: image('jaipur.jpg') },
  { label: 'Udaipur', title: 'City Of Lakes', image: image('udaipur.jpg') },
  { label: 'Jaisalmer', title: 'Golden Horizons', image: image('jaisalmer-city.jpg') },
  { label: 'Culture', title: 'Living Traditions', image: image('indian-culture.jpg') },
];
