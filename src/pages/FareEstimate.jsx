import { Box, Container } from '@mui/material';
import PageHero from '../components/PageHero';
import FareEstimator from '../components/FareEstimator';
import Faqs from '../components/Faqs';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { faqs } from '../data/content';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function FareEstimate() {
  useDocumentMeta({ title: `Taxi Fare Calculator ${site.city} – Outstation Cab Fare | ${site.brand}`, description: `Estimate your outstation taxi fare from ${site.city} by vehicle, distance and days. Transparent per-km pricing.` });
  return (
    <>
      <PageHero title="Fare estimate" intro={`Pick a car, enter the distance and days. Billed km = the greater of actual km or ${site.tariff.minKmPerDay} km per day.`} image={`${import.meta.env.BASE_URL}images/places/himalaya.jpg`} crumbs={[{ label: 'Fare Estimate' }]} />
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <FareEstimator />
          <Box sx={{ mt: { xs: 8, md: 12 } }}>
            <SectionHeading eyebrow="How fares work" title="Pricing questions" />
            <Reveal><Faqs items={faqs} /></Reveal>
          </Box>
        </Container>
      </Box>
    </>
  );
}
