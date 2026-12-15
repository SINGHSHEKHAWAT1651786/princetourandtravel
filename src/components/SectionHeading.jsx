import { Box, Typography } from '@mui/material';
import RevealText from './RevealText';

export default function SectionHeading({ eyebrow, title, intro, emphasis = '', align = 'left', light = false, mode = 'words' }) {
  return (
    <Box sx={{ textAlign: align, maxWidth: align === 'center' ? 760 : 820, mx: align === 'center' ? 'auto' : 0, mb: { xs: 5, md: 7 } }}>
      {eyebrow && (
        <Typography variant="overline" sx={{ color: 'primary.main', display: 'block', mb: 1.5 }}>
          {eyebrow}
        </Typography>
      )}
      <RevealText text={title} emphasis={emphasis} mode={mode} variant="h2" sx={{ color: light ? '#fff' : 'text.primary' }} />
      {intro && (
        <Typography sx={{ mt: 2.5, color: light ? 'rgba(255,255,255,.72)' : 'text.secondary', maxWidth: 620, mx: align === 'center' ? 'auto' : 0 }}>
          {intro}
        </Typography>
      )}
    </Box>
  );
}
