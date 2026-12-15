import { Box, Button, Container, Stack, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import { gsap } from '../lib/gsap';
import { useGsap } from '../hooks/useGsap';

export default function SourceHero({ eyebrow, title, intro, image, primaryLabel = 'Plan Your Journey', primaryHref = '/booking-now', secondaryLabel, secondaryHref, animateContent = false, primaryButtonSx = {}, secondaryButtonSx = {} }) {
  const scope = useGsap((_, el) => {
    if (!animateContent) return;
    const content = el.querySelector('.source-hero-content');
    if (!content) return;
    gsap.from(content.children, {
      y: 24,
      autoAlpha: 0,
      stagger: 0.12,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'transform,opacity,visibility',
    });
  }, [animateContent]);

  return (
    <Box ref={scope} component="section" sx={{ position: 'relative', minHeight: { xs: 500, md: 630 }, display: 'flex', alignItems: 'center', overflow: 'hidden', color: '#fff', bgcolor: '#010D25' }}>
      <Box component="img" src={image} alt="" fetchpriority="high" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(1,13,37,.94), rgba(1,13,37,.74) 48%, rgba(1,13,37,.28))' }} />
      <Container maxWidth="xl" sx={{ position: 'relative', py: { xs: 12, md: 16 } }}>
        <Box className="source-hero-content" sx={{ maxWidth: 850 }}>
          <Typography variant="overline" sx={{ display: 'block', color: '#F4C84D', mb: 2 }}>{eyebrow}</Typography>
          <Typography component="h1" variant="h1" sx={{ color: '#fff', fontSize: { xs: '2.6rem', sm: '3.7rem', md: '4.5rem' } }}>{title}</Typography>
          <Typography sx={{ mt: 2.5, maxWidth: 720, color: 'rgba(255,255,255,.82)', lineHeight: 1.85 }}>{intro}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
            <Button component="a" href={primaryHref} variant="contained" endIcon={<EastRoundedIcon />} sx={primaryButtonSx}>{primaryLabel}</Button>
            {secondaryLabel && <Button component="a" href={secondaryHref} variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.65)', ...secondaryButtonSx }}>{secondaryLabel}</Button>}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
