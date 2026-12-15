import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';
import RevealText from '../components/RevealText';

export default function NotFound() {
  return (
    <Box sx={{ minHeight: '80vh', display: 'grid', placeItems: 'center', pt: 12 }}>
      <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
        <RevealText text="Wrong turn." mode="chars" variant="h1" component="h1" />
        <Typography sx={{ color: 'text.secondary', my: 3 }}>This page doesn’t exist. Let’s get you back on the road.</Typography>
        <Button component={RouterLink} to="/" variant="contained" className="btn-fill">Back home</Button>
      </Container>
    </Box>
  );
}
