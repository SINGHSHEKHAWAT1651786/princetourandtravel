import { useState } from 'react';
import { Alert, Button, Grid, MenuItem, TextField } from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { vehicles } from '../data/vehicles';
import { whatsappLink, track } from '../lib/links';

/**
 * Enquiry form. With no backend it composes the enquiry and opens WhatsApp.
 * To store leads, POST `data` to your endpoint (Formspree, a serverless
 * function, Google Sheets Apps Script) inside handleSubmit and add
 * Cloudflare Turnstile for spam protection.
 */
export default function EnquiryForm({ defaultTrip = '', defaultVehicle = '', compact = false }) {
  const [data, setData] = useState({ name: '', phone: '', pickup: '', trip: defaultTrip, date: '', vehicle: defaultVehicle, passengers: '', message: '', company: '' });
  const [error, setError] = useState('');
  const [sentLink, setSentLink] = useState('');
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.company) return; // honeypot: bots fill hidden fields
    const digits = data.phone.replace(/\D/g, '');
    if (!data.name.trim() || digits.length < 10) {
      setError('Please add your name and a 10-digit phone number.');
      return;
    }
    setError('');
    const text = [
      'New enquiry',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.pickup && `Pickup: ${data.pickup}`,
      data.trip && `Trip / package: ${data.trip}`,
      data.date && `Date: ${data.date}`,
      data.vehicle && `Vehicle: ${data.vehicle}`,
      data.passengers && `Passengers: ${data.passengers}`,
      data.message && `Note: ${data.message}`,
    ].filter(Boolean).join('\n');
    track('form_submit', { trip: data.trip, vehicle: data.vehicle });
    const link = whatsappLink(text);
    setSentLink(link);
    try {
      window.open(link, '_blank', 'noopener');
    } catch {
      /* some embeds block pop-ups; the link below still works */
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}><TextField label="Your name" required value={data.name} onChange={set('name')} autoComplete="name" /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Phone" required type="tel" value={data.phone} onChange={set('phone')} autoComplete="tel" /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Pickup city / address" value={data.pickup} onChange={set('pickup')} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="Drop city or package" value={data.trip} onChange={set('trip')} /></Grid>
        <Grid item xs={12} sm={compact ? 6 : 4}><TextField label="Travel date" type="date" InputLabelProps={{ shrink: true }} value={data.date} onChange={set('date')} /></Grid>
        <Grid item xs={12} sm={compact ? 6 : 4}>
          <TextField select label="Vehicle" value={data.vehicle} onChange={set('vehicle')}>
            <MenuItem value="">Not sure yet</MenuItem>
            {vehicles.map((v) => <MenuItem key={v.slug} value={v.name}>{v.name}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={compact ? 12 : 4}><TextField label="Passengers" type="number" inputProps={{ min: 1, max: 50 }} value={data.passengers} onChange={set('passengers')} /></Grid>
        <Grid item xs={12}><TextField label="Anything else?" multiline minRows={3} value={data.message} onChange={set('message')} /></Grid>
        {/* Honeypot, hidden from people */}
        <input type="text" name="company" value={data.company} onChange={set('company')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
        {error && <Grid item xs={12}><Alert severity="error">{error}</Alert></Grid>}
        {sentLink && (
          <Grid item xs={12}>
            <Alert severity="success" action={<Button href={sentLink} target="_blank" rel="noopener" color="inherit" size="small">Open WhatsApp</Button>}>
              Your enquiry is ready in WhatsApp. Press send there and we’ll reply with a quote.
            </Alert>
          </Grid>
        )}
        <Grid item xs={12}>
          <Button type="submit" variant="contained" size="large" className="btn-fill" endIcon={<SendRoundedIcon />} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            Get my quote
          </Button>
        </Grid>
      </Grid>
    </form>
  );
}
