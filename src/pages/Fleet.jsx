import { useState } from 'react';
import { Box, Chip, Container, Grid, Stack } from '@mui/material';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import VehicleCard from '../components/VehicleCard';
import { vehicles, categories } from '../data/vehicles';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function Fleet() {
  const [cat, setCat] = useState('All');
  useDocumentMeta({ title: `Car Rental Fleet in ${site.city} – Sedans, SUVs, Tempo Travellers | ${site.brand}`, description: `Choose from sedans, SUVs, tempo travellers and Urbania vans with driver in ${site.city}. Per-km rates and full rate cards.` });
  const list = vehicles.filter((v) => cat === 'All' || v.category === cat).sort((a, b) => a.ratePerKm - b.ratePerKm);
  return (
    <>
      <PageHero title="Our fleet" intro={`Every car comes with a driver, a clean cabin and a written fare. Sorted by price, lowest first.`} crumbs={[{ label: 'Fleet' }]} />
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Stack direction="row" spacing={1} sx={{ mb: 4, overflowX: 'auto', pb: 1 }}>
            {['All', ...categories].map((c) => (
              <Chip key={c} label={c} clickable onClick={() => setCat(c)} color={cat === c ? 'secondary' : 'default'} variant={cat === c ? 'filled' : 'outlined'} sx={{ fontWeight: 700, px: 1 }} />
            ))}
          </Stack>
          <Reveal deps={[cat]}>
            <Grid container spacing={3}>
              {list.map((v) => (
                <Grid item xs={12} sm={6} lg={4} key={v.slug}><VehicleCard vehicle={v} /></Grid>
              ))}
            </Grid>
          </Reveal>
        </Container>
      </Box>
    </>
  );
}
