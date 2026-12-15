import { createTheme, responsiveFontSizes } from '@mui/material/styles';

export const palette = {
  ink: '#010D25',
  ink2: '#021942',
  saffron: '#EDAC03',
  saffronDark: '#C78D00',
  sand: '#F7F8FA',
  sand2: '#E5E5E5',
  clay: '#C78D00',
  muted: '#6B7280',
  whatsapp: '#25D366',
};

let theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: palette.saffron, dark: palette.saffronDark, contrastText: palette.ink },
    secondary: { main: palette.ink2, dark: palette.ink, contrastText: '#fff' },
    background: { default: '#fff', paper: '#fff' },
    text: { primary: '#404040', secondary: palette.muted },
    success: { main: palette.whatsapp, contrastText: '#06351A' },
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: '"Poppins", system-ui, sans-serif',
    h1: { fontFamily: '"Poppins", system-ui, sans-serif', fontWeight: 400, fontSize: '4.5rem', lineHeight: 1.08, letterSpacing: 0 },
    h2: { fontFamily: '"Poppins", system-ui, sans-serif', fontWeight: 400, fontSize: '3.125rem', lineHeight: 1.12, letterSpacing: 0 },
    h3: { fontFamily: '"Poppins", system-ui, sans-serif', fontWeight: 500, fontSize: '1.6875rem', lineHeight: 1.15 },
    h4: { fontWeight: 500, fontSize: '1.25rem' },
    h5: { fontWeight: 500, fontSize: '1.05rem' },
    overline: { fontWeight: 600, letterSpacing: '0.18em', fontSize: '0.7rem', lineHeight: 1.6 },
    body1: { fontSize: '1rem', lineHeight: 1.5 },
    button: { textTransform: 'none', fontWeight: 700, fontSize: '.75rem', letterSpacing: '.04em' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 0, minHeight: 44, paddingInline: 24 },
      },
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: 0, boxShadow: 'none', border: '1px solid rgba(18,22,31,.08)' } },
    },
    MuiTextField: { defaultProps: { fullWidth: true, variant: 'outlined' } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 0, background: '#fff' } } },
    MuiAccordion: {
      styleOverrides: {
        root: { background: 'transparent', boxShadow: 'none', borderBottom: '1px solid rgba(18,22,31,.12)', '&:before': { display: 'none' } },
      },
    },
  },
});

theme = responsiveFontSizes(theme, { factor: 2.6 });
export default theme;
