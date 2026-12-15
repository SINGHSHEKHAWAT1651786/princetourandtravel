import { Navigate, useParams } from 'react-router-dom';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SourceHero from '../components/SourceHero';
import SectionHeading from '../components/SectionHeading';
import { sourceTours } from '../data/sourceTours';
import { sourceDesertSchedule, sourceTourDayParts } from '../data/sourceTourItineraries';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

const tourInclusions = [
  'Private comfortable vehicle with experienced driver',
  'Airport / railway station pickup and drop assistance',
  'Hotel accommodation as selected in the package',
  'Daily sightseeing according to the itinerary',
  'Flexible itinerary customization options',
  'Travel assistance throughout the journey',
];

const reasons = [
  ['Local Expertise', 'Get destination knowledge and practical travel assistance from experienced professionals.'],
  ['Private Travel', 'Enjoy a comfortable private journey with flexibility to travel at your preferred pace.'],
  ['Customized Plans', 'Modify destinations, hotels, sightseeing and duration according to your requirements.'],
  ['Complete Assistance', 'From arrival to departure, our team helps make your journey smooth and memorable.'],
];

export default function PackageDetail() {
  const { slug } = useParams();
  const tour = sourceTours.find((item) => item.slug === slug);
  useDocumentMeta(tour ? { title: `${tour.name} | ${site.brand}`, description: tour.description } : {});
  if (!tour) return <Navigate to="/rajasthan-tour-packages" replace />;

  const desert = tour.slug === 'jaisalmer-desert-experience';
  return (
    <>
      <SourceHero
        eyebrow={tour.eyebrow}
        title={tour.title}
        intro={tour.description}
        image={tour.image}
        primaryLabel={desert ? 'Book Your Experience' : 'Plan This Tour'}
        primaryHref={`/booking-now?package=${encodeURIComponent(tour.name)}`}
        secondaryLabel="Enquiry Now"
        secondaryHref="/contact"
      />
      {tour.stats && (
        <Box sx={{ bgcolor: 'secondary.main', color: '#fff' }}>
          <Container maxWidth="xl">
            <Grid container>
              {tour.stats.map(([value, label]) => (
                <Grid item xs={4} md={4} key={label} sx={{ py: 3, px: 2, borderRight: '1px solid rgba(255,255,255,.15)' }}>
                  <Typography variant="overline" sx={{ color: 'rgba(255,255,255,.65)' }}>{label}</Typography>
                  <Typography variant="h3" sx={{ color: '#fff', mt: 0.5 }}>{value}</Typography>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" color="primary.dark">{desert ? 'Experience the Thar' : 'A Journey Through India'}</Typography>
              <Typography variant="h2" sx={{ mt: 1 }}>{tour.name}</Typography>
              <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>{tour.overview}</Typography>
              <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
                This journey can be adjusted to your travel dates, group size, hotel category, vehicle choice and sightseeing preferences. Contact our team to customize your route.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box component="img" src={tour.image} alt={tour.name} loading="lazy" sx={{ width: '100%', height: { xs: 280, md: 430 }, objectFit: 'cover', borderRadius: 3 }} />
            </Grid>
          </Grid>
        </Container>
      </Box>
      {tour.overviewFacts && (
        <Box component="section" sx={{ py: { xs: 7, md: 9 }, bgcolor: 'background.default' }}>
          <Container maxWidth="xl">
            <SectionHeading eyebrow="Tour overview" title="Your Journey At A Glance" align="center" />
            <Grid container spacing={2}>
              {tour.overviewFacts.map(([label, value]) => (
                <Grid item xs={12} sm={6} md={3} key={label}>
                  <Box className="hover-card" sx={{ p: 2.5, height: '100%', bgcolor: '#fff', borderRadius: 2, border: '1px solid #E5E5E5' }}>
                    <Typography variant="overline" color="primary.dark">{label}</Typography>
                    <Typography variant="h3" sx={{ mt: 0.75 }}>{value}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow={desert ? 'One-day desert itinerary' : 'Day by day journey'}
            title={desert ? 'A Day In The Golden Desert' : 'Explore Every Day, Experience Every Night'}
            intro={desert ? 'Follow an afternoon of desert camp, camel safari, sunset, local culture and dinner beneath the Thar sky.' : 'A carefully designed itinerary combining sightseeing, cultural experiences, leisure time and comfortable stays.'}
            align="center"
          />
          {desert ? (
            <Stack spacing={2.5}>
              {sourceDesertSchedule.map(([time, category, title, description], index) => (
                <Box className="hover-card" key={title} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '160px 1fr' }, borderRadius: 3, bgcolor: '#fff', overflow: 'hidden', boxShadow: '0 8px 30px rgba(1,13,37,.06)' }}>
                  <Box sx={{ p: 2.5, bgcolor: 'secondary.main', color: '#fff', display: 'flex', flexDirection: { xs: 'row', md: 'column' }, gap: { xs: 2, md: 0.5 }, alignItems: { xs: 'center', md: 'flex-start' }, justifyContent: { xs: 'flex-start', md: 'center' } }}>
                    <Typography variant="h3" color="primary.main">{String(index + 1).padStart(2, '0')}</Typography>
                    <Typography variant="overline" sx={{ color: 'rgba(255,255,255,.8)' }}>{time}</Typography>
                    <Typography variant="caption" sx={{ display: { xs: 'none', md: 'block' }, color: 'rgba(255,255,255,.65)' }}>{category}</Typography>
                  </Box>
                  <Box sx={{ p: { xs: 2.5, md: 3.5 } }}>
                    <Typography variant="overline" color="primary.dark">{category}</Typography>
                    <Typography variant="h3" sx={{ mt: 0.5 }}>{title}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1.25, lineHeight: 1.8 }}>{description}</Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          ) : (
            <Stack spacing={2.5}>
              {tour.itinerary.map(([route, title, description], index) => {
                const [dayTitle, dayDescription, dayHighlights, nightTitle, nightDescription] = sourceTourDayParts[tour.slug]?.[index] || [];
                return (
                  <Box className="hover-card" key={`${route}-${title}`} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '140px 1fr' }, borderRadius: 3, bgcolor: '#fff', overflow: 'hidden', boxShadow: '0 8px 30px rgba(1,13,37,.06)' }}>
                    <Box sx={{ p: 2.5, bgcolor: 'secondary.main', color: '#fff', display: 'flex', flexDirection: { xs: 'row', md: 'column' }, gap: { xs: 2, md: 0 }, alignItems: { xs: 'center', md: 'flex-start' }, justifyContent: { xs: 'flex-start', md: 'center' } }}>
                      <Typography variant="h3" color="primary.main">{String(index + 1).padStart(2, '0')}</Typography>
                      <Typography variant="overline" sx={{ mt: { md: 1 }, color: 'rgba(255,255,255,.8)' }}>{route}</Typography>
                    </Box>
                    <Box sx={{ p: { xs: 2.5, md: 3.5 } }}>
                      <Typography variant="overline" color="primary.dark">Day {String(index + 1).padStart(2, '0')} / {String(tour.itinerary.length).padStart(2, '0')}</Typography>
                      <Typography variant="h3" sx={{ mt: 0.5 }}>{title}</Typography>
                      {!dayTitle ? (
                        <Typography color="text.secondary" sx={{ mt: 1.25, lineHeight: 1.8 }}>{description}</Typography>
                      ) : (
                        <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
                          <Grid item xs={12} md={6}>
                            <Box sx={{ height: '100%', p: { xs: 2, md: 2.5 }, bgcolor: 'background.default', borderRadius: 2 }}>
                              <Typography variant="overline" color="primary.dark">Day · {dayTitle}</Typography>
                              <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.8 }}>{dayDescription}</Typography>
                              <Stack component="ul" spacing={0.5} sx={{ pl: 2.5, mb: 0, color: 'text.secondary' }}>
                                {dayHighlights.map((highlight) => <Typography component="li" key={highlight} variant="body2">{highlight}</Typography>)}
                              </Stack>
                            </Box>
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Box sx={{ height: '100%', p: { xs: 2, md: 2.5 }, border: '1px solid #E5E5E5', borderRadius: 2 }}>
                              <Typography variant="overline" color="primary.dark">Night · {nightTitle}</Typography>
                              <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.8 }}>{nightDescription}</Typography>
                            </Box>
                          </Grid>
                        </Grid>
                      )}
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          )}
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Destination highlights" title="What Makes This Journey Special?" align="center" />
          <Grid container spacing={2.5}>
            {tour.highlights.map(([name, text, highlightImage], index) => (
              <Grid item xs={12} sm={6} md={3} key={name}>
                <Box className="hover-card" sx={{ height: '100%', overflow: 'hidden', bgcolor: 'background.default', borderRadius: 3 }}>
                  {highlightImage && (
                    <Box className="zoom-frame" sx={{ height: 190 }}>
                      <Box component="img" src={highlightImage} alt={name} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                  )}
                  <Box sx={{ p: 3 }}>
                    <Typography variant="overline" color="primary.dark">0{index + 1}</Typography>
                    <Typography variant="h3" sx={{ mt: 1 }}>{name}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1.5 }}>{text}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ mt: 8 }}>
            <SectionHeading eyebrow="Unforgettable experiences" title="More Than Just Sightseeing" align="center" />
            <Grid container spacing={1.5}>
              {tour.experiences.map((experience) => (
                <Grid item xs={12} sm={6} md={4} key={experience}>
                  <Box className="hover-card" sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                    <Typography sx={{ fontWeight: 700 }}>✦ &nbsp;{experience}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <Grid container spacing={5}>
            <Grid item xs={12} md={6}>
              <Typography variant="overline" color="primary.dark">Tour inclusions</Typography>
              <Typography variant="h2" sx={{ mt: 1, mb: 3 }}>Everything You Need For A Comfortable Journey</Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>Customize your package according to travel preferences, hotel category, vehicle choice and sightseeing requirements.</Typography>
              <Stack spacing={1.5}>
                {(desert ? tour.experiences : tourInclusions).map((item) => <Typography key={item} sx={{ fontWeight: 500 }}>✓ &nbsp;{item}</Typography>)}
              </Stack>
              <Button component="a" href={`/booking-now?package=${encodeURIComponent(tour.name)}`} variant="contained" endIcon={<EastRoundedIcon />} sx={{ mt: 3 }}>Customize This Tour</Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="overline" color="primary.dark">Why travel with us</Typography>
              <Typography variant="h2" sx={{ mt: 1, mb: 3 }}>Travel With Confidence</Typography>
              <Grid container spacing={2}>
                {reasons.map(([title, text], index) => (
                  <Grid item xs={12} sm={6} key={title}>
                    <Box className="hover-card" sx={{ p: 2.5, height: '100%', bgcolor: '#fff', borderRadius: 2 }}>
                      <Typography variant="overline" color="primary.dark">0{index + 1}</Typography>
                      <Typography variant="h3" sx={{ mt: 0.5 }}>{title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{text}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="overline" color="primary.dark">Your journey starts here</Typography>
          <Typography variant="h2" sx={{ mt: 1 }}>Ready To Explore {tour.name}?</Typography>
          <Typography color="text.secondary" sx={{ mt: 2 }}>Tell us your travel dates, preferred stays and interests — we will help create a personalized itinerary.</Typography>
          <Button component="a" href={`/booking-now?package=${encodeURIComponent(tour.name)}`} variant="contained" endIcon={<EastRoundedIcon />} sx={{ mt: 3 }}>Book Your Journey</Button>
        </Container>
      </Box>
    </>
  );
}
