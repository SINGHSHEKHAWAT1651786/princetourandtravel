import { Box, IconButton } from '@mui/material';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { telLink } from '../config/site';
import { whatsappLink, track } from '../lib/links';

export default function FloatingContactActions() {
  return (
    <Box
      component="nav"
      aria-label="Quick contact"
      sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        gap: '14px',
        position: 'fixed',
        top: '50%',
        right: '1.4rem',
        transform: 'translateY(-50%)',
        zIndex: 1300,
      }}
    >
      <Box className="floating-contact-item">
        <Box component="span" aria-hidden="true" className="floating-contact-label floating-contact-label-whatsapp">WhatsApp</Box>
        <IconButton
          component="a"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Prince Tour & Travels on WhatsApp"
          onClick={() => track('click_whatsapp', { context: 'floating_contact' })}
          className="floating-contact-button"
          sx={{
            width: 58,
            height: 58,
            bgcolor: '#25D366',
            color: '#fff',
            boxShadow: '0 4px 14px rgba(1,13,37,.18)',
            transition: 'transform .2s ease, background-color .2s ease',
            '&:hover': { bgcolor: '#20BD5A', color: '#191970', transform: 'translateX(-3px) scale(1.04)' },
            '&:focus-visible': { outline: '3px solid #021942', outlineOffset: 3 },
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: -8,
              border: '1px solid #EDAC03',
              borderRadius: '50%',
              opacity: 0,
              transform: 'scale(.78)',
              transition: 'transform .3s ease, opacity .3s ease',
              pointerEvents: 'none',
            },
            '&:hover::before, &:focus-visible::before': { opacity: 1, transform: 'scale(1)' },
          }}
        >
          <WhatsAppIcon />
        </IconButton>
      </Box>
      <Box className="floating-contact-item">
        <Box component="span" aria-hidden="true" className="floating-contact-label floating-contact-label-call">Call Now</Box>
        <IconButton
          component="a"
          href={telLink}
          aria-label="Call Prince Tour & Travels"
          onClick={() => track('click_call', { context: 'floating_contact' })}
          className="floating-contact-button"
          sx={{
            width: 58,
            height: 58,
            bgcolor: 'secondary.main',
            color: '#fff',
            boxShadow: '0 4px 14px rgba(1,13,37,.18)',
            transition: 'transform .2s ease, background-color .2s ease, color .2s ease',
            '&:hover': { bgcolor: '#EDAC03', color: '#191970', transform: 'translateX(-3px) scale(1.04)' },
            '&:focus-visible': { outline: '3px solid #EDAC03', outlineOffset: 3 },
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: -8,
              border: '1px solid #EDAC03',
              borderRadius: '50%',
              opacity: 0,
              transform: 'scale(.78)',
              transition: 'transform .3s ease, opacity .3s ease',
              pointerEvents: 'none',
            },
            '&:hover::before, &:focus-visible::before': { opacity: 1, transform: 'scale(1)' },
          }}
        >
          <PhoneRoundedIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
