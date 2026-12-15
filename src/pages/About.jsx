import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SourceHero from '../components/SourceHero';
import SectionHeading from '../components/SectionHeading';
import CtaButtons from '../components/CtaButtons';
import Reveal from '../components/Reveal';
import { aboutStory, aboutValues } from '../data/sourcePages';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

const reasons = [
  ['Tailor-Made Itineraries', 'Travel plans created around your interests, available time and preferences.'],
  ['Comfortable Transportation', 'Convenient travel arrangements for individuals, families and groups.'],
  ['Destination Expertise', 'Explore Rajasthan with destination-focused travel planning.'],
  ['Professional Assistance', 'Friendly support to help make your journey smooth and stress-free.'],
  ['Flexible Travel', 'Custom travel solutions for different budgets, interests and schedules.'],
  ['Complete Travel Services', 'Tours, transfers, car rentals and travel arrangements under one roof.'],
];

const stories = [
  { title: 'Royal Jaipur', image: `${import.meta.env.BASE_URL}images/prince/jaipur.jpg`, text: "Discover magnificent forts, royal palaces, colourful bazaars and the timeless charm of Rajasthan's Pink City." },
  { title: 'Romantic Udaipur', image: `${import.meta.env.BASE_URL}images/prince/udaipur.jpg`, text: 'Experience beautiful lakes, elegant palaces, peaceful surroundings and the romantic atmosphere of the City of Lakes.' },
  { title: 'Golden Jaisalmer', image: `${import.meta.env.BASE_URL}images/prince/jaisalmer-city.jpg`, text: 'Explore the golden fort, desert landscapes, traditional culture and unforgettable sunset experiences.' },
];

export default function About() {
  useDocumentMeta({ title: `About Us | ${site.brand}`, description: 'Learn about Prince Tour & Travels, our purpose, values and approach to personalized Rajasthan and India journeys.' });
  return (
    <>
      <SourceHero
        eyebrow="About Prince Tour & Travels"
        title={<>Your Journey, <Box component="span" sx={{ color: '#F4C84D' }}>Our Passion.</Box></>}
        intro="Welcome to Prince Tour & Travels, your trusted travel partner for discovering Rajasthan and the incredible beauty of India. We create thoughtfully planned journeys that combine comfort, authentic experiences, local culture and warm hospitality."
        image={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`}
        animateContent
        primaryLabel="Discover Our Story"
        primaryHref="#story"
        secondaryLabel="Plan Your Journey"
        secondaryHref="/booking-now"
      />
      <Box component="section" id="story" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Reveal component={Grid} container spacing={{ xs: 4, md: 8 }} alignItems="center" stagger={0.15}>
            <Grid item xs={12} md={6} data-reveal>
              <Box className="zoom-frame image-hover-line" sx={{ position: 'relative', height: { xs: 300, md: 560 }, borderRadius: 3 }}>
                <Box component="img" src={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`} alt="Rajasthan travel experience" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Grid>
            <Grid item xs={12} md={6} data-reveal>
              <Typography variant="overline" color="primary.dark">Our Story</Typography>
              <Typography variant="h2" sx={{ mt: 1, mb: 3 }}>Creating Journeys That Stay With You</Typography>
              {aboutStory.map((paragraph) => <Typography key={paragraph} color="text.secondary" sx={{ mb: 2, lineHeight: 1.9 }}>{paragraph}</Typography>)}
              <Box sx={{ mt: 3, p: 2.5, borderLeft: '4px solid #EDAC03', bgcolor: '#F8F7F3' }}>
                <Typography fontWeight={600} color="secondary.main">We don’t just arrange trips — we create experiences, memories and stories worth remembering.</Typography>
              </Box>
            </Grid>
          </Reveal>
          <Grid container sx={{ mt: { xs: 5, md: 8 }, bgcolor: 'secondary.main', color: '#fff', borderRadius: 3 }}>
            {[
              ['01', 'Travel Expertise', 'Thoughtfully planned journeys'],
              ['24/7', 'Travel Assistance', 'Support when you need us'],
              ['100%', 'Personalised Service', 'Trips designed around you'],
              ['∞', 'Beautiful Memories', 'Experiences beyond travel'],
            ].map(([value, title, caption]) => (
              <Grid item xs={6} md={3} key={title} sx={{ p: { xs: 2, md: 3 }, textAlign: 'center', borderRight: '1px solid rgba(255,255,255,.15)' }}>
                <Typography variant="h2" color="primary.main">{value}</Typography>
                <Typography fontWeight={700} sx={{ mt: 1 }}>{title}</Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,.65)' }}>{caption}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Our Purpose" title="Driven By A Vision, Inspired By Travel" intro="Everything we do is focused on creating comfortable, authentic and memorable travel experiences for every guest who chooses to explore India with us." align="center" />
          <Reveal component={Grid} container spacing={3} stagger={0.15}>
            {[
              ['✦', 'Our Mission', "Provide reliable, comfortable and personalised travel services that make exploring Rajasthan and India simple and enjoyable. We aim to understand each traveller’s expectations and create journeys that combine thoughtful planning, local knowledge, quality service and genuine hospitality."],
              ['◈', 'Our Vision', 'Become a trusted travel partner for travellers looking for authentic Indian experiences. We aspire to build lasting relationships through honest service, thoughtful itineraries, professional assistance and memorable journeys.'],
            ].map(([symbol, title, text]) => (
              <Grid item xs={12} md={6} key={title} data-reveal>
                <Box className="hover-card" sx={{ p: { xs: 3, md: 5 }, height: '100%', bgcolor: '#fff', border: '1px solid #E5E5E5', borderRadius: 3 }}>
                  <Typography sx={{ fontSize: 32, color: 'primary.dark' }}>{symbol}</Typography>
                  <Typography variant="h3" sx={{ mt: 2 }}>{title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.9 }}>{text}</Typography>
                </Box>
              </Grid>
            ))}
          </Reveal>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="What We Believe In" title="Our Core Values" intro="Our values guide the way we plan, organize and deliver every travel experience." align="center" />
          <Reveal component={Grid} container spacing={2.5} stagger={0.1}>
            {aboutValues.map(([title, text], index) => (
              <Grid item xs={12} sm={6} md={4} key={title} data-reveal>
                <Box className="hover-card" sx={{ p: 3, height: '100%', bgcolor: 'background.default', borderRadius: 3 }}>
                  <Typography variant="overline" color="primary.dark">0{index + 1}</Typography>
                  <Typography variant="h3" sx={{ mt: 1 }}>{title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.8 }}>{text}</Typography>
                </Box>
              </Grid>
            ))}
          </Reveal>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Why Travel With Us" title="More Than A Travel Company, Your Journey Partner" intro="We focus on every detail of your journey, from the first conversation to the final departure." align="center" />
          <Reveal component={Grid} container spacing={2.5} stagger={0.1}>
            {reasons.map(([title, text]) => (
              <Grid item xs={12} sm={6} md={4} key={title} data-reveal>
                <Box className="hover-card" sx={{ p: 3, height: '100%', border: '1px solid #E5E5E5', borderRadius: 3 }}>
                  <Typography variant="h3">{title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5 }}>{text}</Typography>
                </Box>
              </Grid>
            ))}
          </Reveal>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Explore With Us" title="Experiences Across Rajasthan" intro="Discover the many colours of Rajasthan through carefully planned journeys and authentic travel experiences." align="center" />
          <Reveal component={Grid} container spacing={3} stagger={0.12}>
            {stories.map((story) => (
              <Grid item xs={12} md={4} key={story.title} data-reveal>
                <Box className="hover-card" sx={{ height: '100%', bgcolor: '#fff', borderRadius: 3, overflow: 'hidden', boxShadow: '0 12px 40px rgba(1,13,37,.08)' }}>
                  <Box className="zoom-frame image-hover-line" sx={{ height: 260 }}>
                    <Box component="img" src={story.image} alt={`${story.title} Rajasthan travel`} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h3">{story.title}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1.5 }}>{story.text}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Reveal>
          <Stack alignItems="center" spacing={2} sx={{ mt: 8, textAlign: 'center' }}>
            <Typography variant="overline" color="primary.dark">Start Your Journey</Typography>
            <Typography variant="h2">Let's Create Your Next Unforgettable Experience</Typography>
            <Typography color="text.secondary">Our team is ready to help plan a royal Rajasthan holiday, family vacation, romantic escape or customized India journey.</Typography>
            <CtaButtons context="about" />
            <Button component="a" href="/contact" endIcon={<EastRoundedIcon />}>Speak With Us</Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
