import { Typography } from '@mui/material';
import { gsap } from '../lib/gsap';
import { useGsap } from '../hooks/useGsap';

/**
 * Splits text into masked words (or characters) and reveals them as the
 * element scrolls into view. Screen readers get the plain text via aria-label.
 *
 * mode: 'words' slides each word up from a mask; 'chars' staggers letters.
 * trigger: 'scroll' (default) or 'none' when a parent timeline drives it.
 */
export default function RevealText({ text, emphasis = '', mode = 'words', variant = 'h2', component, trigger = 'scroll', delay = 0, sx, className = '' }) {
  const scope = useGsap(
    (_, el) => {
      if (trigger === 'none') return;
      const targets = el.querySelectorAll(mode === 'chars' ? '.rt-char' : '.rt-inner');
      gsap.from(targets, {
        yPercent: 110,
        opacity: mode === 'chars' ? 0 : 1,
        rotate: mode === 'chars' ? 8 : 0,
        duration: mode === 'chars' ? 0.7 : 1,
        stagger: mode === 'chars' ? 0.018 : 0.06,
        delay,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    },
    [text, mode, trigger]
  );

  const words = text.split(' ');
  const emphasisWords = new Set(emphasis.split(/\s+/).filter(Boolean));
  return (
    <Typography ref={scope} variant={variant} component={component} aria-label={text} sx={sx} className={`reveal-text ${className}`}>
      {words.map((word, wi) => (
        <span className="rt-word" aria-hidden="true" key={wi}>
          <span className="rt-inner">
            {emphasisWords.has(word) && <strong>
              {mode === 'chars'
                ? [...word].map((ch, ci) => (
                    <span className="rt-char" key={ci}>{ch}</span>
                  ))
                : word}
            </strong>}
            {!emphasisWords.has(word) && (mode === 'chars'
              ? [...word].map((ch, ci) => (
                  <span className="rt-char" key={ci}>{ch}</span>
                ))
              : word)}
          </span>
          {wi < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Typography>
  );
}
