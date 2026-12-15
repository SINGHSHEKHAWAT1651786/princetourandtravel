import { Box, Typography } from '@mui/material';
import { gsap } from '../lib/gsap';
import { useGsap } from '../hooks/useGsap';

/** Number that counts up from zero when it enters the viewport. */
export default function Counter({ value, suffix = '', label, light = false }) {
  const scope = useGsap(
    (_, el) => {
      const num = el.querySelector('.counter-num');
      const obj = { v: 0 };
      gsap.to(obj, {
        v: value,
        duration: 2.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onUpdate: () => {
          num.textContent = Math.round(obj.v).toLocaleString('en-IN');
        },
      });
    },
    [value]
  );
  return (
    <Box ref={scope}>
      <Typography variant="h2" component="p" sx={{ color: light ? '#fff' : 'text.primary' }}>
        <span className="counter-num">{value.toLocaleString('en-IN')}</span>
        <Box component="span" sx={{ color: 'primary.main' }}>{suffix}</Box>
      </Typography>
      <Typography variant="overline" sx={{ color: light ? 'rgba(255,255,255,.7)' : 'text.secondary' }}>{label}</Typography>
    </Box>
  );
}
