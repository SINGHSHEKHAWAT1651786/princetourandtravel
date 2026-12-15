import { Box } from '@mui/material';
import { gsap } from '../lib/gsap';
import { useGsap } from '../hooks/useGsap';

/**
 * Image revealed with a clip-path wipe while the photo eases down from a
 * slight zoom. direction: 'left' | 'up' | 'center'.
 */
const from = {
  left: 'inset(0% 100% 0% 0%)',
  up: 'inset(100% 0% 0% 0%)',
  center: 'inset(18% 18% 18% 18% round 40px)',
};

export default function ClipImage({ src, alt, direction = 'left', ratio = '4 / 5', sx }) {
  const scope = useGsap(
    (_, el) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', once: true } });
      tl.fromTo(el, { clipPath: from[direction] }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.4, ease: 'expo.inOut' })
        .from(el.querySelector('img'), { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0);
    },
    [src, direction]
  );
  return (
    <Box ref={scope} className="clip-frame" sx={{ aspectRatio: ratio, ...sx }}>
      <img src={src} alt={alt} loading="lazy" />
    </Box>
  );
}
