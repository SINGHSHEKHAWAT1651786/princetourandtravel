const image = (name) => `${import.meta.env.BASE_URL}images/prince/${name}`;

export const sourceDestinations = [
  {
    name: 'Rajasthan',
    label: 'The Land of Royals',
    image: image('rajasthan-destination.jpg'),
    highlights: ['Royal Forts', 'Palaces', 'Thar Desert', 'Heritage', 'Culture', 'Desert Safari'],
    description: "Rajasthan is famous for its magnificent forts, grand palaces, colorful bazaars, traditional villages and rich royal heritage. Explore Jaipur, Udaipur, Jodhpur and Jaisalmer through history, culture, desert landscapes and warm Rajasthani hospitality.",
  },
  {
    name: 'Uttar Pradesh',
    label: 'Heritage & Spirituality',
    image: image('uttar-pradesh-tour.jpg'),
    highlights: ['Taj Mahal', 'Varanasi', 'Ayodhya', 'Vrindavan', 'Agra Fort', 'Ganga Ghats'],
    description: "From the timeless beauty of the Taj Mahal and Agra Fort to Varanasi's sacred ghats, Uttar Pradesh brings together history, spirituality, architecture and cultural traditions.",
  },
  {
    name: 'Uttarakhand',
    label: 'Mountains & Spirituality',
    image: image('uttarakhand-tour.jpg'),
    highlights: ['Nainital', 'Mussoorie', 'Rishikesh', 'Haridwar', 'Himalayas', 'Adventure'],
    description: 'Discover snow-covered mountains, peaceful valleys, sacred temples, flowing rivers and green landscapes. Visit Nainital, Mussoorie, Rishikesh and Haridwar, or enjoy trekking, rafting and camping.',
  },
  {
    name: 'Himachal Pradesh',
    label: 'Himalayan Escape',
    image: image('himachal-pradesh.png'),
    highlights: ['Shimla', 'Manali', 'Dharamshala', 'Spiti Valley', 'Snow Views', 'Mountain Trips'],
    description: 'Explore snow-covered peaks, green valleys, pine forests, peaceful villages and charming hill stations. Himachal offers scenic road trips, nature walks, snow activities and adventure experiences.',
  },
  {
    name: 'Madhya Pradesh',
    label: 'History & Wildlife',
    image: image('madhya-pradesh.png'),
    highlights: ['Khajuraho', 'Orchha', 'Gwalior', 'Wildlife', 'Historic Sites', 'Safari'],
    description: 'Discover ancient monuments, historic cities, temples, forests and wildlife. Explore Khajuraho, Orchha and Gwalior, or visit national parks and safari destinations.',
  },
  {
    name: 'Delhi',
    label: 'Capital of India',
    image: image('delhi-tour.jpg'),
    highlights: ['India Gate', 'Red Fort', 'Qutub Minar', 'Old Delhi', "Humayun's Tomb", 'City Tour'],
    description: "Explore India's vibrant capital, where historic monuments, grand markets, cultural landmarks and modern city life meet. Delhi is also a convenient starting point for North India tours.",
  },
  {
    name: 'Kerala',
    label: "God's Own Country",
    image: image('kerala-tour.jpg'),
    highlights: ['Alleppey', 'Munnar', 'Kovalam', 'Backwaters', 'Houseboat', 'Tea Gardens'],
    description: 'Relax among peaceful backwaters, lush greenery, palm-lined landscapes, beaches and hill stations. Enjoy a houseboat in Alleppey, tea plantations in Munnar and the coast at Kovalam or Varkala.',
  },
  {
    name: 'Goa',
    label: 'Beaches & Sunsets',
    image: image('goa-tour.jpg'),
    highlights: ['Baga Beach', 'Calangute', 'South Goa', 'Beaches', 'Sunsets', 'Water Activities'],
    description: 'Enjoy Goa’s beautiful coastline, golden sunsets, Portuguese heritage, colorful markets and relaxed holiday atmosphere, with beach time, sightseeing, local food and culture.',
  },
];

export const sourceExperiences = [
  {
    title: 'Forts & Palaces',
    label: 'Royal Heritage',
    image: image('jaipur.jpg'),
    description: "Explore magnificent forts, grand palaces, ancient havelis and architectural masterpieces. Discover the stories of Maharajas, royal families and centuries of history.",
  },
  {
    title: 'Desert & Dunes',
    label: 'Desert Adventure',
    image: image('desert-dunes.jpg'),
    description: "Experience camel safaris, golden sunsets, desert camps and folk performances. Spend an evening beneath the stars in the Thar Desert.",
  },
  {
    title: 'Local Culture',
    label: 'Culture & Traditions',
    image: image('culture-experience.jpg'),
    description: 'Meet the colorful soul of Rajasthan through traditional music, folk dances, local markets, village visits and cultural performances.',
  },
  {
    title: 'Culinary Journey',
    label: 'Authentic Flavours',
    image: image('food-experience.jpg'),
    description: 'Taste traditional Rajasthani dishes, explore local food markets and enjoy dining inspired by royal kitchens.',
  },
  {
    title: 'Lakes & Sunsets',
    label: 'Romantic Escapes',
    image: image('udaipur-lakes-experience.jpg'),
    description: 'Enjoy peaceful moments beside Udaipur’s lakes, romantic sunset views and thoughtfully planned experiences for couples.',
  },
  {
    title: 'Village Experiences',
    label: 'Authentic Rajasthan',
    image: image('indian-culture.jpg'),
    description: 'Visit traditional villages, meet local communities and discover handicrafts, traditions and everyday life beyond famous attractions.',
  },
];

export const rentalVehicles = [
  { group: 'SUV Cars', name: 'Toyota Innova Crysta', image: image('car-innova-crysta.jpg'), seats: '7', engine: '2755 CC', tag: 'Premium SUV' },
  { group: 'SUV Cars', name: 'Mahindra XUV', image: image('car-mahindra-xuv.jpg'), seats: '7', engine: '2179 CC', tag: 'Compact SUV' },
  { group: 'SUV Cars', name: 'Maruti S Cross', image: image('car-maruti-s-cross.jpg'), seats: '5', engine: '1248 CC' },
  { group: 'SUV Cars', name: 'Renault Duster', image: image('car-renault-duster.jpg'), seats: '5', engine: '1498 CC' },
  { group: 'SUV Cars', name: 'Mahindra Scorpio', image: image('car-mahindra-scorpio.jpg'), seats: '7', engine: '2609 CC' },
  { group: 'Standard Cars', name: 'Ford Aspire', image: image('car-ford-aspire.jpg'), seats: '5', engine: '1499 CC' },
  { group: 'Standard Cars', name: 'Ford Ecosport', image: image('car-ford-ecosport.jpg'), seats: '5', engine: '999 CC' },
  { group: 'Standard Cars', name: 'Maruti Suzuki Dzire', image: image('car-swift-dzire.jpg'), seats: '5', engine: '1248 CC' },
  { group: 'Luxury Cars', name: 'Toyota Corolla Altis', image: image('car-corolla-altis.jpg'), seats: '5', engine: '1798 CC', tag: 'Luxury' },
  { group: 'Luxury Cars', name: 'Honda City', image: image('car-honda-city.jpg'), seats: '5', engine: '1498 CC' },
  { group: 'Van', name: 'Force Tempo Traveller', image: image('car-tempo-traveller.jpg'), seats: '12 + driver', engine: '2596 CC', tag: 'Group Travel' },
  { group: 'Van', name: 'Tata Winger', image: image('car-tata-winger.jpg'), seats: '8+', engine: '1948 CC' },
  { group: 'Luxury Coach', name: 'Luxury Coach', image: image('car-luxury-coach.jpg'), seats: 'Group tour', engine: 'Premium comfort', tag: 'Premium Coach' },
];

export const galleryItems = [
  { category: 'Architecture', title: 'Resort Exterior View', image: image('gallery-resort.jpg') },
  { category: 'Accommodation', title: 'Superior King Room', image: image('gallery-room.jpg') },
  { category: 'Dining', title: 'The Royal Kitchen', image: image('gallery-dining.jpg') },
  { category: 'Facilities', title: 'Infinity Poolside', image: image('gallery-pool.jpg') },
  { category: 'Ambiance', title: 'Aesthetic Resort Lobby', image: image('gallery-lobby.jpg') },
];

export const aboutStory = [
  'Prince Tour & Travels was created with a simple vision — to make every journey more meaningful, comfortable and memorable. Rajasthan is a land of magnificent forts, grand palaces, colourful markets, desert landscapes and timeless traditions, and we believe the best way to experience it is through carefully planned travel.',
  "From the royal streets of Jaipur and the magnificent blue lanes of Jodhpur to the golden landscapes of Jaisalmer and the peaceful lakes of Udaipur, our journeys are designed to help travellers experience the true character of every destination.",
  'Our team focuses on personalised service, dependable transportation, comfortable stays and well-organised itineraries. Whether you are planning a family holiday, romantic escape, cultural journey, luxury vacation or corporate trip, we work to make your travel experience smooth from beginning to end.',
];

export const aboutValues = [
  ['Personalised Experiences', 'Flexible journeys built around individual interests, schedules, comfort preferences and travel goals.'],
  ['Genuine Hospitality', 'Warm hospitality is an important part of Indian travel; we want every guest to feel welcomed and cared for.'],
  ['Reliable Service', 'Dependable arrangements and professional travel assistance, from transportation to itinerary coordination.'],
  ['Local Knowledge', 'Discover heritage, culture, food, traditions and experiences beyond the usual tourist routes.'],
  ['Comfort & Convenience', 'Travel arrangements carefully coordinated to make each journey comfortable and enjoyable.'],
  ['Memorable Journeys', 'Travel experiences that become beautiful memories long after the journey has ended.'],
];
