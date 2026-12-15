import { useState } from 'react';
import { Alert, Box, Button, Container, Grid, Paper, Stack, TextField, Typography } from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { curatedJourneys } from '../data/princeHome';
import { rentalVehicles } from '../data/sourcePages';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

const initialForm = {
  arrival: '',
  departure: '',
  adults: '',
  people: '',
  car: '',
  package: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  country: '',
};

const steps = ['Journey Details', 'Travel Preferences', 'Your Details'];
const suggestedCountries = ['Australia', 'Canada', 'France', 'Germany', 'India', 'Italy', 'Japan', 'New Zealand', 'Spain', 'United Kingdom', 'United States'];

export default function BookingNow() {
  const [form, setForm] = useState(() => {
    const query = new URLSearchParams(window.location.search);
    const requestedCar = query.get('car') || '';
    const requestedPackage = query.get('package') || '';
    const car = rentalVehicles.find((vehicle) => vehicle.name.toLowerCase() === requestedCar.toLowerCase())?.name || '';
    const packageName = curatedJourneys.find((journey) => journey.title.toLowerCase() === requestedPackage.toLowerCase())?.title || '';
    return { ...initialForm, car, package: packageName };
  });
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useDocumentMeta({
    title: `Booking Now | ${site.brand}`,
    description: 'Share your dates, travel group and preferences with Prince Tour & Travels to plan a customized Rajasthan or India journey.',
  });

  const setField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const advance = () => {
    setError('');
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };
  const previous = () => {
    setError('');
    setStep((current) => Math.max(current - 1, 0));
  };
  const submit = (event) => {
    event.preventDefault();
    if (!form.firstName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter your first name, a valid email address and a 10-digit phone number.');
      return;
    }

    const lines = [
      'Journey enquiry — Prince Tour & Travels',
      `Name: ${form.firstName} ${form.lastName}`.trim(),
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      form.country && `Country: ${form.country}`,
      form.arrival && `Arrival: ${form.arrival}`,
      form.departure && `Departure: ${form.departure}`,
      form.adults && `Adults: ${form.adults}`,
      form.people && `Total people: ${form.people}`,
      form.car && `Preferred car: ${form.car}`,
      form.package && `Tour package: ${form.package}`,
    ].filter(Boolean);
    const url = `https://wa.me/${site.phone}?text=${encodeURIComponent(lines.join('\n'))}`;
    setError('');
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Box component="section" sx={{ minHeight: '65vh', py: { xs: 7, md: 11 }, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 4, md: 6 }, borderRadius: 3, border: '1px solid #E5E5E5' }}>
          <Typography variant="h2" sx={{ mb: 4 }}>Rupam Bagh Hotel</Typography>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 4 }}>
            {steps.map((label, index) => (
              <Stack key={label} direction="row" alignItems="center" sx={{ flex: index < steps.length - 1 ? 1 : 'none' }}>
                <Box sx={{ width: 34, height: 34, flex: '0 0 auto', display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: index <= step ? 'primary.main' : '#E5E5E5', color: index <= step ? '#010D25' : 'text.secondary', fontWeight: 700 }}>
                  {index + 1}
                </Box>
                {index < steps.length - 1 && <Box sx={{ height: 2, flex: 1, mx: 1.5, bgcolor: index < step ? 'primary.main' : '#E5E5E5' }} />}
              </Stack>
            ))}
          </Stack>

          <form onSubmit={submit} noValidate>
            <Grid container spacing={2}>
              {step === 0 && (
                <>
                  <Grid item xs={12} sm={6}><TextField label="Date Arrival" type="date" InputLabelProps={{ shrink: true }} value={form.arrival} onChange={setField('arrival')} fullWidth /></Grid>
                  <Grid item xs={12} sm={6}><TextField label="Date Departure" type="date" InputLabelProps={{ shrink: true }} value={form.departure} onChange={setField('departure')} fullWidth /></Grid>
                  <Grid item xs={12} sm={6}><TextField label="Adults" type="number" inputProps={{ min: 1 }} value={form.adults} onChange={setField('adults')} fullWidth /></Grid>
                  <Grid item xs={12} sm={6}><TextField label="No. Of Person" type="number" inputProps={{ min: 1 }} value={form.people} onChange={setField('people')} fullWidth /></Grid>
                </>
              )}

              {step === 1 && (
                <>
                  <Grid item xs={12} sm={6}>
                    <TextField label="Car Name" value={form.car} onChange={setField('car')} inputProps={{ list: 'booking-car-options' }} fullWidth />
                    <datalist id="booking-car-options">{rentalVehicles.map((vehicle) => <option key={vehicle.name} value={vehicle.name} />)}</datalist>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField label="Tour Package name" value={form.package} onChange={setField('package')} inputProps={{ list: 'booking-package-options' }} fullWidth />
                    <datalist id="booking-package-options">{curatedJourneys.map((journey) => <option key={journey.title} value={journey.title} />)}</datalist>
                  </Grid>
                </>
              )}

              {step === 2 && (
                <>
                  <Grid item xs={12} sm={6}><TextField label="First name" required value={form.firstName} onChange={setField('firstName')} autoComplete="given-name" fullWidth /></Grid>
                  <Grid item xs={12} sm={6}><TextField label="Last name" value={form.lastName} onChange={setField('lastName')} autoComplete="family-name" fullWidth /></Grid>
                  <Grid item xs={12} sm={6}><TextField label="Email" required type="email" value={form.email} onChange={setField('email')} autoComplete="email" fullWidth /></Grid>
                  <Grid item xs={12} sm={6}><TextField label="Phone" required type="tel" value={form.phone} onChange={setField('phone')} autoComplete="tel" fullWidth /></Grid>
                  <Grid item xs={12}>
                    <TextField label="Select Countries" value={form.country} onChange={setField('country')} inputProps={{ list: 'booking-country-options' }} fullWidth />
                    <datalist id="booking-country-options">{suggestedCountries.map((country) => <option key={country} value={country} />)}</datalist>
                  </Grid>
                </>
              )}

              {error && <Grid item xs={12}><Alert severity="error">{error}</Alert></Grid>}
              {whatsappUrl && <Grid item xs={12}><Alert severity="success" action={<Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" color="inherit">Open WhatsApp</Button>}>Your enquiry is ready. Press send in WhatsApp to submit it.</Alert></Grid>}
              <Grid item xs={12}>
                <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ mt: 1 }}>
                  {step > 0 ? <Button type="button" onClick={previous}>Previous</Button> : <Box />}
                  {step < steps.length - 1 ? (
                    <Button type="button" variant="contained" onClick={advance}>Next</Button>
                  ) : (
                    <Button type="submit" variant="contained" endIcon={<SendRoundedIcon />}>Send</Button>
                  )}
                </Stack>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
