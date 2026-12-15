import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SourceHero from '../components/SourceHero';
import SectionHeading from '../components/SectionHeading';
import { sourceDestinations } from '../data/sourcePages';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function Destinations() {
  useDocumentMeta({
    title: `Destinations | ${site.brand}`,
    description: 'Explore Rajasthan, Uttar Pradesh, Uttarakhand, Himachal Pradesh, Madhya Pradesh, Delhi, Kerala and Goa with Prince Tour & Travels.',
  });

  return (
    <>
      <SourceHero
        eyebrow="Discover Incredible India"
        title={<>Explore India's <Box component="span" sx={{ color: '#F4C84D' }}>Most Beautiful Destinations</Box></>}
        intro="Discover royal heritage, ancient monuments, majestic mountains, peaceful backwaters, tropical beaches and unforgettable cultural experiences with Prince Tour & Travels."
        image={`${import.meta.env.BASE_URL}images/prince/india-heritage.jpg`}
        primaryLabel="Explore Destinations"
        primaryHref="#popular-destinations"
        secondaryLabel="Plan Your Trip"
        secondaryHref="/booking-now"
      />
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="overline" color="primary.dark">Explore our destinations</Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2 }}>Discover the Best of Incredible India</Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.9 }}>
            India is a land of extraordinary diversity where every region offers a completely different travel experience. From Rajasthan’s royal palaces and forts to the sacred cities and timeless monuments of Uttar Pradesh, every destination has a unique story.
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
            Travel through the valleys of Uttarakhand and Himachal Pradesh, explore Madhya Pradesh and Delhi, or relax among the tropical landscapes, beaches and backwaters of Kerala and Goa. Plan a family holiday, honeymoon, luxury vacation, cultural journey, adventure trip or customized tour.
          </Typography>
        </Container>
      </Box>
      <Box component="section" id="popular-destinations" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <SectionHeading eyebrow="Popular destinations" title="Places You Should Not Miss" align="center" />
          <Stack spacing={4}>
            {sourceDestinations.map((destination, index) => (
              <Box className="hover-card destination-region-card" key={destination.name} id={destination.name === 'Rajasthan' ? 'rajasthan' : undefined} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'stretch', overflow: 'hidden', borderRadius: 3, bgcolor: '#fff', boxShadow: '0 12px 40px rgba(1,13,37,.08)', scrollMarginTop: { xs: '72px', md: '148px' } }}>
                <Box className="zoom-frame" sx={{ position: 'relative', aspectRatio: '0.7', order: { md: index % 2 ? 2 : 1 } }}>
                  <Box component="img" src={destination.image} alt={`${destination.name}, India`} loading="lazy" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <Typography sx={{ position: 'absolute', top: 16, left: 16, px: 2, py: 1, bgcolor: '#EDAC03', color: '#010D25', fontWeight: 700 }}>{String(index + 1).padStart(2, '0')}</Typography>
                </Box>
                <Box sx={{ p: { xs: 3, md: 5 }, alignSelf: 'center', order: { md: index % 2 ? 1 : 2 } }}>
                  <Typography variant="overline" color="primary.dark">{destination.label}</Typography>
                  <Typography variant="h2" sx={{ mt: 1, mb: 2 }}>{destination.name}</Typography>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.9 }}>{destination.description}</Typography>
                  <Stack direction="row" flexWrap="wrap" spacing={1} useFlexGap sx={{ mt: 3 }}>
                    {destination.highlights.map((highlight) => <Chip key={highlight} label={highlight} variant="outlined" sx={{ borderColor: '#E5E5E5' }} />)}
                  </Stack>
                  <Button component="a" href={`/booking-now?destination=${encodeURIComponent(destination.name)}`} endIcon={<EastRoundedIcon />} variant="contained" sx={{ mt: 3 }}>Explore {destination.name}</Button>
                </Box>
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>
      <Box sx={{ py: { xs: 8, md: 10 }, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="overline" color="primary.dark">Your India journey starts here</Typography>
          <Typography variant="h2" sx={{ mt: 1 }}>Ready to Explore Incredible India?</Typography>
          <Typography color="text.secondary" sx={{ mt: 2 }}>Let Prince Tour & Travels create a personalized journey around your interests, travel style and schedule.</Typography>
          <Button component="a" href="/booking-now" variant="contained" endIcon={<EastRoundedIcon />} sx={{ mt: 3 }}>Plan Your Journey</Button>
        </Container>
      </Box>
    </>
  );
}
