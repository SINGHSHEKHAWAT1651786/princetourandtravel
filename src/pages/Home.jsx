import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid, Rating, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';
import CtaButtons from '../components/CtaButtons';
import SectionHeading from '../components/SectionHeading';
import { site } from '../config/site';
import {
  curatedJourneys,
  destinations,
  experiences,
  homeSlides,
  travelGallery,
  travellerStories,
  travelServices,
} from '../data/princeHome';
import useDocumentMeta from '../hooks/useDocumentMeta';

function Hero() {
  const [active, setActive] = useState(0);
  const slide = homeSlides[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % homeSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Box
      component="section"
      aria-label="Featured Rajasthan journeys"
      sx={{
        minHeight: { xs: '88svh', md: 'min(780px, 100svh)' },
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        color: '#fff',
        bgcolor: '#010D25',
      }}
    >
      {homeSlides.map((item, index) => (
        <Box
          key={item.image}
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("${item.image}")`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            opacity: active === index ? 1 : 0,
            transform: active === index ? 'scale(1)' : 'scale(1.05)',
            transition: 'opacity 1s ease, transform 7s ease',
          }}
        />
      ))}
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(4,10,29,.92), rgba(4,10,29,.52) 58%, rgba(4,10,29,.2))' }} />
      <Container maxWidth="xl" sx={{ position: 'relative', py: { xs: 14, md: 19 } }}>
        <Box sx={{ maxWidth: 790 }}>
          <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2, color: '#F4C84D', width: 'fit-content', maxWidth: '100%' }}>
            <Box component="span" aria-hidden="true" sx={{ width: { xs: 16, sm: 24 }, height: '1px', flexShrink: 0, bgcolor: 'currentColor' }} />
            <Typography variant="overline" sx={{ color: 'inherit', whiteSpace: 'nowrap' }}>
              ✦ &nbsp;{slide.eyebrow}
            </Typography>
            <Box component="span" aria-hidden="true" sx={{ width: { xs: 16, sm: 24 }, height: '1px', flexShrink: 0, bgcolor: 'currentColor' }} />
          </Stack>
          <Typography variant="h1" component="h1" sx={{ maxWidth: 790, fontSize: { xs: '3rem', sm: '4rem', md: '4.5rem' }, color: '#fff' }}>
            {slide.title}
          </Typography>
          <Typography sx={{ mt: 3, maxWidth: 620, color: 'rgba(255,255,255,.82)', fontSize: { xs: '1rem', md: '1.15rem' } }}>
            {slide.description}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
            <Button
              component="a"
              href={slide.href}
              variant="contained"
              endIcon={<EastRoundedIcon />}
              className="btn-fill hero-cta"
              style={{ '--fill': '#fff', '--fill-text': '#010D25' }}
            >
              {slide.action}
            </Button>
            <Button component="a" href="#contact" variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.55)' }}>
              Contact us
            </Button>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 6 }}>
            {homeSlides.map((item, index) => (
              <Box
                key={item.eyebrow}
                component="button"
                type="button"
                aria-label={`Show slide ${index + 1}: ${item.eyebrow}`}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                sx={{
                  width: active === index ? 38 : 10,
                  height: 10,
                  p: 0,
                  border: 0,
                  borderRadius: '50%',
                  bgcolor: active === index ? 'primary.main' : 'rgba(255,255,255,.55)',
                  cursor: 'pointer',
                  transition: 'all .3s ease',
                }}
              />
            ))}
            <Typography variant="body2" sx={{ ml: 1, color: 'rgba(255,255,255,.68)' }}>
              0{active + 1} / 0{homeSlides.length}
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

function Intro() {
  return (
    <Box component="section" sx={{ py: { xs: 9, md: 14 } }}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
          <Grid item xs={12} md={6}>
            <SectionHeading eyebrow="About Prince Tour & Travels" title="Your Journey, Our Passion" intro="Discover India through beautifully crafted journeys designed around your dreams, comfort and travel style." />
            <Typography sx={{ color: 'text.secondary', mb: 2 }}>
              At <strong>Prince Tour & Travels</strong>, we believe travel is more than visiting a destination — it is about experiencing its culture, discovering its stories and creating memories that stay with you forever.
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 4 }}>
              From the royal palaces of Jaipur and the golden sands of Jaisalmer to the romantic lakes of Udaipur and the historic streets of Jodhpur, we create memorable Rajasthan and India travel experiences for every kind of traveller.
            </Typography>
            <Grid container spacing={1.5}>
              {[
                ['✦', 'Personalized Journeys', 'Trips designed around you'],
                ['◆', 'Local Expertise', 'Authentic travel experiences'],
                ['✓', 'Trusted Service', 'Comfort throughout your journey'],
                ['★', 'Luxury Experiences', 'Travel beyond the ordinary'],
              ].map(([icon, title, caption]) => (
                <Grid item xs={12} sm={6} key={title}>
                  <Box className="hover-card" sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', height: '100%', minHeight: 68, p: 1.5, bgcolor: '#F8F9FB' }}>
                    <Typography sx={{ color: 'primary.main', fontSize: 24, lineHeight: 1 }}>{icon}</Typography>
                    <Box>
                      <Typography sx={{ fontWeight: 800 }}>{title}</Typography>
                      <Typography variant="body2" color="text.secondary">{caption}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Button component="a" href="/about" endIcon={<EastRoundedIcon />} variant="outlined" sx={{ mt: 3 }}>Discover our story</Button>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative', width: '100%', maxWidth: 643, height: { xs: 420, sm: 500, md: 570 }, mx: 'auto' }}>
              <Box aria-hidden="true" sx={{ position: 'absolute', top: '5%', right: '-3%', width: '76%', height: '86%', border: '1px solid #EDAC03', borderRadius: '10px', pointerEvents: 'none' }} />
              <Box className="zoom-frame image-hover-line" sx={{ position: 'absolute', top: 0, right: 0, zIndex: 1, width: '76%', height: '86%', borderRadius: '10px' }}>
                <Box component="img" src={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`} alt="Decorated horses beneath Hawa Mahal in Jaipur" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
              <Box className="zoom-frame image-hover-line" sx={{ position: 'absolute', bottom: 0, left: 0, zIndex: 2, width: '43%', height: '43%', borderRadius: '10px' }}>
                <Box component="img" src={`${import.meta.env.BASE_URL}images/prince/jaisalmer.jpg`} alt="Hawa Mahal palace facade in Jaipur" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
              <Box sx={{ position: 'absolute', top: '41%', left: '27%', zIndex: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: { xs: 105, md: 125 }, height: { xs: 105, md: 125 }, boxSizing: 'border-box', border: '2px solid', borderColor: 'primary.main', borderRadius: '50%', bgcolor: 'secondary.main', color: '#fff', textAlign: 'center', boxShadow: '0 15px 40px rgba(1,13,37,.25)' }}>
                <Typography aria-hidden="true" sx={{ color: 'primary.main', fontSize: 13, lineHeight: 1, mb: 0.75 }}>✦</Typography>
                <Typography sx={{ fontSize: '8px', lineHeight: 1.4, letterSpacing: '.12em', fontWeight: 700 }}>MEMORABLE</Typography>
                <Typography sx={{ fontSize: '7px', lineHeight: 1.4, letterSpacing: '.14em', color: 'primary.main', fontWeight: 700 }}>JOURNEYS</Typography>
              </Box>
              <Stack direction="row" spacing={0.75} alignItems="center" sx={{ position: 'absolute', right: '8%', bottom: '3.8%', zIndex: 4 }}>
                <Typography sx={{ color: 'primary.main', fontSize: { xs: 32, md: 42 }, lineHeight: 1, fontWeight: 600 }}>15+</Typography>
                <Box sx={{ px: 0.75, py: 0.5, bgcolor: 'secondary.main', color: '#fff', fontSize: '7px', lineHeight: 1.25, letterSpacing: '.08em', fontWeight: 700 }}>
                  YEARS OF<br />EXPERIENCE
                </Box>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function Destinations() {
  return (
    <Box component="section" id="destinations" sx={{ py: { xs: 9, md: 14 }, bgcolor: '#F7F8FA' }}>
      <Container maxWidth="xl">
        <SectionHeading eyebrow="Explore India with us" title="Discover Our Destinations" intro="From royal palaces and magnificent forts to sacred cities, snow-covered mountains and vibrant capitals, discover the unforgettable beauty of India with Prince Tour & Travels." align="center" />
        <Grid container spacing={2.5}>
          {destinations.map((destination, index) => (
            <Grid item xs={12} sm={6} md={4} key={destination.name}>
              <Box className="hover-card destination-tile" component={RouterLink} to="/destinations" sx={{ display: 'block', height: '100%', overflow: 'hidden', bgcolor: 'secondary.main', textDecoration: 'none' }}>
                <Box className="zoom-frame" sx={{ height: 245, bgcolor: '#e8e0d1' }}>
                  <Box component="img" src={destination.image} alt={destination.name} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Box sx={{ p: 3 }}>
                  <Typography variant="overline" sx={{ color: 'primary.main' }}>0{index + 1} · {destination.label}</Typography>
                  <Typography variant="h3" sx={{ mt: 1, color: '#fff' }}>{destination.name}</Typography>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1} sx={{ mt: 1 }}>
                    <Typography variant="body2" sx={{ color: '#AAB6CA' }}>{destination.details}</Typography>
                    <Box component="span" className="destination-arrow" aria-hidden="true">
                      <EastRoundedIcon sx={{ fontSize: 20 }} />
                    </Box>
                  </Stack>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} sx={{ mt: 5, p: { xs: 3, md: 4 }, bgcolor: 'secondary.main', color: '#fff', borderRadius: 3 }}>
          <Typography variant="h3" sx={{ color: '#fff' }}>Ready to explore incredible India?</Typography>
          <Button component={RouterLink} to="/destinations" endIcon={<EastRoundedIcon />} sx={{ color: 'primary.main' }}>View all destinations</Button>
        </Stack>
      </Container>
    </Box>
  );
}

function Journeys() {
  return (
    <Box component="section" id="journeys" sx={{ py: { xs: 9, md: 14 }, bgcolor: 'secondary.main', color: '#fff' }}>
      <Container maxWidth="xl">
        <SectionHeading light eyebrow="Curated journeys" title="Journeys Designed For You" intro="Discover extraordinary journeys across Rajasthan and India, thoughtfully planned to bring together royal heritage, authentic culture and unforgettable experiences." />
        <Grid container spacing={2.5}>
          {curatedJourneys.map((journey, index) => (
            <Grid item xs={12} sm={6} md={4} key={journey.title}>
              <Box className="hover-card journey-card" component={RouterLink} to={`/rajasthan-tour-packages/${journey.slug}`} sx={{ display: 'block', height: '100%', overflow: 'hidden', borderRadius: '10px', bgcolor: 'background.paper', textDecoration: 'none' }}>
                <Box className="zoom-frame" sx={{ height: 250 }}>
                  <Box component="img" src={journey.image} alt={journey.title} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Box sx={{ p: 3 }}>
                  <Typography variant="overline" color="primary.dark">0{index + 1} · {journey.label}</Typography>
                  <Typography variant="h3" sx={{ mt: 1 }}>{journey.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>{journey.description}</Typography>
                  <Typography sx={{ mt: 2, color: 'primary.dark', fontWeight: 800 }}>Explore journey ↗</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="center" alignItems="center" spacing={2} sx={{ mt: 5 }}>
          <Typography variant="h3" sx={{ color: '#fff' }}>Looking for something personalised?</Typography>
          <Button component="a" href="#contact" variant="contained" endIcon={<EastRoundedIcon />}>Create your journey</Button>
        </Stack>
      </Container>
    </Box>
  );
}

function Services() {
  return (
    <Box component="section" id="services" sx={{ py: { xs: 9, md: 14 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="xl">
        <SectionHeading eyebrow="Travel services" title="Everything You Need, One Journey" emphasis="One Journey" intro="From private cars and airport transfers to handpicked hotels and personalised sightseeing, we take care of every detail of your journey." />
        <Grid container sx={{ borderTop: '1px solid rgba(2,25,66,.14)', borderLeft: '1px solid rgba(2,25,66,.14)' }}>
          {travelServices.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={service.title}>
              <Box className="hover-card" sx={{ height: '100%', p: { xs: 3, md: 4 }, borderRight: '1px solid rgba(2,25,66,.14)', borderBottom: '1px solid rgba(2,25,66,.14)', bgcolor: 'background.paper' }}>
                <Typography variant="overline" color="primary.dark">0{index + 1} · {service.label}</Typography>
                <Typography variant="h3" sx={{ mt: 2, color: 'secondary.main' }}>{service.title}</Typography>
                <Typography sx={{ mt: 1.5 }} color="text.secondary">{service.description}</Typography>
                <Button component={RouterLink} to={service.href} endIcon={<EastRoundedIcon />} sx={{ mt: 2, pl: 0, color: 'secondary.main' }}>Explore Service</Button>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }} justifyContent="space-between" spacing={2} sx={{ mt: 6, p: { xs: 3, md: 4 }, border: '1px solid rgba(255,255,255,.2)', borderRadius: 3 }}>
          <Typography variant="h3" sx={{ color: '#fff' }}>Your comfort is our priority.</Typography>
          <Button component="a" href="#contact" variant="contained" endIcon={<EastRoundedIcon />}>Talk to our travel expert</Button>
        </Stack>
      </Container>
    </Box>
  );
}

function Stories() {
  return (
    <Box component="section" sx={{ py: { xs: 9, md: 14 } }}>
      <Container maxWidth="xl">
        <SectionHeading eyebrow="Traveller stories" title="Memories That Travel With You" intro="Every journey is special. Hear from travellers who explored Rajasthan and India with Prince Tour & Travels." align="center" />
        <Grid container spacing={2.5}>
          {travellerStories.map((story) => (
            <Grid item xs={12} md={4} key={story.name}>
              <Box className="hover-card" sx={{ p: { xs: 3, md: 4 }, height: '100%', borderRadius: 3, bgcolor: 'background.paper', border: '1px solid rgba(7,17,47,.1)' }}>
                <Rating value={5} readOnly sx={{ color: 'primary.main', mb: 2 }} />
                <Typography sx={{ fontFamily: '"Poppins", sans-serif', fontSize: '1.1rem', lineHeight: 1.8, mb: 3 }}>“{story.quote}”</Typography>
                <Typography sx={{ fontWeight: 800 }}>{story.name}</Typography>
                <Typography variant="body2" color="text.secondary">{story.location} · {story.trip}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="h3">5.0 ★★★★★</Typography>
          <Typography color="text.secondary">Loved by travellers worldwide</Typography>
        </Box>
      </Container>
    </Box>
  );
}

function Experiences() {
  return (
    <Box component="section" id="experiences" sx={{ py: { xs: 9, md: 14 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="xl">
        <SectionHeading eyebrow="Curated experiences" title="Experience India Beyond The Ordinary" emphasis="Beyond The Ordinary" intro="Go beyond sightseeing and discover the stories, flavours, traditions and unforgettable moments that make every journey truly special." align="center" />
        <Grid container spacing={3} alignItems="stretch">
          <Grid item xs={12} md={6}>
            <Box className="hover-card" sx={{ height: '100%', minHeight: 440, position: 'relative', overflow: 'hidden', borderRadius: 3, color: '#fff', bgcolor: '#010D25' }}>
              <Box className="zoom-frame" sx={{ position: 'absolute', inset: 0 }}>
                <Box component="img" src={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`} alt="Royal Rajasthan heritage experience" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(4,10,29,.92), rgba(4,10,29,.04) 85%)' }} />
              <Typography variant="overline" sx={{ position: 'absolute', top: { xs: 3, md: 4 }, left: { xs: 3, md: 5 }, color: 'primary.main' }}>01</Typography>
              <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: { xs: 3, md: 5 } }}>
                <Typography variant="overline" color="primary.main">Signature experience</Typography>
                <Typography variant="h2" sx={{ color: '#fff', mt: 1 }}>Live The Royal Rajasthan</Typography>
                <Typography sx={{ mt: 2, color: 'rgba(255,255,255,.8)' }}>Step into a world of magnificent forts, grand palaces, royal hospitality and timeless traditions.</Typography>
                <Typography sx={{ mt: 2, color: 'rgba(255,255,255,.75)' }}>Royal Palaces · Heritage Walks · Local Culture</Typography>
                <Button component={RouterLink} to="/experiences" endIcon={<EastRoundedIcon />} sx={{ mt: 2, alignSelf: 'flex-start', color: 'primary.main' }}>Discover experience</Button>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {experiences.map((experience) => (
                <Grid item xs={12} sm={6} key={experience.title}>
                  <Box className="hover-card" sx={{ height: '100%', minHeight: 210, position: 'relative', overflow: 'hidden', borderRadius: 3, color: '#fff', bgcolor: '#010D25' }}>
                    <Box className="zoom-frame" sx={{ position: 'absolute', inset: 0 }}>
                      <Box component="img" src={experience.image} alt={experience.title} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(4,10,29,.9), rgba(4,10,29,0) 85%)' }} />
                    <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 2.5 }}>
                      <Typography variant="overline" color="primary.main">{experience.label}</Typography>
                      <Typography variant="h3" sx={{ color: '#fff', mt: 0.5 }}>{experience.title}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
        <Box sx={{ mt: 5, p: { xs: 3, md: 4 }, borderRadius: 3, bgcolor: 'secondary.main', color: '#fff', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, alignItems: { md: 'center' }, justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="overline" color="primary.main">Make your journey unique</Typography>
            <Typography variant="h3" sx={{ color: '#fff', mt: 1 }}>Discover experiences made just for you.</Typography>
          </Box>
          <Button component={RouterLink} to="/experiences" variant="contained" endIcon={<EastRoundedIcon />}>Plan a custom experience</Button>
        </Box>
      </Container>
    </Box>
  );
}

function Gallery() {
  return (
    <Box component="section" sx={{ py: { xs: 9, md: 14 } }}>
      <Container maxWidth="xl">
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'flex-end' }} justifyContent="space-between" sx={{ mb: 5 }}>
          <SectionHeading eyebrow="Our travel moments" title="A Glimpse Into Extraordinary Journeys" emphasis="Extraordinary Journeys" intro="Discover the colours, landscapes, heritage and unforgettable experiences captured across our journeys through Rajasthan and India." />
          <Button component={RouterLink} to="/gallery" endIcon={<NorthEastRoundedIcon />} sx={{ mb: { xs: 3, sm: 7 }, flexShrink: 0 }}>View all gallery</Button>
        </Stack>
        <Grid container spacing={2}>
          {travelGallery.map((moment, index) => (
            <Grid item xs={12} sm={6} md={index === 0 ? 6 : 3} key={moment.title}>
              <Box className="hover-card" sx={{ position: 'relative', minHeight: { xs: 280, md: index === 0 ? 450 : 340 }, height: '100%', borderRadius: 3, overflow: 'hidden', color: '#fff', bgcolor: '#010D25' }}>
                <Box className="zoom-frame" sx={{ position: 'absolute', inset: 0 }}>
                  <Box component="img" src={moment.image} alt={moment.title} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(4,10,29,.9), rgba(4,10,29,.02) 80%)' }} />
                <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 3 }}>
                  <Typography variant="overline" color="primary.main">{moment.location || `0${index + 1} · ${moment.label}`}</Typography>
                  <Typography variant="h3" sx={{ color: '#fff', mt: 1 }}>{moment.title}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Stack direction="row" flexWrap="wrap" spacing={4} useFlexGap sx={{ mt: 5, justifyContent: 'center', textAlign: 'center' }}>
          {[
            ['06+', 'Destinations'],
            ['100+', 'Happy travellers'],
            ['15+', 'Years experience'],
          ].map(([value, label]) => (
            <Box key={label}>
              <Typography variant="h2" color="primary.dark">{value}</Typography>
              <Typography variant="overline" color="text.secondary">{label}</Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

function FinalCallToAction() {
  return (
    <Box component="section" id="contact" sx={{ py: { xs: 5, md: 8 } }}>
      <Container maxWidth="xl">
        <Box sx={{ p: { xs: 4, md: 8 }, borderRadius: 4, bgcolor: 'primary.main', position: 'relative', overflow: 'hidden' }}>
          <Typography variant="overline">Your journey matters</Typography>
          <Typography variant="h2" sx={{ maxWidth: 760, mt: 1 }}>Travel with confidence. Travel with Prince.</Typography>
          <Typography sx={{ mt: 2, mb: 4, maxWidth: 600 }}>Tell us what inspires you and our travel experts will create a memorable journey around you.</Typography>
          <CtaButtons context="final_cta" />
        </Box>
      </Container>
    </Box>
  );
}

export default function Home() {
  useDocumentMeta({
    title: `${site.brand} | Rajasthan Tours & Customized Holidays`,
    description: 'Discover Rajasthan and India with personalized tours, private transportation, luxury experiences and customized holidays from Jaipur.',
  });

  return (
    <>
      <Hero />
      <Intro />
      <Destinations />
      <Journeys />
      <Services />
      <Stories />
      <Experiences />
      <Gallery />
      <FinalCallToAction />
    </>
  );
}
