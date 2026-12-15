import { Box, Breadcrumbs, Container, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import RevealText from './RevealText';
import { gsap } from '../lib/gsap';
import { useGsap } from '../hooks/useGsap';

/** Inner-page hero with parallax background image and char reveal title. */
export default function PageHero({ title, intro, image = `${import.meta.env.BASE_URL}images/places/rajasthan.jpg`, crumbs = [] }) {
  const scope = useGsap((_, el) => {
    gsap.to(el.querySelector('.ph-bg'), {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.from(el.querySelectorAll('.ph-fade'), { y: 24, autoAlpha: 0, stagger: 0.1, delay: 0.3 });
  }, [title]);

  return (
    <Box ref={scope} component="section" sx={{ position: 'relative', overflow: 'hidden', color: '#fff', pt: { xs: 16, md: 22 }, pb: { xs: 8, md: 12 }, bgcolor: 'secondary.main' }}>
      <Box className="ph-bg" sx={{ position: 'absolute', inset: '-10% 0 -10% 0', backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.45 }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(18,22,31,.55), rgba(18,22,31,.85))' }} />
      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Breadcrumbs className="ph-fade" sx={{ color: 'rgba(255,255,255,.7)', mb: 2, '& a': { color: 'inherit' } }} aria-label="breadcrumb">
          <Link component={RouterLink} to="/" underline="hover">Home</Link>
          {crumbs.map((c) => (c.to ? <Link key={c.label} component={RouterLink} to={c.to} underline="hover">{c.label}</Link> : <Typography key={c.label} sx={{ color: '#fff' }}>{c.label}</Typography>))}
        </Breadcrumbs>
        <RevealText text={title} mode="chars" variant="h1" component="h1" sx={{ maxWidth: 900 }} />
        {intro && <Typography className="ph-fade" sx={{ mt: 2.5, maxWidth: 640, color: 'rgba(255,255,255,.78)', fontSize: '1.15rem' }}>{intro}</Typography>}
      </Container>
    </Box>
  );
}
