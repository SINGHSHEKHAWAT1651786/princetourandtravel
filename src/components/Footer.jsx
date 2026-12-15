import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid, IconButton, Link, Stack, TextField, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import { site, telLink } from '../config/site';
import { curatedJourneys, destinations } from '../data/princeHome';
import { Logo, navItems } from './Header';

const col = { color: '#AAB6CA', textDecoration: 'none', display: 'block', py: 0.5, '&:hover': { color: 'primary.main' } };

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');
  const subscribe = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent('Travel Inspiration Subscription');
    const body = encodeURIComponent(`Please subscribe ${newsletterEmail} to travel inspiration and destination updates.`);
    setNewsletterStatus('Opening your email app to request travel updates.');
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Box component="footer" sx={{ bgcolor: '#010D25', color: '#fff', pt: { xs: 8, md: 12 }, pb: { xs: 12, md: 5 } }}>
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          <Grid item xs={12} md={4}>
            <Logo light />
            <Typography sx={{ mt: 2, color: '#AAB6CA', maxWidth: 340 }}>{site.tagline}</Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              {[
                ['Facebook', 'f'],
                ['Instagram', '◎'],
                ['YouTube', '▶'],
                ['WhatsApp', '◉'],
              ].map(([label, glyph]) => (
                <IconButton key={label} aria-label={label} href="#" sx={{ width: 24, height: 24, p: 0, color: '#fff', border: '1px solid rgba(255,255,255,.2)', borderRadius: 0, fontSize: '.75rem', fontWeight: 700 }}>
                  {glyph}
                </IconButton>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="overline" sx={{ color: 'primary.main' }}>Destinations</Typography>
            {destinations.map((destination) => (
              <Link key={destination.name} component={RouterLink} to="/destinations" sx={col}>{destination.name}</Link>
            ))}
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="overline" sx={{ color: 'primary.main' }}>Journeys</Typography>
            {curatedJourneys.map((journey) => (
              <Link key={journey.title} component={RouterLink} to={`/rajasthan-tour-packages/${journey.slug}`} sx={col}>{journey.title}</Link>
            ))}
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="overline" sx={{ color: 'primary.main' }}>Company</Typography>
            {navItems.slice(1).map((n) => (
              <Link key={n.to} component={RouterLink} to={n.to} sx={col}>{n.label}</Link>
            ))}
            <Link component={RouterLink} to="/privacy-policy" sx={col}>Privacy policy</Link>
            <Link component={RouterLink} to="/terms-and-cancellation" sx={col}>Terms & cancellation</Link>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="overline" sx={{ color: 'primary.main' }}>Reach us</Typography>
            <Link href={telLink} sx={col}>{site.phoneDisplay}</Link>
            <Link href={`mailto:${site.email}`} sx={{ ...col, wordBreak: 'break-word' }}>{site.email}</Link>
            <Typography sx={{ ...col, fontSize: '.95rem' }}>{site.address}</Typography>
            <Typography sx={{ ...col, fontSize: '.95rem' }}>{site.hours}</Typography>
          </Grid>
        </Grid>
        <Grid container spacing={3} alignItems="center" sx={{ mt: 5, p: { xs: 3, md: 4 }, border: '1px solid rgba(255,255,255,.14)', borderRadius: 2 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="overline" sx={{ color: 'primary.main' }}>Travel Inspiration</Typography>
            <Typography variant="h2" sx={{ mt: 1, color: '#fff' }}>Let Your Next Journey Be Extraordinary.</Typography>
            <Typography sx={{ mt: 1, color: 'rgba(255,255,255,.66)' }}>Subscribe for travel inspiration, destination ideas and exclusive travel offers.</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box component="form" onSubmit={subscribe} sx={{ display: 'flex', gap: 1 }}>
              <TextField
                type="email"
                required
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                placeholder="Enter your email address"
                inputProps={{ 'aria-label': 'Email Address' }}
                fullWidth
                sx={{ bgcolor: '#fff', borderRadius: 1, '& fieldset': { border: 0 } }}
              />
              <Button type="submit" variant="contained" aria-label="Request travel inspiration" sx={{ minWidth: 52, px: 1.5 }}>
                <EastRoundedIcon />
              </Button>
            </Box>
            <Typography role="status" variant="caption" sx={{ display: 'block', mt: 1, color: 'rgba(255,255,255,.66)' }}>{newsletterStatus || 'Your email app will open with a subscription request.'}</Typography>
          </Grid>
        </Grid>
        <Typography
          aria-hidden="true"
          sx={{ fontFamily: '"Fraunces", serif', fontWeight: 700, fontSize: 'clamp(4rem, 17vw, 16rem)', lineHeight: 0.85, mt: 8, color: 'rgba(255,255,255,.06)', letterSpacing: '-0.04em', userSelect: 'none' }}
        >
          {site.shortBrand}.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" sx={{ mt: 3, pt: 3, borderTop: '1px solid rgba(255,255,255,.1)', color: 'rgba(255,255,255,.5)', fontSize: '.875rem', gap: 1 }}>
          <span>© {new Date().getFullYear()} {site.brand}. All rights reserved.</span>
          <span>Rajasthan tours · Private car rentals · Travel assistance</span>
        </Stack>
      </Container>
    </Box>
  );
}
