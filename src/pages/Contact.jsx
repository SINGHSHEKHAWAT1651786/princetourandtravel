import { Box, Button, Container, Grid, Link, Paper, Stack, Typography } from '@mui/material';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import SourceHero from '../components/SourceHero';
import EnquiryForm from '../components/EnquiryForm';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { site, telLink } from '../config/site';
import { whatsappLink } from '../lib/links';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function Contact() {
  useDocumentMeta({
    title: `Contact Us | ${site.brand}`,
    description: 'Contact Prince Tour & Travels for Rajasthan tours, private transportation, luxury experiences and customized journeys.',
  });
  const items = [
    { icon: PhoneRoundedIcon, label: 'Call Us', title: 'Phone Number', value: site.phoneDisplay, href: telLink, detail: 'Call our travel experts for assistance.' },
    { icon: MailRoundedIcon, label: 'Email Us', title: 'Email Address', value: site.email, href: `mailto:${site.email}`, detail: 'Send us your travel requirements.' },
    { icon: PlaceRoundedIcon, label: 'Our Office', title: 'Office Address', value: site.address, detail: 'Rajasthan Travel Specialists.' },
    { icon: WhatsAppIcon, label: 'WhatsApp', title: 'Quick Assistance', value: 'Chat with our team', href: whatsappLink('Hello, I would like help planning a Rajasthan journey.'), detail: 'Quick travel assistance on WhatsApp.' },
    { icon: ScheduleRoundedIcon, label: 'Office Hours', title: 'Working Hours', value: site.hours, detail: 'Sunday by appointment.' },
    { icon: SupportAgentRoundedIcon, label: 'Travel Assistance', title: 'Private Travel Concierge', value: 'Personalized journey planning', detail: 'Assistance with tours, transportation and customized holidays.' },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: site.brand,
    telephone: `+${site.phone}`,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      addressLocality: site.city,
      addressRegion: site.state,
      postalCode: site.postalCode,
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Sa 10:00-19:00',
  };
  return (
    <>
      <SourceHero
        eyebrow="Prince Tour & Travels"
        title={<>Let's Plan Your <Box component="span" sx={{ color: '#F4C84D' }}>Rajasthan Journey</Box></>}
        intro="Planning a memorable Rajasthan holiday? Our travel experts are here to help with personalized tours, private transportation, luxury experiences and customized journeys."
        image={`${import.meta.env.BASE_URL}images/prince/royal-rajasthan.jpg`}
        animateContent
        primaryLabel="Get In Touch"
        primaryHref="#contact-details"
        secondaryLabel="Plan Your Trip"
        secondaryHref="#enquiry"
        primaryButtonSx={{
          transition: 'background-color .25s ease, color .25s ease, transform .25s ease, box-shadow .25s ease',
          '&:hover, &:focus-visible': { bgcolor: '#021942', color: '#fff', transform: 'translateY(-2px)', boxShadow: '0 10px 24px rgba(1,13,37,.2)' },
          '& .MuiButton-endIcon': { transition: 'transform .25s ease, color .25s ease' },
          '&:hover .MuiButton-endIcon, &:focus-visible .MuiButton-endIcon': { color: '#EDAC03', transform: 'translateX(3px)' },
        }}
        secondaryButtonSx={{
          transition: 'background-color .25s ease, border-color .25s ease, color .25s ease, transform .25s ease, box-shadow .25s ease',
          '&:hover, &:focus-visible': { bgcolor: '#EDAC03', borderColor: '#EDAC03', color: '#010D25', transform: 'translateY(-2px)', boxShadow: '0 10px 24px rgba(237,172,3,.2)' },
        }}
      />
      <Box component="section" sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Get in touch" title="We're Here To Help You" intro="Contact us by phone, email or WhatsApp and tell us about your travel plans. We can help with destinations, accommodation, transportation and experiences." align="center" />
          <Reveal component={Grid} container spacing={2.5} id="contact-details" stagger={0.12}>
            {items.map(({ icon: Icon, label, title, value, href, detail }) => (
              <Grid item xs={12} sm={6} md={4} key={label} data-reveal>
                <Paper elevation={0} className="hover-card contact-card" sx={{ p: 3, height: '100%', border: '1px solid #E5E5E5', borderRadius: 3 }}>
                  <Box className="contact-card-icon" sx={{ width: 50, height: 50, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'secondary.main', color: 'primary.main' }}><Icon /></Box>
                  <Typography variant="overline" color="primary.dark" sx={{ display: 'block', mt: 2 }}>{label}</Typography>
                  <Typography variant="h3" sx={{ mt: 0.5 }}>{title}</Typography>
                  {href
                    ? <Link href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" underline="hover" sx={{ display: 'block', mt: 1, fontWeight: 700, overflowWrap: 'anywhere' }}>{value}</Link>
                    : <Typography sx={{ mt: 1, fontWeight: 700 }}>{value}</Typography>}
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{detail}</Typography>
                </Paper>
              </Grid>
            ))}
          </Reveal>
        </Container>
      </Box>
      <Box component="section" id="enquiry" sx={{ py: { xs: 7, md: 10 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <Reveal component={Grid} container spacing={{ xs: 5, md: 8 }} alignItems="start" stagger={0.16}>
            <Grid item xs={12} md={5} data-reveal>
              <Typography variant="overline" color="primary.dark">Visit Rajasthan</Typography>
              <Typography variant="h2" sx={{ mt: 1 }}>Your Rajasthan Journey Starts Here</Typography>
              <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
                Based in Jaipur, Rajasthan, Prince Tour & Travels specializes in creating memorable journeys across Rajasthan and beyond.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
                <Button
                  href={telLink}
                  startIcon={<PhoneRoundedIcon />}
                  variant="contained"
                  sx={{
                    transition: 'background-color .25s ease, color .25s ease, transform .25s ease, box-shadow .25s ease',
                    '&:hover, &:focus-visible': { bgcolor: '#021942', color: '#fff', transform: 'translateY(-2px)', boxShadow: '0 10px 24px rgba(1,13,37,.2)' },
                    '& .MuiButton-startIcon': { transition: 'color .25s ease, transform .25s ease' },
                    '&:hover .MuiButton-startIcon, &:focus-visible .MuiButton-startIcon': { color: '#EDAC03', transform: 'translateX(2px)' },
                  }}
                >
                  Call Us
                </Button>
                <Button
                  href={whatsappLink('Hello, I would like to plan a Rajasthan journey.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<WhatsAppIcon />}
                  variant="outlined"
                  sx={{
                    transition: 'background-color .25s ease, border-color .25s ease, color .25s ease, transform .25s ease, box-shadow .25s ease',
                    '&:hover, &:focus-visible': { bgcolor: '#25D366', borderColor: '#25D366', color: '#fff', transform: 'translateY(-2px)', boxShadow: '0 10px 24px rgba(37,211,102,.22)' },
                    '& .MuiButton-startIcon': { transition: 'transform .25s ease' },
                    '&:hover .MuiButton-startIcon, &:focus-visible .MuiButton-startIcon': { transform: 'translateX(2px)' },
                  }}
                >
                  WhatsApp
                </Button>
              </Stack>
              {import.meta.env.MODE === 'artifact' ? (
                <Button href={site.mapLink} target="_blank" rel="noopener noreferrer" sx={{ mt: 2, pl: 0 }}>Open Jaipur map →</Button>
              ) : (
                <Box sx={{ mt: 4, height: 300, overflow: 'hidden', borderRadius: 3 }}>
                  <iframe title={`Map to ${site.brand}`} src={site.mapEmbed} width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                </Box>
              )}
            </Grid>
            <Grid item xs={12} md={7} data-reveal>
              <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 3, border: '1px solid #E5E5E5' }}>
                <Typography variant="overline" color="primary.dark">Enquiry now</Typography>
                <Typography variant="h3" sx={{ mt: 1, mb: 3 }}>Tell Us About Your Journey</Typography>
                <EnquiryForm />
              </Paper>
            </Grid>
          </Reveal>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="How We Can Help" title="Your Travel, Our Expertise" align="center" />
          <Reveal component={Grid} container spacing={2.5} stagger={0.12}>
            {[
              ['Rajasthan Tours', 'Explore Jaipur, Udaipur, Jodhpur, Jaisalmer, Pushkar and Rajasthan’s magnificent heritage.'],
              ['Customized Holidays', 'Personalized itineraries designed around your interests, travel style and schedule.'],
              ['Private Transportation', 'Comfortable cars, professional drivers and convenient private sightseeing services.'],
              ['Luxury Experiences', 'Discover royal heritage, desert adventures, cultural experiences and luxury escapes.'],
            ].map(([title, text], index) => (
              <Grid item xs={12} sm={6} md={3} key={title} data-reveal>
                <Box className="hover-card" sx={{ p: 3, height: '100%', bgcolor: 'background.default', borderRadius: 3 }}>
                  <Typography variant="overline" color="primary.dark">0{index + 1}</Typography>
                  <Typography variant="h3" sx={{ mt: 1 }}>{title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5 }}>{text}</Typography>
                </Box>
              </Grid>
            ))}
          </Reveal>
        </Container>
      </Box>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
