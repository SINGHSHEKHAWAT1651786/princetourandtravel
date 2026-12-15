import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SourceHero from '../components/SourceHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { sourceExperiences } from '../data/sourcePages';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function Experiences() {
  useDocumentMeta({
    title: `Experiences | ${site.brand}`,
    description: 'Explore Rajasthan through royal heritage, desert adventures, authentic culture, cuisine and private journeys.',
  });
  return (
    <>
      <SourceHero
        eyebrow="Curated Travel Experiences"
        title={<>Experiences That <Box component="span" sx={{ color: '#F4C84D' }}>Stay With You</Box></>}
        intro="Discover Rajasthan through unforgettable experiences, from royal heritage and desert adventures to authentic culture, cuisine and luxurious private journeys."
        image={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`}
        animateContent
        primaryLabel="Explore Experiences"
        primaryHref="#experiences"
        secondaryLabel="Plan Your Journey"
        secondaryHref="/contact"
      />
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="overline" color="primary.dark">The Prince Experience</Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2 }}>Travel Beyond Sightseeing</Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.9 }}>
            The best journeys are not simply about visiting places. They are about the moments you experience along the way. Our carefully curated experiences let you discover Rajasthan’s royal charm, colorful traditions, fascinating history and natural beauty in a personal and meaningful way.
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
            From watching sunset over Jaisalmer’s golden dunes to enjoying a peaceful boat ride in Udaipur, every experience is planned to make your Rajasthan journey memorable.
          </Typography>
        </Container>
      </Box>
      <Box component="section" id="experiences" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Discover something special" title="Our Signature Experiences" intro="Explore Rajasthan through experiences designed to connect you with its heritage, people, landscapes and timeless traditions." align="center" />
          <Reveal component={Grid} container spacing={3} stagger={0.12}>
            {sourceExperiences.map((experience, index) => (
              <Grid item xs={12} sm={6} md={4} key={experience.title} data-reveal>
                <Box className="hover-card" sx={{ height: '100%', bgcolor: '#fff', borderRadius: 3, overflow: 'hidden', boxShadow: '0 12px 40px rgba(1,13,37,.08)' }}>
                  <Box className="zoom-frame image-hover-line" sx={{ height: 260, bgcolor: '#f8f7f3' }}>
                    <Box component="img" src={experience.image} alt={experience.title} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="overline" color="primary.dark">0{index + 1} · {experience.label}</Typography>
                    <Typography variant="h3" sx={{ mt: 1 }}>{experience.title}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.8 }}>{experience.description}</Typography>
                    <Button component="a" href="/booking-now" endIcon={<EastRoundedIcon />} sx={{ mt: 2, pl: 0 }}>Discover More</Button>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Reveal>
        </Container>
      </Box>
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'secondary.main', color: '#fff' }}>
        <Container maxWidth="xl">
          <Reveal component={Grid} container spacing={5} alignItems="center" stagger={0.16}>
            <Grid item xs={12} md={6} data-reveal>
              <Box className="zoom-frame image-hover-line" sx={{ position: 'relative', height: { xs: 280, md: 460 }, borderRadius: 3 }}>
                <Box component="img" src={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`} alt="Royal Rajasthan palace and heritage" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Grid>
            <Grid item xs={12} md={6} data-reveal>
              <Typography variant="overline" color="primary.main">A journey into royal India</Typography>
              <Typography variant="h2" sx={{ mt: 1, color: '#fff' }}>Discover the Royal Soul of Rajasthan</Typography>
              <Typography sx={{ mt: 2, color: 'rgba(255,255,255,.78)', lineHeight: 1.9 }}>Every fort has a story, every palace a legacy and every colorful street a glimpse into centuries-old traditions. Go beyond sightseeing with a private journey filled with authentic experiences and unforgettable memories.</Typography>
              <Button component="a" href="/booking-now" variant="contained" endIcon={<EastRoundedIcon />} sx={{ mt: 3 }}>Create My Experience</Button>
            </Grid>
          </Reveal>
          <Box sx={{ mt: 7, textAlign: 'center' }}>
            <Typography variant="h3" sx={{ color: '#fff' }}>Experiences Designed Around You</Typography>
            <Typography sx={{ mt: 1, color: 'rgba(255,255,255,.72)' }}>Personalized journeys · Royal experiences · Local connections · Private comfort</Typography>
          </Box>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 10 }, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="overline" color="primary.dark">Your journey, your way</Typography>
          <Typography variant="h2" sx={{ mt: 1 }}>Let's Create Your Perfect Rajasthan Experience</Typography>
          <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.8 }}>
            Tell us what inspires you and our travel team will help shape a personal journey through Rajasthan.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="center" spacing={1.5} sx={{ mt: 3 }}>
            <Button component="a" href="/booking-now" variant="contained" endIcon={<EastRoundedIcon />}>Plan Your Journey</Button>
            <Button component="a" href="/contact-us" variant="outlined">Contact Our Team</Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
