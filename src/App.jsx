import { Routes, Route, useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingContactActions from './components/FloatingContactActions';
import StickyMobileBar from './components/StickyMobileBar';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import Fleet from './pages/Fleet';
import VehicleDetail from './pages/VehicleDetail';
import Packages from './pages/Packages';
import PackageDetail from './pages/PackageDetail';
import FareEstimate from './pages/FareEstimate';
import Destinations from './pages/Destinations';
import Experiences from './pages/Experiences';
import CarRental from './pages/CarRental';
import Gallery from './pages/Gallery';
import BookingNow from './pages/BookingNow';
import About from './pages/About';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';
import { gsap, ScrollTrigger } from './lib/gsap';
import { useGsap } from './hooks/useGsap';

export default function App() {
  const { pathname } = useLocation();
  const motionScope = useGsap((_, main) => {
    const mobile = window.matchMedia('(max-width: 600px)').matches;
    const textTargets = [...main.querySelectorAll('h2, h3, h4, p, li')]
      .filter((node) => !node.closest('[data-reveal], .reveal-text, .ph-fade'));
    const zoomFrameImages = [...main.querySelectorAll('.zoom-frame img')]
      .filter((image) => !image.closest('[data-reveal], .clip-frame'));
    const imageTargets = [...main.querySelectorAll('img')]
      .filter((image) => !image.closest('[data-reveal], .clip-frame, .zoom-frame'));

    if (textTargets.length) {
      ScrollTrigger.batch(textTargets, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.fromTo(
          batch,
          { autoAlpha: 0, y: mobile ? 14 : 24 },
          { autoAlpha: 1, y: 0, stagger: mobile ? 0.035 : 0.06, duration: 0.72, ease: 'power3.out', overwrite: 'auto' }
        ),
      });
    }

    if (imageTargets.length) {
      ScrollTrigger.batch(imageTargets, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.fromTo(
          batch,
          { autoAlpha: 0, scale: mobile ? 1.04 : 1.08 },
          { autoAlpha: 1, scale: 1, stagger: 0.06, duration: 0.95, ease: 'power2.out', overwrite: 'auto' }
        ),
      });
    }

    if (zoomFrameImages.length) {
      ScrollTrigger.batch(zoomFrameImages, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.fromTo(
          batch,
          { autoAlpha: 0 },
          { autoAlpha: 1, stagger: 0.06, duration: 0.75, ease: 'power2.out', overwrite: 'auto' }
        ),
      });
    }
  }, [pathname]);

  return (
    <>
      <ScrollManager />
      <Header />
      <Box ref={motionScope} component="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/index.php/destinations" element={<Destinations />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/index.php/experiences" element={<Experiences />} />
          <Route path="/car-rental" element={<CarRental />} />
          <Route path="/index.php/luxury-car-rental" element={<CarRental />} />
          <Route path="/index.php/chauffeur-driven" element={<CarRental />} />
          <Route path="/index.php/airport-transfers" element={<CarRental />} />
          <Route path="/index.php/private-sightseeing" element={<Destinations />} />
          <Route path="/index.php/corporate-travel" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/booking-now" element={<BookingNow />} />
          <Route path="/index.php/booking-now" element={<BookingNow />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/fleet/:slug" element={<VehicleDetail />} />
          <Route path="/tour-packages" element={<Packages />} />
          <Route path="/rajasthan-tour-packages" element={<Packages />} />
          <Route path="/index.php/rajasthan-tour-packages" element={<Packages />} />
          <Route path="/tour-packages/:slug" element={<PackageDetail />} />
          <Route path="/rajasthan-tour-packages/:slug" element={<PackageDetail />} />
          <Route path="/index.php/rajasthan-tour-packages/:slug" element={<PackageDetail />} />
          <Route path="/fare-estimate" element={<FareEstimate />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/index.php/about-us" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/index.php/contact-us" element={<Contact />} />
          <Route path="/privacy-policy" element={<Legal kind="privacy" />} />
          <Route path="/terms-and-cancellation" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
      <Footer />
      <FloatingContactActions />
      <StickyMobileBar />
    </>
  );
}
