import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import LandscapeRoundedIcon from '@mui/icons-material/LandscapeRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import { Link as RouterLink } from 'react-router-dom';
import SourceHero from '../components/SourceHero';
import SectionHeading from '../components/SectionHeading';
import { sourceTours } from '../data/sourceTours';
import { site, telLink } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

const RajasthanCities = [
  { title: 'Jaipur', label: 'The Pink City', image: `${import.meta.env.BASE_URL}images/prince/jaipur.jpg`, text: 'Discover magnificent forts, royal palaces, colorful bazaars and the rich heritage of Rajasthan’s capital.' },
  { title: 'Udaipur', label: 'City of Lakes', image: `${import.meta.env.BASE_URL}images/prince/udaipur.jpg`, text: 'Enjoy romantic lakes, elegant palaces and breathtaking views in one of Rajasthan’s most beautiful cities.' },
  { title: 'Jodhpur', label: 'The Blue City', image: `${import.meta.env.BASE_URL}images/prince/jodhpur-tour.jpg`, text: 'Visit Mehrangarh Fort and experience the unique blue-painted streets of the historic city.' },
  { title: 'Jaisalmer', label: 'The Golden City', image: `${import.meta.env.BASE_URL}images/prince/jaisalmer-city.jpg`, text: 'Experience golden architecture, desert adventures, camel safaris and the Thar Desert.' },
  { title: 'Pushkar', label: 'Spiritual Rajasthan', image: `${import.meta.env.BASE_URL}images/places/pushkar-ghats.jpg`, text: 'Explore sacred temples, colorful markets and the peaceful atmosphere around Pushkar Lake.' },
  { title: 'Mount Abu', label: 'Hill Station Escape', image: `${import.meta.env.BASE_URL}images/places/himalaya.jpg`, text: 'Enjoy peaceful hills, scenic viewpoints and a refreshing side of Rajasthan.' },
];
const packageTours = [...sourceTours].sort((first, second) => first.listing.order - second.listing.order);
const experienceHighlights = [
  [AccountBalanceRoundedIcon, 'Royal Heritage', 'Walk through magnificent forts, palaces and historic neighborhoods.'],
  [LandscapeRoundedIcon, 'Desert Safari', 'Experience camel rides, sunset views and traditional desert evenings.'],
  [GroupsRoundedIcon, 'Local Culture', 'Discover folk music, traditional dance, handicrafts and colorful markets.'],
  [RestaurantRoundedIcon, 'Rajasthani Cuisine', 'Taste regional flavors and discover Rajasthan’s culinary traditions.'],
];

export default function Packages() {
  useDocumentMeta({ title: `Rajasthan Tour Packages | ${site.brand}`, description: 'Explore customizable Rajasthan tour packages through royal forts, palaces, colorful markets, desert landscapes and cultural experiences.' });
  return (
    <>
      <SourceHero
        eyebrow="Prince Tour & Travels"
        title={<>Rajasthan Tour <Box component="span" sx={{ color: '#F4C84D' }}>Packages</Box></>}
        intro="Discover the Royal Land of Rajasthan with beautifully planned journeys through majestic forts, grand palaces, colorful markets, desert landscapes and unforgettable cultural experiences."
        image={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`}
        primaryLabel="Explore Packages"
        primaryHref="#rajasthan-packages"
        secondaryLabel="Plan Your Trip"
        secondaryHref="/booking-now"
      />
      <Box sx={{ py: { xs: 8, md: 12 }, overflowX: 'clip' }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box component="img" src={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`} alt="Rajasthan fort and palace" loading="lazy" sx={{ width: '100%', height: { xs: 280, md: 440 }, objectFit: 'cover', borderRadius: 3 }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="overline" color="primary.dark">Explore the Land of Kings</Typography>
              <Typography variant="h2" sx={{ mt: 1 }}>A Journey Through India’s Most Colorful State</Typography>
              <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
                From Jaipur’s grand palaces and Jodhpur’s blue lanes to Jaisalmer’s golden dunes and Udaipur’s peaceful lakes, Rajasthan combines history, royalty, culture and adventure.
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
                Our thoughtfully designed packages combine comfortable travel, selected stays, sightseeing and authentic local experiences. Choose a family holiday, romantic escape, cultural journey or luxury trip, and customize the itinerary around your interests.
              </Typography>
              <Stack spacing={1} sx={{ mt: 3 }}>
                {['Customized Rajasthan itineraries', 'Private car & chauffeur services', 'Heritage & cultural experiences', 'Comfortable hotel options'].map((value) => (
                  <Typography key={value} sx={{ color: 'secondary.main', fontWeight: 600 }}>✓ &nbsp; {value}</Typography>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Discover Rajasthan" title="Popular Rajasthan Destinations" intro="Explore fascinating cities, each offering royal history, architecture, culture and landscapes." align="center" />
          <Grid container spacing={2.5}>
            {RajasthanCities.map((city, index) => (
              <Grid item xs={12} sm={6} md={4} key={city.title}>
                <Box className="hover-card destination-region-card" sx={{ height: '100%', overflow: 'hidden', borderRadius: 3, bgcolor: '#fff' }}>
                  <Box className="zoom-frame" sx={{ height: 230 }}>
                    <Box component="img" src={city.image} alt={`${city.title}, Rajasthan`} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                  <Box sx={{ p: 2.5 }}>
                    <Typography variant="overline" color="primary.dark">0{index + 1} · {city.label}</Typography>
                    <Typography variant="h3" sx={{ mt: 0.5 }}>{city.title}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1 }}>{city.text}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Box component="section" id="rajasthan-packages" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Our signature journeys" title="Rajasthan Tour Packages" intro="Choose a Rajasthan holiday designed around your time, interests and preferred travel style." align="center" />
          <Grid container spacing={2.5}>
            {packageTours.map((tour) => (
              <Grid item xs={12} sm={6} md={4} key={tour.slug}>
                <Box className="hover-card journey-card" sx={{ height: '100%', overflow: 'hidden', borderRadius: '10px', bgcolor: 'background.paper', boxShadow: '0 12px 40px rgba(1,13,37,.08)' }}>
                  <Box className="zoom-frame" sx={{ position: 'relative', height: 250 }}>
                    <Box component="img" src={tour.listing.image} alt={tour.name} loading="lazy" sx={{ width: '100%', height: 250, objectFit: 'cover' }} />
                    <Chip label={tour.listing.badge} sx={{ position: 'absolute', top: 14, left: 14, bgcolor: '#EDAC03', color: '#010D25', fontWeight: 700 }} />
                  </Box>
                  <Box sx={{ p: 3 }}>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {tour.listing.tags.map((tag) => <Chip key={tag} size="small" label={tag} variant="outlined" />)}
                    </Stack>
                    <Typography variant="h3" sx={{ mt: 1 }}>{tour.name}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.8 }}>{tour.listing.description}</Typography>
                    <Typography variant="overline" color="primary.dark" sx={{ display: 'block', mt: 1.5 }}>{tour.listing.customization}</Typography>
                    <Button component={RouterLink} to={`/rajasthan-tour-packages/${tour.slug}`} endIcon={<EastRoundedIcon />} sx={{ mt: 2, pl: 0 }}>View Details</Button>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Make Your Journey Special" title="Authentic Rajasthan Experiences" align="center" />
          <Grid container spacing={2.5}>
            {experienceHighlights.map(([Icon, title, text]) => (
              <Grid item xs={12} sm={6} md={3} key={title}>
                <Box className="hover-card" sx={{ p: 3, height: '100%', border: '1px solid #E5E5E5', borderRadius: 3 }}>
                  <Box sx={{ display: 'grid', placeItems: 'center', width: 48, height: 48, borderRadius: '50%', bgcolor: 'rgba(237,172,3,.12)', color: 'primary.dark' }}>
                    <Icon aria-hidden="true" sx={{ fontSize: 26 }} />
                  </Box>
                  <Typography variant="h3" sx={{ mt: 1.5 }}>{title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>{text}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" color="primary.dark">Why travel with us</Typography>
              <Typography variant="h2" sx={{ mt: 1 }}>Your Rajasthan Journey, Our Expertise</Typography>
              <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
                At Prince Tour & Travels, we believe a great holiday is more than simply visiting destinations. It is about the people you meet, the stories you discover and the memories you take home.
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.9 }}>
                Our team helps you plan comfortable and personalized Rajasthan holidays with flexible itineraries, private transportation and carefully selected travel experiences.
              </Typography>
              <Grid container spacing={1.5} sx={{ mt: 2 }}>
                {[
                  ['01', 'Customized Tours', 'Travel plans created around your interests.'],
                  ['02', 'Local Expertise', 'Experience Rajasthan with knowledgeable support.'],
                  ['03', 'Comfortable Travel', 'Reliable cars and carefully planned journeys.'],
                ].map(([number, title, text]) => (
                  <Grid item xs={12} sm={4} key={title}>
                    <Box className="hover-card" sx={{ p: 2, height: '100%', bgcolor: 'background.default', borderRadius: 2 }}>
                      <Typography variant="overline" color="primary.dark">{number}</Typography>
                      <Typography variant="h3" sx={{ mt: 0.5 }}>{title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{text}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box component="img" src={`${import.meta.env.BASE_URL}images/prince/jaipur.jpg`} alt="Royal Rajasthan palace" loading="lazy" sx={{ width: '100%', height: { xs: 300, md: 500 }, objectFit: 'cover', borderRadius: 3 }} />
            </Grid>
          </Grid>
          <Box sx={{ mt: 7, p: { xs: 3, md: 5 }, borderRadius: 3, bgcolor: 'secondary.main', color: '#fff', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, alignItems: { md: 'center' }, justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="overline" color="primary.main">Ready to explore?</Typography>
              <Typography variant="h3" sx={{ color: '#fff', mt: 1 }}>Let’s Create Your Perfect Rajasthan Journey</Typography>
              <Typography sx={{ mt: 1, color: 'rgba(255,255,255,.75)' }}>Tell us where you want to go, how you want to travel and what you want to experience. Our travel experts will help create a Rajasthan itinerary made especially for you.</Typography>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button href={telLink} variant="contained" endIcon={<EastRoundedIcon />}>Call Us</Button>
              <Button component={RouterLink} to="/contact-us" variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.6)' }}>Send Enquiry</Button>
            </Stack>
          </Box>
        </Container>
      </Box>
    </>
  );
}
