import { Box, Button } from '@mui/material';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { telLink } from '../config/site';
import { whatsappLink, track } from '../lib/links';

/** Fixed Call / WhatsApp bar shown on phones only. */
export default function StickyMobileBar() {
  return (
    <Box
      sx={{
        display: { xs: 'grid', md: 'none' },
        gridTemplateColumns: '1fr 1fr',
        gap: 1,
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1200,
        p: 1,
        pb: 'calc(8px + env(safe-area-inset-bottom))',
        bgcolor: 'rgba(18,22,31,.94)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Button href={telLink} onClick={() => track('click_call', { context: 'sticky_bar' })} variant="contained" startIcon={<PhoneRoundedIcon />} sx={{ minHeight: 50 }}>
        Call
      </Button>
      <Button href={whatsappLink()} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', { context: 'sticky_bar' })} variant="contained" color="success" startIcon={<WhatsAppIcon />} sx={{ minHeight: 50 }}>
        WhatsApp
      </Button>
    </Box>
  );
}
