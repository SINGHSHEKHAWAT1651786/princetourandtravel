import { useParams, Navigate } from 'react-router-dom';
import { Box, Chip, Container, Grid, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import PageHero from '../components/PageHero';
import ClipImage from '../components/ClipImage';
import CtaButtons from '../components/CtaButtons';
import SectionHeading from '../components/SectionHeading';
import FareEstimator from '../components/FareEstimator';
import Reveal from '../components/Reveal';
import VehicleCard from '../components/VehicleCard';
import Faqs from '../components/Faqs';
import { getVehicle, vehicles } from '../data/vehicles';
import { site } from '../config/site';
import { dayMinimum, formatINR } from '../lib/fare';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function VehicleDetail() {
  const { slug } = useParams();
  const v = getVehicle(slug);
  useDocumentMeta(v ? { title: `${v.name} on Rent in ${site.city} – ₹${v.ratePerKm}/km | ${site.brand}`, description: `Book a ${v.name} with driver in ${site.city}. ₹${v.ratePerKm}/km, ${v.seats}. Local, airport and outstation rates. Call or WhatsApp.` } : {});
  if (!v) return <Navigate to="/fleet" replace />;

  const t = site.tariff;
  const related = vehicles.filter((x) => x.slug !== v.slug && (x.category === v.category || Math.abs(x.ratePerKm - v.ratePerKm) <= 5)).slice(0, 3);
  const faqs = [
    { q: `How much does a ${v.name} cost per day for outstation?`, a: `At least ${formatINR(dayMinimum(v))} a day: ${t.minKmPerDay} km × ₹${v.ratePerKm} plus ₹${t.driverAllowancePerDay} driver allowance. Tolls, parking and state tax are extra.` },
    { q: `How many people fit in a ${v.name}?`, a: `${v.seats}, with room for ${v.luggage}.` },
    { q: `Can I book a ${v.name} one way?`, a: 'Yes, on popular routes. Ask on WhatsApp for the one-way fare to your destination.' },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: `${v.name} rental with driver`,
    areaServed: site.city,
    provider: { '@type': 'LocalBusiness', name: site.brand, telephone: `+${site.phone}` },
    offers: { '@type': 'Offer', priceCurrency: 'INR', priceSpecification: { '@type': 'UnitPriceSpecification', price: v.ratePerKm, priceCurrency: 'INR', unitText: 'km' } },
  };

  return (
    <>
      <PageHero title={`${v.name} on rent in ${site.city}`} intro={v.pitch} crumbs={[{ label: 'Fleet', to: '/fleet' }, { label: v.name }]} />
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 5, md: 8 }}>
            <Grid item xs={12} md={7}>
              <ClipImage src={v.image} alt={`${v.name} taxi`} ratio="4 / 3" direction="center" />
            </Grid>
            <Grid item xs={12} md={5}>
              <Paper sx={{ p: { xs: 3, md: 4 }, borderRadius: 0, position: { md: 'sticky' }, top: 160, border: '1px solid rgba(18,22,31,.08)' }} elevation={0}>
                <Chip label={v.category} sx={{ fontWeight: 700, mb: 2 }} />
                <Typography variant="h2" component="p">₹{v.ratePerKm}<Box component="span" sx={{ fontSize: '1.2rem', color: 'text.secondary' }}>/km</Box></Typography>
                <Typography sx={{ color: 'text.secondary', mb: 3 }}>From {formatINR(dayMinimum(v))} a day outstation (min {t.minKmPerDay} km + ₹{t.driverAllowancePerDay} driver allowance)</Typography>
                <Stack spacing={1} sx={{ mb: 3 }}>
                  {[['Seats', v.seats], ['Luggage', v.luggage], ['Airport transfer', `${formatINR(v.airportFare)} one way`], ['Best for', v.bestFor.join(', ')]].map(([k, val]) => (
                    <Stack key={k} direction="row" justifyContent="space-between" sx={{ py: 1, borderBottom: '1px dashed rgba(18,22,31,.12)' }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>{k}</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, textAlign: 'right' }}>{val}</Typography>
                    </Stack>
                  ))}
                </Stack>
                <CtaButtons context={`vehicle_${v.slug}`} message={`Hi, I want to book a ${v.name} in ${site.city}`} direction="column" />
              </Paper>
            </Grid>
          </Grid>

          <Grid container spacing={{ xs: 5, md: 8 }} sx={{ mt: { xs: 2, md: 4 } }}>
            <Grid item xs={12} md={7}>
              <SectionHeading eyebrow="Rate card" title="Local packages" />
              <Reveal>
                <Paper data-reveal elevation={0} sx={{ borderRadius: 0, overflow: 'auto', border: '1px solid rgba(18,22,31,.08)' }}>
                  <Table>
                    <TableHead><TableRow><TableCell sx={{ fontWeight: 800 }}>Package</TableCell><TableCell sx={{ fontWeight: 800 }} align="right">Fare</TableCell></TableRow></TableHead>
                    <TableBody>
                      {Object.entries(v.local).map(([k, val]) => (
                        <TableRow key={k}><TableCell>{k.replace('/', ' / ')}</TableCell><TableCell align="right">{formatINR(val)}</TableCell></TableRow>
                      ))}
                      <TableRow><TableCell>Outstation (per km)</TableCell><TableCell align="right">₹{v.ratePerKm} · min {t.minKmPerDay} km/day</TableCell></TableRow>
                      <TableRow><TableCell>Driver allowance</TableCell><TableCell align="right">{formatINR(t.driverAllowancePerDay)} / day</TableCell></TableRow>
                      <TableRow><TableCell>Night charge</TableCell><TableCell align="right">{formatINR(t.nightChargePerNight)} / night</TableCell></TableRow>
                    </TableBody>
                  </Table>
                </Paper>
              </Reveal>
            </Grid>
            <Grid item xs={12} md={5}>
              <SectionHeading eyebrow="Included" title="What you get" />
              <Reveal>
                {v.features.map((f) => (
                  <Stack data-reveal key={f} direction="row" spacing={1.5} alignItems="center" sx={{ py: 1 }}><CheckRoundedIcon color="primary" /><Typography>{f}</Typography></Stack>
                ))}
                {t.exclusions.map((f) => (
                  <Stack data-reveal key={f} direction="row" spacing={1.5} alignItems="center" sx={{ py: 1, color: 'text.secondary' }}><CloseRoundedIcon /><Typography>{f} (extra, at actuals)</Typography></Stack>
                ))}
              </Reveal>
            </Grid>
          </Grid>

          <Box sx={{ mt: { xs: 10, md: 14 } }}>
            <SectionHeading eyebrow="Estimate" title={`Work out your ${v.name} fare`} />
            <FareEstimator key={v.slug} defaultVehicle={v.slug} />
          </Box>

          <Grid container spacing={{ xs: 5, md: 8 }} sx={{ mt: { xs: 6, md: 10 } }}>
            <Grid item xs={12} md={5}><SectionHeading eyebrow="FAQ" title={`${v.name} questions`} /></Grid>
            <Grid item xs={12} md={7}><Reveal><Faqs items={faqs} /></Reveal></Grid>
          </Grid>

          {related.length > 0 && (
            <Box sx={{ mt: { xs: 10, md: 14 } }}>
              <SectionHeading eyebrow="Also consider" title="Similar vehicles" />
              <Reveal deps={[v.slug]}>
                <Grid container spacing={3}>
                  {related.map((r) => <Grid item xs={12} sm={6} lg={4} key={r.slug}><VehicleCard vehicle={r} /></Grid>)}
                </Grid>
              </Reveal>
            </Box>
          )}
        </Container>
      </Box>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
