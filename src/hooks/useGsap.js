import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * Runs GSAP code inside gsap.context() scoped to the returned ref and
 * reverts it on unmount (safe under React StrictMode double-invoke).
 * When the user prefers reduced motion the callback is skipped, so all
 * content simply renders in its final state.
 *
 *   const scope = useGsap((self, el) => { gsap.from('.x', { y: 40 }) }, [deps]);
 *   return <section ref={scope}>...</section>
 */
export function useGsap(callback, deps = []) {
  const scope = useRef(null);
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context((self) => callback(self, scope.current), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return scope;
}
