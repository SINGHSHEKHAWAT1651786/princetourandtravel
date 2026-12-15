import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, Chip, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import { formatINR } from '../lib/fare';

export default function PackageCard({ pkg: p }) {
  return (
    <Card data-reveal component={RouterLink} to={`/tour-packages/${p.slug}`} className="hover-card journey-card" sx={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: '10px', textDecoration: 'none', color: 'inherit', bgcolor: 'background.paper' }}>
      <Box className="zoom-frame" sx={{ aspectRatio: '16 / 10', position: 'relative' }}>
        <img src={p.image} alt={`${p.title} tour`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <Chip label={`${p.nights}N / ${p.days}D`} sx={{ position: 'absolute', top: 14, left: 14, bgcolor: 'secondary.main', color: '#fff', fontWeight: 700 }} />
        <Chip label={p.theme} sx={{ position: 'absolute', top: 14, right: 14, bgcolor: 'rgba(255,255,255,.9)', fontWeight: 700 }} />
      </Box>
      <Stack sx={{ p: 3, flex: 1 }} spacing={1.2}>
        <Typography variant="h3">{p.title}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>{p.route.join(' → ')}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1 }}>{p.summary}</Typography>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pt: 1.5, borderTop: '1px dashed rgba(18,22,31,.15)' }}>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>From</Typography>
            <Typography sx={{ fontWeight: 800 }}>{formatINR(p.priceFrom)} <Box component="span" sx={{ fontWeight: 500, fontSize: '.8rem', color: 'text.secondary' }}>{p.priceBasis}</Box></Typography>
          </Box>
          <EastRoundedIcon sx={{ color: 'primary.main' }} />
        </Stack>
      </Stack>
    </Card>
  );
}
