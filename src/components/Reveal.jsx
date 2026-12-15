import { Box } from '@mui/material';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useGsap } from '../hooks/useGsap';

/**
 * Fades and lifts every child marked [data-reveal] as it scrolls into view,
 * using ScrollTrigger.batch so items entering together stagger together.
 */
export default function Reveal({ children, component = 'div', y = 48, stagger = 0.1, deps = [], ...rest }) {
  const scope = useGsap((_, el) => {
    const items = el.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    gsap.set(items, { autoAlpha: 0, y });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, stagger, duration: 1, overwrite: true }),
    });
  }, deps);
  return (
    <Box ref={scope} component={component} {...rest}>
      {children}
    </Box>
  );
}
