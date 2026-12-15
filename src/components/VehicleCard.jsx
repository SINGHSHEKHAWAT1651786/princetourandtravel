import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, Chip, Stack, Typography } from '@mui/material';
import AirlineSeatReclineNormalRoundedIcon from '@mui/icons-material/AirlineSeatReclineNormalRounded';
import LuggageRoundedIcon from '@mui/icons-material/LuggageRounded';
import { CallButton, WhatsAppButton } from './CtaButtons';
import { site } from '../config/site';

export default function VehicleCard({ vehicle: v }) {
  const msg = `Hi, I want to book a ${v.name} in ${site.city}`;
  return (
    <Card data-reveal className="hover-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
      <Box component={RouterLink} to={`/fleet/${v.slug}`} className="zoom-frame" sx={{ display: 'block', aspectRatio: '4 / 3', position: 'relative' }}>
        <img src={v.image} alt={`${v.name} taxi in ${site.city}`} loading="lazy" width="800" height="600" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <Chip label={v.category} size="small" sx={{ position: 'absolute', top: 14, left: 14, bgcolor: 'rgba(255,255,255,.9)', fontWeight: 700 }} />
      </Box>
      <Stack sx={{ p: 3, flex: 1 }} spacing={1.5}>
        <Stack direction="row" justifyContent="space-between" alignItems="baseline" spacing={2}>
          <Typography variant="h3" component="h3">
            <Box component={RouterLink} to={`/fleet/${v.slug}`} sx={{ color: 'inherit', textDecoration: 'none' }}>{v.name}</Box>
          </Typography>
          <Typography sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}>
            ₹{v.ratePerKm}<Box component="span" sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '.85rem' }}>/km</Box>
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ color: 'text.secondary', fontSize: '.9rem' }}>
          <Stack direction="row" spacing={0.5} alignItems="center"><AirlineSeatReclineNormalRoundedIcon fontSize="small" /><span>{v.seats}</span></Stack>
          <Stack direction="row" spacing={0.5} alignItems="center"><LuggageRoundedIcon fontSize="small" /><span>{v.luggage}</span></Stack>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1 }}>{v.pitch}</Typography>
        <Stack direction="row" spacing={1} sx={{ pt: 1, '& .MuiButton-root': { flex: 1, px: 1 } }}>
          <CallButton label="Call" context={`card_${v.slug}`} />
          <WhatsAppButton message={msg} context={`card_${v.slug}`} />
        </Stack>
      </Stack>
    </Card>
  );
}
