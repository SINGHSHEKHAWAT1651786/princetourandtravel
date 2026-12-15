import { useEffect, useRef, useState } from 'react';
import { NavLink, Link as RouterLink, useLocation } from 'react-router-dom';
import { Accordion, AccordionDetails, AccordionSummary, AppBar, Box, Button, Container, Drawer, IconButton, Link, List, ListItemButton, ListItemText, Menu, MenuItem, Stack, Toolbar, Typography } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import { site, telLink } from '../config/site';
import { track } from '../lib/links';
import { gsap } from '../lib/gsap';
import { useGsap } from '../hooks/useGsap';

export const navItems = [
  { to: '/', label: 'Home' },
  {
    to: '/destinations',
    label: 'Destinations',
    children: [
      { label: 'Rajasthan', detail: 'Royal Heritage & Culture', to: '/destinations#rajasthan' },
      { label: 'Jaipur', detail: 'The Pink City', to: '/destinations#rajasthan' },
      { label: 'Udaipur', detail: 'City of Lakes', to: '/destinations#rajasthan' },
      { label: 'Jodhpur', detail: 'The Blue City', to: '/destinations#rajasthan' },
      { label: 'Jaisalmer', detail: 'Golden Desert', to: '/destinations#rajasthan' },
      { label: 'Pushkar', detail: 'Spiritual Rajasthan', to: '/destinations#rajasthan' },
    ],
  },
  {
    to: '/rajasthan-tour-packages',
    label: 'Tours & Packages',
    children: [
      { label: 'Golden Triangle with Rajasthan', to: '/index.php/rajasthan-tour-packages/golden-triangle-with-rajasthan/' },
      { label: 'Jaisalmer Desert Experience', to: '/index.php/rajasthan-tour-packages/jaisalmer-desert-experience/' },
      { label: 'Luxury Rajasthan Journey', to: '/index.php/rajasthan-tour-packages/luxury-rajasthan-journey/' },
      { label: 'Rajasthan Family Holiday', to: '/index.php/rajasthan-tour-packages/rajasthan-family-holiday/' },
      { label: 'Rajasthan Heritage Tour', to: '/index.php/rajasthan-tour-packages/rajasthan-heritage-tour/' },
      { label: 'Udaipur Romantic Escape', to: '/index.php/rajasthan-tour-packages/udaipur-romantic-escape/' },
    ],
  },
  {
    to: '/car-rental',
    label: 'Travel Services',
    children: [
      { label: 'Car Rental', to: '/car-rental' },
      { label: 'Luxury Car Rental', to: '/index.php/luxury-car-rental/#vehicle-fleet' },
      { label: 'Chauffeur Driven Cars', to: '/index.php/chauffeur-driven/#vehicle-fleet' },
      { label: 'Airport Transfers', to: '/index.php/airport-transfers/#rental-services' },
      { label: 'Private Sightseeing', to: '/index.php/private-sightseeing/#popular-destinations' },
      { label: 'Corporate Travel', to: '/index.php/corporate-travel/' },
    ],
  },
  { to: '/experiences', label: 'Experiences' },
  { to: '/about-us', label: 'About Us' },
  { to: '/contact-us', label: 'Contact' },
];

export function Logo({ light }) {
  return (
    <Stack component={RouterLink} to="/" direction="row" alignItems="center" spacing={1.2} sx={{ textDecoration: 'none', color: light ? '#fff' : 'text.primary' }}>
      <Box component="img" src={`${import.meta.env.BASE_URL}images/prince-logo.png`} alt="" sx={{ width: 42, height: 42, p: light ? 0.5 : 0, objectFit: 'contain', bgcolor: light ? '#fff' : 'transparent', border: light ? '1px solid rgba(237,172,3,.65)' : 0, borderRadius: light ? '50%' : 0, flexShrink: 0 }} />
      <Typography sx={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: '.95rem', lineHeight: 1, letterSpacing: '.14em', textTransform: 'uppercase' }}>
        {site.shortBrand}
        <Box component="span" sx={{ display: 'block', mt: 0.45, fontFamily: '"Poppins", sans-serif', fontSize: '.48rem', letterSpacing: '.16em', fontWeight: 600, color: 'primary.main' }}>
          TOUR &amp; TRAVELS
        </Box>
        <Box component="span" sx={{ display: 'block', mt: 0.15, fontFamily: '"Poppins", sans-serif', fontSize: '.35rem', letterSpacing: '.17em', fontWeight: 500, color: light ? 'rgba(255,255,255,.7)' : 'text.secondary' }}>
          EST. 2010
        </Box>
      </Typography>
    </Stack>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [activeMenu, setActiveMenu] = useState('');
  const menuCloseTimer = useRef(null);
  const menuOpenTimer = useRef(null);

  const clearMenuClose = () => {
    if (menuCloseTimer.current !== null) {
      window.clearTimeout(menuCloseTimer.current);
      menuCloseTimer.current = null;
    }
  };
  const clearMenuOpen = () => {
    if (menuOpenTimer.current !== null) {
      window.clearTimeout(menuOpenTimer.current);
      menuOpenTimer.current = null;
    }
  };
  const closeMenu = () => {
    clearMenuClose();
    clearMenuOpen();
    setMenuAnchor(null);
    setActiveMenu('');
  };
  const openMenu = (label, anchor) => {
    clearMenuClose();
    clearMenuOpen();
    setMenuAnchor(anchor);
    setActiveMenu(label);
  };
  const handleMenuEnter = (label, anchor) => {
    clearMenuOpen();
    if (activeMenu && activeMenu !== label) {
      menuOpenTimer.current = window.setTimeout(() => openMenu(label, anchor), 300);
      return;
    }
    openMenu(label, anchor);
  };
  const scheduleMenuClose = () => {
    clearMenuOpen();
    clearMenuClose();
    menuCloseTimer.current = window.setTimeout(() => {
      menuCloseTimer.current = null;
      const menuHovered = document.querySelector('[role="menu"]')?.matches(':hover');
      const triggerHovered = menuAnchor?.parentElement?.matches(':hover');
      if (!menuHovered && !triggerHovered) closeMenu();
    }, 250);
  };

  useEffect(() => {
    setOpen(false);
    closeMenu();
  }, [pathname]);
  useEffect(() => () => {
    clearMenuClose();
    clearMenuOpen();
  }, []);

  const drawerScope = useGsap((_, el) => {
    if (!open) return;
    gsap.from(el.querySelectorAll('.drawer-item'), {
      x: 24,
      autoAlpha: 0,
      stagger: 0.065,
      duration: 0.45,
      delay: 0.12,
    });
  }, [open]);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{ bgcolor: '#fff', color: '#010D25' }}
    >
      <Box sx={{ bgcolor: '#010D25', color: '#fff', minHeight: 44, display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
        <Container maxWidth="xl">
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.86)', letterSpacing: '.04em' }}>
              <Box component="span" sx={{ color: '#EDAC03' }}>✦</Box> &nbsp; Curated Journeys · Royal Rajasthan · Timeless Experiences
            </Typography>
            <Stack direction="row" spacing={2.5} alignItems="center">
              <Link href={telLink} underline="none" sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: '#fff', fontSize: '.75rem' }}>
                <PhoneRoundedIcon sx={{ color: '#EDAC03', fontSize: 15 }} /> {site.phoneDisplay}
              </Link>
              <Link href={`mailto:${site.email}`} underline="none" sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: '#fff', fontSize: '.75rem' }}>
                <MailRoundedIcon sx={{ color: '#EDAC03', fontSize: 15 }} /> {site.email}
              </Link>
              <Stack direction="row" spacing={0.75} alignItems="center">
                {[
                  ['Facebook', 'f'],
                  ['Instagram', '◎'],
                  ['YouTube', '▶'],
                  ['WhatsApp', '◉'],
                ].map(([label, glyph]) => (
                  <Link key={label} href="#" aria-label={label} sx={{ display: 'grid', placeItems: 'center', width: 24, height: 24, border: '1px solid rgba(237,172,3,.6)', borderRadius: '50%', color: '#EDAC03', fontSize: '.75rem', fontWeight: 700, textDecoration: 'none' }}>
                    {glyph}
                  </Link>
                ))}
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </Box>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 96 }, gap: 2 }}>
          <Box className="hdr-item"><Logo /></Box>
          <Stack component="nav" aria-label="Main" direction="row" spacing={2.6} sx={{ mx: 'auto', alignItems: 'stretch', height: { lg: 96 }, display: { xs: 'none', lg: 'flex' } }}>
            {navItems.map((n) => {
              const isActive = pathname === n.to || (n.to !== '/' && pathname.startsWith(n.to));
              if (!n.children) {
                return (
                  <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive: routeActive }) => `nav-link hdr-item${routeActive ? ' active' : ''}`}>
                    {n.label}
                  </NavLink>
                );
              }
              const menuId = `nav-menu-${n.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
              return (
                <Box
                  key={n.to}
                  className="hdr-item"
                  onMouseEnter={(event) => {
                    if (window.matchMedia('(min-width:1200px)').matches) {
                      handleMenuEnter(n.label, event.currentTarget.querySelector('button'));
                    }
                  }}
                  onMouseLeave={scheduleMenuClose}
                  sx={{ display: 'flex', alignItems: 'center', position: 'relative' }}
                >
                  <Button
                    className={`nav-link${isActive ? ' active' : ''}`}
                    aria-haspopup="menu"
                    aria-expanded={activeMenu === n.label ? 'true' : undefined}
                    aria-controls={activeMenu === n.label ? menuId : undefined}
                    onClick={(event) => openMenu(n.label, event.currentTarget)}
                    endIcon={<Box component="span" className="nav-chevron" aria-hidden="true">⌄</Box>}
                    sx={{ height: { lg: 96 }, minHeight: { lg: 96 }, minWidth: 0, textTransform: 'none', color: 'inherit', fontWeight: 600, fontSize: '.75rem', px: 1.25, '& .MuiButton-endIcon': { marginLeft: '5px' }, '&:hover': { bgcolor: 'transparent' } }}
                  >
                    {n.label}
                  </Button>
                  <Menu
                    id={menuId}
                    anchorEl={activeMenu === n.label ? menuAnchor : null}
                    open={activeMenu === n.label && Boolean(menuAnchor)}
                    onClose={closeMenu}
                    slotProps={{
                      root: { sx: { pointerEvents: 'none' } },
                      list: {
                        onMouseEnter: clearMenuClose,
                        onMouseLeave: scheduleMenuClose,
                        sx: n.label === 'Destinations'
                          ? {
                              display: 'grid',
                              gridTemplateColumns: '220px 28px 199px 4px 199px',
                              gridTemplateRows: 'repeat(3, 59px)',
                              columnGap: 0,
                              rowGap: '4px',
                              width: '100%',
                              height: '248px',
                              boxSizing: 'border-box',
                              p: '32px 30px 30px',
                            }
                          : undefined,
                      },
                      paper: {
                        onMouseEnter: clearMenuClose,
                        onMouseLeave: scheduleMenuClose,
                        sx: {
                          mt: 0,
                          width: n.label === 'Destinations' ? 710 : n.label === 'Tours & Packages' ? 260 : 300,
                          minWidth: n.label === 'Destinations' ? 710 : n.label === 'Tours & Packages' ? 260 : 300,
                          height: n.label === 'Destinations' ? 248 : undefined,
                          borderRadius: 0,
                          boxShadow: '0 30px 60px rgba(1,13,37,.16)',
                          pointerEvents: 'auto',
                        },
                      },
                    }}
                    anchorOrigin={{ vertical: 'bottom', horizontal: n.label === 'Destinations' ? 'center' : 'left' }}
                    transformOrigin={{ vertical: 'top', horizontal: n.label === 'Destinations' ? 'center' : 'left' }}
                  >
                    {n.label === 'Destinations' && (
                      <Box role="presentation" sx={{ gridColumn: 1, gridRow: '1 / 4', width: 220, height: 186 }}>
                        <Typography variant="overline" sx={{ display: 'block', color: '#C78D00', fontSize: '8px', lineHeight: '12px', mb: '8px' }}>Discover Rajasthan</Typography>
                        <Typography sx={{ color: '#010D25', fontSize: '20px', fontWeight: 600, lineHeight: '24px' }}>Destinations</Typography>
                        <Typography sx={{ mt: '12px', mb: '15.75px', color: '#6B7280', fontSize: '10.5px', lineHeight: '17.85px' }}>
                          Explore the royal heritage, palaces, culture and timeless beauty of India.
                        </Typography>
                      </Box>
                    )}
                    {n.children.map((child, index) => (
                      <MenuItem
                        key={child.label}
                        component={RouterLink}
                        to={child.to}
                        onMouseEnter={clearMenuClose}
                        onClick={closeMenu}
                        sx={{
                          display: 'block',
                          gridColumn: n.label === 'Destinations' ? index % 2 === 0 ? 3 : 5 : undefined,
                          gridRow: n.label === 'Destinations' ? Math.floor(index / 2) + 1 : undefined,
                          height: n.label === 'Destinations' ? 59 : 39,
                          minHeight: n.label === 'Destinations' ? 59 : 39,
                          padding: n.label === 'Destinations' ? '12px 14px' : '6px 22px',
                          whiteSpace: 'normal',
                          color: n.label === 'Destinations' ? '#4169E1' : '#333',
                          boxSizing: 'border-box',
                          transition: 'background-color .2s ease, color .2s ease, padding-left .2s ease',
                          '&:hover, &.Mui-focusVisible': {
                            bgcolor: '#F8F7F3',
                            color: n.label === 'Destinations' ? '#191970' : '#C78D00',
                            paddingLeft: n.label === 'Destinations' ? '19px' : '27px',
                          },
                        }}
                      >
                      <Typography sx={{ fontSize: '12px', fontWeight: 600, lineHeight: '18px', color: child.detail ? '#010D25' : 'inherit', mb: child.detail ? '3px' : 0 }}>{child.label}</Typography>
                        {child.detail && <Typography variant="caption" sx={{ fontSize: '9.5px', lineHeight: '14.25px', color: '#6B7280' }}>{child.detail}</Typography>}
                      </MenuItem>
                    ))}
                  </Menu>
                </Box>
              );
            })}
          </Stack>
          <Box sx={{ ml: { xs: 'auto', lg: 0 }, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              className="btn-fill hdr-item"
              component={RouterLink}
              to="/booking-now"
              variant="contained"
              endIcon={<EastRoundedIcon sx={{ fontSize: 18, transform: 'translateY(-1px)' }} />}
              onClick={() => track('click_booking', { context: 'header' })}
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, alignItems: 'center', borderRadius: 0, minHeight: 44, height: 44, py: 0, px: 3, fontSize: '.5rem', lineHeight: '12px', letterSpacing: '.08em', textTransform: 'uppercase', bgcolor: '#021942', color: '#fff', '--fill': '#EDAC03', '--fill-text': '#010D25', '& .MuiButton-endIcon': { display: 'inline-flex', alignItems: 'center', marginLeft: '8px', marginRight: 0 }, '&:hover': { bgcolor: '#021942' } }}
            >
              Plan Your Journey
            </Button>
            <IconButton className="hdr-item" aria-label="Open menu" onClick={() => setOpen(true)} sx={{ color: 'inherit', display: { lg: 'none' } }}>
              <MenuRoundedIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: 'min(86vw, 360px)', bgcolor: '#fff', color: 'secondary.main', p: 2, boxShadow: '-12px 0 40px rgba(1,13,37,.16)' } }}>
        <Box ref={drawerScope} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Logo />
            <IconButton className="drawer-item" aria-label="Close menu" onClick={() => setOpen(false)} sx={{ color: 'secondary.main', '&:hover': { bgcolor: '#F8F7F3', color: 'primary.dark' } }}><CloseRoundedIcon /></IconButton>
          </Stack>
          <List sx={{ overflowY: 'auto', flex: 1 }}>
            {navItems.map((n) => n.children ? (
              <Accordion
                key={n.to}
                className="drawer-item"
                disableGutters
                elevation={0}
                sx={{ bgcolor: 'transparent', color: 'secondary.main', '&:before': { display: 'none' }, '&:hover': { bgcolor: '#F8F7F3' } }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreRoundedIcon sx={{ color: 'primary.dark' }} />}
                  sx={{ px: 1, minHeight: 52, transition: 'color .2s ease, background-color .2s ease', '&:hover': { color: 'primary.dark', bgcolor: '#F8F7F3' }, '&.Mui-expanded': { minHeight: 52 } }}
                >
                  <Typography sx={{ fontFamily: '"Poppins", sans-serif', fontSize: '1rem', fontWeight: 600 }}>{n.label}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0, pb: 1, px: 0 }}>
                  {n.children.map((child) => (
                    <ListItemButton
                      key={child.label}
                      component={RouterLink}
                      to={child.to}
                      onClick={() => setOpen(false)}
                      sx={{ borderRadius: 1, pl: 2, py: 0.75, color: 'secondary.main', transition: 'background-color .2s ease, color .2s ease, padding-left .2s ease', '&:hover': { bgcolor: '#F8F7F3', color: 'primary.dark', pl: 2.5 } }}
                    >
                      <ListItemText
                        primary={child.label}
                        secondary={child.detail}
                        primaryTypographyProps={{ fontFamily: '"Poppins", sans-serif', fontSize: '.9rem', fontWeight: 600, color: 'inherit' }}
                        secondaryTypographyProps={{ fontSize: '.72rem', color: 'text.secondary' }}
                      />
                    </ListItemButton>
                  ))}
                </AccordionDetails>
              </Accordion>
            ) : (
              <ListItemButton className="drawer-item" key={n.to} component={NavLink} to={n.to} end={n.to === '/'} sx={{ borderRadius: 0, color: 'secondary.main', transition: 'background-color .2s ease, color .2s ease, padding-left .2s ease', '&:hover': { bgcolor: '#F8F7F3', color: 'primary.dark', pl: 2.5 }, '&.active': { color: 'primary.dark', bgcolor: '#F8F7F3' } }}>
                <ListItemText primary={n.label} primaryTypographyProps={{ fontFamily: '"Poppins", sans-serif', fontSize: '1rem', fontWeight: 600 }} />
              </ListItemButton>
            ))}
          </List>
          <Button className="drawer-item btn-fill" component={RouterLink} to="/booking-now" variant="contained" endIcon={<Box component="span">→</Box>} style={{ '--fill': '#021942', '--fill-text': '#fff' }} sx={{ mt: 'auto', mb: 1, textTransform: 'uppercase' }}>
            Plan Your Journey
          </Button>
          <Button className="drawer-item" href={telLink} variant="outlined" startIcon={<PhoneRoundedIcon />} sx={{ color: 'secondary.main', borderColor: 'rgba(2,25,66,.35)', '&:hover': { bgcolor: '#F8F7F3', borderColor: 'primary.dark' } }}>
            {site.phoneDisplay}
          </Button>
          <Link className="drawer-item" href={`mailto:${site.email}`} underline="none" sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2, px: 1, color: 'secondary.main', fontSize: '.85rem', '&:hover': { color: 'primary.dark' } }}>
            <MailRoundedIcon sx={{ color: 'primary.dark', fontSize: 18 }} /> {site.email}
          </Link>
        </Box>
      </Drawer>
    </AppBar>
  );
}
