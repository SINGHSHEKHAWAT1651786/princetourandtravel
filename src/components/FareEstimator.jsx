import { useMemo, useState } from 'react';
import { Box, Button, Divider, MenuItem, Paper, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { vehicles } from '../data/vehicles';
import { site } from '../config/site';
import { estimateFare, formatINR } from '../lib/fare';
import { whatsappLink, track } from '../lib/links';

/**
 * Live outstation fare estimate:
 * max(trip km, days × 300) × rate + days × driver allowance + nights × night charge.
 */
export default function FareEstimator({ defaultVehicle = 'innova-crysta' }) {
  const [slug, setSlug] = useState(defaultVehicle);
  const [km, setKm] = useState(280);
  const [days, setDays] = useState(2);
  const [trip, setTrip] = useState('round');
  const [destination, setDestination] = useState('');

  const vehicle = vehicles.find((v) => v.slug === slug) ?? vehicles[0];
  const f = useMemo(() => estimateFare({ km, days, vehicle, roundTrip: trip === 'round' }), [km, days, vehicle, trip]);

  const message = [
    `Hi, I'd like a quote:`,
    `Vehicle: ${vehicle.name}`,
    `From: ${site.city}${destination ? ` to ${destination}` : ''}`,
    `Trip: ${trip === 'round' ? 'Round trip' : 'One way'}, ${days} day(s), about ${km} km one way`,
    `Estimate on site: ${formatINR(f.total)} + tolls/parking/state tax`,
  ].join('\n');

  const row = (label, value, strong) => (
    <Stack direction="row" justifyContent="space-between" sx={{ py: 0.75 }}>
      <Typography variant="body2" sx={{ color: strong ? '#fff' : 'rgba(255,255,255,.7)' }}>{label}</Typography>
      <Typography variant="body2" sx={{ fontWeight: strong ? 800 : 600 }}>{value}</Typography>
    </Stack>
  );

  return (
    <Paper elevation={0} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' }, overflow: 'hidden', borderRadius: 0, border: '1px solid rgba(18,22,31,.08)' }}>
      <Stack spacing={2.5} sx={{ p: { xs: 3, md: 5 } }}>
        <TextField select label="Vehicle" value={slug} onChange={(e) => setSlug(e.target.value)}>
          {vehicles.map((v) => (
            <MenuItem key={v.slug} value={v.slug}>{v.name} — ₹{v.ratePerKm}/km · {v.seats}</MenuItem>
          ))}
        </TextField>
        <TextField label="Destination (optional)" placeholder="e.g. Udaipur" value={destination} onChange={(e) => setDestination(e.target.value)} />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="Distance one way (km)" type="number" inputProps={{ min: 0, max: 3000 }} value={km} onChange={(e) => setKm(Math.max(0, Number(e.target.value)))} />
          <TextField label="Days" type="number" inputProps={{ min: 1, max: 30 }} value={days} onChange={(e) => setDays(Math.min(30, Math.max(1, Number(e.target.value))))} />
        </Stack>
        <ToggleButtonGroup exclusive value={trip} onChange={(_, v) => v && setTrip(v)} fullWidth color="primary">
          <ToggleButton value="round" sx={{ fontWeight: 700, textTransform: 'none' }}>Round trip</ToggleButton>
          <ToggleButton value="oneway" sx={{ fontWeight: 700, textTransform: 'none' }}>One way</ToggleButton>
        </ToggleButtonGroup>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Tip: use Google Maps for the road distance from {site.city}. Estimates are indicative; your confirmed quote may differ.
        </Typography>
      </Stack>

      <Box sx={{ bgcolor: 'secondary.main', color: '#fff', p: { xs: 3, md: 5 }, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="overline" sx={{ color: 'primary.main' }}>Estimated fare</Typography>
        <Typography variant="h2" component="p" sx={{ my: 1 }} aria-live="polite">{formatINR(f.total)}</Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,.6)', mb: 2 }}>+ tolls, parking & state tax at actuals</Typography>
        <Divider sx={{ borderColor: 'rgba(255,255,255,.12)' }} />
        {row('Trip distance', `${f.tripKm.toLocaleString('en-IN')} km`)}
        {row(`Minimum (${days} × ${site.tariff.minKmPerDay} km)`, `${f.minKm.toLocaleString('en-IN')} km`)}
        {row(`Billed km × ₹${vehicle.ratePerKm}`, `${f.billedKm.toLocaleString('en-IN')} km = ${formatINR(f.kmCharge)}`)}
        {row(`Driver allowance (${days} day${days > 1 ? 's' : ''})`, formatINR(f.driver))}
        {f.nights > 0 && row(`Night charge (${days - 1})`, formatINR(f.nights))}
        <Divider sx={{ borderColor: 'rgba(255,255,255,.12)', my: 1 }} />
        {row('Total estimate', formatINR(f.total), true)}
        {f.usedMinimum && (
          <Typography variant="caption" sx={{ color: 'primary.main', mt: 1 }}>
            Your trip is shorter than the daily minimum, so the minimum km is billed.
          </Typography>
        )}
        <Button
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener"
          onClick={() => track('fare_estimate_whatsapp', { vehicle: vehicle.name, total: Math.round(f.total) })}
          variant="contained"
          color="success"
          className="btn-fill"
          style={{ '--fill': '#fff', '--fill-text': '#06351A' }}
          startIcon={<WhatsAppIcon />}
          sx={{ mt: 3 }}
        >
          Send this quote on WhatsApp
        </Button>
      </Box>
    </Paper>
  );
}
