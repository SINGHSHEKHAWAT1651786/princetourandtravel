import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import AirportShuttleRoundedIcon from '@mui/icons-material/AirportShuttleRounded';
import RouteRoundedIcon from '@mui/icons-material/RouteRounded';
import FamilyRestroomRoundedIcon from '@mui/icons-material/FamilyRestroomRounded';
import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded';
import SourceHero from '../components/SourceHero';
import SectionHeading from '../components/SectionHeading';
import { rentalVehicles } from '../data/sourcePages';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

const rentalServices = [
  [AirportShuttleRoundedIcon, 'Airport Transfers', 'Comfortable pickup and drop services for airports and railway stations.'],
  [RouteRoundedIcon, 'Outstation Travel', 'Reliable vehicles for Rajasthan tours, interstate journeys and long-distance travel.'],
  [FamilyRestroomRoundedIcon, 'Family Tours', 'Spacious and comfortable vehicles for families and private holiday trips.'],
  [BusinessCenterRoundedIcon, 'Corporate Travel', 'Professional transportation solutions for business trips, meetings and corporate groups.'],
];

const rentalPromises = [
  ['Wide Vehicle Selection', 'Choose from SUVs, standard cars, luxury sedans, vans and coaches according to your requirements.'],
  ['Comfortable Journeys', 'Vehicle options are selected to provide a smooth, comfortable and convenient travel experience.'],
  ['Experienced Drivers', 'Travel with professional drivers familiar with Rajasthan, local routes and major tourist destinations.'],
  ['Flexible Travel Plans', 'Customize your vehicle, route, duration and travel plan according to your requirements.'],
];

export default function CarRental() {
  const groups = [...new Set(rentalVehicles.map((vehicle) => vehicle.group))];
  useDocumentMeta({
    title: `Car Rental With Driver | ${site.brand}`,
    description: 'Choose from SUVs, standard cars, luxury sedans, tempo travellers and luxury coaches for Rajasthan and India journeys.',
  });

  return (
    <>
      <SourceHero
        eyebrow="Premium Car Rental Service"
        title={<>Travel In Comfort, <Box component="span" sx={{ color: '#F4C84D' }}>Arrive In Style</Box></>}
        intro="Discover reliable and comfortable car rental services with Prince Tour & Travels. Choose from premium SUVs, standard cars, luxury sedans, tempo travellers and luxury coaches."
        image={`${import.meta.env.BASE_URL}images/prince/car-innova-crysta.jpg`}
        primaryLabel="Book Now"
        primaryHref="/booking-now"
        secondaryLabel="Enquire Now"
        secondaryHref="/contact"
      />
      <Box sx={{ bgcolor: 'secondary.main', color: '#fff' }}>
        <Container maxWidth="xl">
          <Grid container>
            {[
              ['15+', 'Vehicle Options'],
              ['24/7', 'Travel Assistance'],
              ['100%', 'Comfort Journey'],
            ].map(([value, label]) => (
              <Grid item xs={4} key={label} sx={{ py: 3, textAlign: 'center', borderRight: '1px solid rgba(255,255,255,.14)' }}>
                <Typography variant="h3" color="primary.main">{value}</Typography>
                <Typography variant="overline" sx={{ color: 'rgba(255,255,255,.72)' }}>{label}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="overline" color="primary.dark">Car rental with driver</Typography>
          <Typography variant="h2" sx={{ mt: 1 }}>The Right Car For Every Journey</Typography>
          <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>
            Whether you are planning a Rajasthan holiday, family vacation, business trip, airport transfer or long-distance journey, choose from comfortable SUVs, standard cars, premium luxury sedans, spacious vans and luxury coaches.
          </Typography>
        </Container>
      </Box>
      <Box component="section" id="vehicle-fleet" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="xl">
          <SectionHeading eyebrow="Our vehicle fleet" title="Choose Your Perfect Ride" intro="Select the vehicle category that best suits your group size, comfort requirements and travel style." align="center" />
          {groups.map((group, groupIndex) => (
            <Box key={group} sx={{ mb: 7 }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ sm: 'baseline' }} sx={{ mb: 3 }}>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.3rem' } }}>{group}</Typography>
                <Typography color="text.secondary">
                  {group === 'SUV Cars' ? 'Spacious, comfortable and perfect for family tours and Rajasthan road trips.' :
                    group === 'Standard Cars' ? 'Practical and comfortable cars for everyday travel and affordable sightseeing.' :
                      group === 'Luxury Cars' ? 'Premium sedans for executive travel, business trips and elegant journeys.' :
                        group === 'Van' ? 'Spacious group travel options for families, friends and larger tour groups.' :
                          'Premium group transportation for corporate travel, events and large tour groups.'}
                </Typography>
              </Stack>
              <Grid container spacing={2.5}>
                {rentalVehicles.filter((vehicle) => vehicle.group === group).map((vehicle, index) => (
                  <Grid item xs={12} sm={6} md={4} key={vehicle.name}>
                    <Box className="hover-card" sx={{ height: '100%', overflow: 'hidden', borderRadius: 3, bgcolor: '#fff', boxShadow: '0 12px 40px rgba(1,13,37,.08)' }}>
                      <Box className="zoom-frame" sx={{ position: 'relative', height: 245, bgcolor: '#f8f7f3' }}>
                        <Box component="img" src={vehicle.image} alt={`Hire ${vehicle.name}`} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        {vehicle.tag && <Chip label={vehicle.tag} sx={{ position: 'absolute', top: 14, left: 14, bgcolor: '#EDAC03', color: '#010D25', fontWeight: 700 }} />}
                      </Box>
                      <Box sx={{ p: 3 }}>
                        <Typography variant="overline" color="primary.dark">{String(index + 1).padStart(2, '0')} · {group}</Typography>
                        <Typography variant="h3" sx={{ mt: 1 }}>Hire {vehicle.name}</Typography>
                        <Grid container spacing={1.5} sx={{ mt: 1 }}>
                          <Grid item xs={6}>
                            <Typography variant="caption" color="text.secondary" display="block">Seating</Typography>
                            <Typography fontWeight={700}>{vehicle.seats}</Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="caption" color="text.secondary" display="block">Engine / type</Typography>
                            <Typography fontWeight={700}>{vehicle.engine}</Typography>
                          </Grid>
                        </Grid>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Heater · Air Conditioner · Wi-Fi Available</Typography>
                        <Button component="a" href={`/booking-now?car=${encodeURIComponent(vehicle.name)}`} variant="contained" endIcon={<EastRoundedIcon />} sx={{ mt: 2 }}>Book This {group === 'Luxury Coach' ? 'Vehicle' : 'Car'}</Button>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))}
        </Container>
      </Box>
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Box component="span" id="rental-services" sx={{ display: 'block', scrollMarginTop: { xs: '72px', md: '148px' } }} />
          <SectionHeading eyebrow="Our rental services" title="More Than Just A Car" intro="Complete travel solutions designed to make every journey comfortable and stress-free." align="center" />
          <Grid container spacing={2.5}>
            {rentalServices.map(([Icon, title, text]) => (
              <Grid item xs={12} sm={6} md={3} key={title}>
                <Box className="hover-card" sx={{ height: '100%', p: 3, border: '1px solid #E5E5E5', borderRadius: 3 }}>
                  <Box aria-hidden="true" sx={{ display: 'grid', placeItems: 'center', width: 56, height: 56, bgcolor: 'rgba(237,172,3,.12)', color: 'primary.dark', transition: 'background-color .3s ease, color .3s ease', '.hover-card:hover &': { bgcolor: 'secondary.main', color: 'primary.main' } }}>
                    <Icon sx={{ fontSize: 28 }} />
                  </Box>
                  <Typography variant="h3" sx={{ mt: 2 }}>{title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5 }}>{text}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ mt: 9 }}>
            <SectionHeading eyebrow="Why choose Prince Tour & Travels" title="Travel With Confidence" align="center" />
            <Grid container spacing={2.5}>
              {rentalPromises.map(([title, text], index) => (
                <Grid item xs={12} sm={6} md={3} key={title}>
                  <Box className="hover-card" sx={{ p: 3, height: '100%', bgcolor: 'background.default', borderRadius: 3 }}>
                    <Typography variant="overline" color="primary.dark">0{index + 1}</Typography>
                    <Typography variant="h3" sx={{ mt: 1 }}>{title}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1.5 }}>{text}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 7, md: 9 }, bgcolor: 'secondary.main', color: '#fff' }}>
        <Container maxWidth="xl">
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="overline" color="primary.main">Ready for your journey?</Typography>
              <Typography variant="h2" sx={{ mt: 1, color: '#fff' }}>Book Your Perfect Vehicle</Typography>
              <Typography sx={{ mt: 1.5, color: 'rgba(255,255,255,.75)', lineHeight: 1.8 }}>
                Tell us your travel dates, destination, number of passengers and preferred vehicle. Our team will help you choose the right car or coach for a comfortable journey.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction={{ xs: 'column', sm: 'row', md: 'column' }} spacing={1.5}>
                <Button component="a" href="/booking-now" variant="contained" endIcon={<EastRoundedIcon />}>Book Now</Button>
                <Button component="a" href="/contact-us" variant="outlined" endIcon={<EastRoundedIcon />} sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.6)' }}>Enquire Now</Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
