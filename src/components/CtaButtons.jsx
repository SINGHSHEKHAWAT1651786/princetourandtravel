import { Button, Stack } from '@mui/material';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { telLink } from '../config/site';
import { whatsappLink, track } from '../lib/links';

/** Primary Call + secondary WhatsApp pair, used site-wide. */
export function CallButton({ label = 'Call now', context = 'general', light, ...rest }) {
  return (
    <Button
      href={telLink}
      variant="contained"
      color="primary"
      className="btn-fill"
      startIcon={<PhoneRoundedIcon />}
      onClick={() => track('click_call', { context })}
      style={light ? { '--fill': '#fff', '--fill-text': '#010D25' } : undefined}
      {...rest}
    >
      {label}
    </Button>
  );
}

export function WhatsAppButton({ label = 'WhatsApp', message, context = 'general', light, ...rest }) {
  return (
    <Button
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener"
      variant="outlined"
      className="btn-fill"
      startIcon={<WhatsAppIcon />}
      onClick={() => track('click_whatsapp', { context })}
      style={{ '--fill': '#25D366', '--fill-text': '#06351A' }}
      sx={{
        borderWidth: 2,
        borderColor: light ? 'rgba(255,255,255,.5)' : 'secondary.main',
        color: light ? '#fff' : 'secondary.main',
        '&:hover': { borderWidth: 2, borderColor: '#25D366' },
      }}
      {...rest}
    >
      {label}
    </Button>
  );
}

export default function CtaButtons({ message, context, light, size = 'large', direction = { xs: 'column', sm: 'row' } }) {
  return (
    <Stack direction={direction} spacing={1.5} sx={{ '& .MuiButton-root': { width: { xs: '100%', sm: 'auto' } } }}>
      <CallButton context={context} size={size} light={light} />
      <WhatsAppButton message={message} context={context} size={size} light={light} label="Chat on WhatsApp" />
    </Stack>
  );
}
