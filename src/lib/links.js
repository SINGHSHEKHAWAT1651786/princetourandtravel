import { site } from '../config/site';

/** Builds a wa.me link with a pre-filled message. */
export function whatsappLink(message = 'Hi, I would like to plan a Rajasthan journey with Prince Tour & Travels.') {
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}

/** Fires a GA4 event if gtag is on the page; safe to call without it. */
export function track(event, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', event, params);
    }
  } catch {
    /* analytics must never break the UI */
  }
}
