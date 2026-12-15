import { Box, Container, Grid, Typography } from '@mui/material';
import SourceHero from '../components/SourceHero';
import { galleryItems } from '../data/sourcePages';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { site } from '../config/site';

export default function Gallery() {
  useDocumentMeta({ title: `Visual Gallery | ${site.brand}`, description: 'Explore a visual gallery of heritage architecture, rooms, dining, facilities and resort ambiance.' });
  return (
    <>
      <SourceHero
        eyebrow="Rupam Bagh Bergen"
        title={<>Our Visual <Box component="span" sx={{ color: '#F4C84D' }}>Journey</Box></>}
        intro="Glimpses of luxury. Explore Rupam Bagh."
        image={galleryItems[0].image}
        primaryLabel="Explore Gallery"
        primaryHref="#gallery"
      />
      <Box component="section" id="gallery" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Typography variant="overline" color="primary.dark">Explore Rupam Bagh</Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 4 }}>Glimpses of Luxury</Typography>
          <Grid container spacing={2.5}>
            {galleryItems.map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={item.title}>
                <Box sx={{ overflow: 'hidden', borderRadius: 3, bgcolor: 'background.default' }}>
                  <Box component="img" src={item.image} alt={item.title} loading="lazy" sx={{ width: '100%', height: 280, objectFit: 'cover' }} />
                  <Box sx={{ p: 2.5 }}>
                    <Typography variant="overline" color="primary.dark">{item.category}</Typography>
                    <Typography variant="h3" sx={{ mt: 0.5 }}>{item.title}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ minHeight: 360, borderRadius: 3, border: '1px dashed #C78D00', bgcolor: 'background.default', display: 'grid', placeItems: 'center', textAlign: 'center', p: 3 }}>
                <Box>
                  <Typography variant="overline" color="primary.dark">Wellness</Typography>
                  <Typography variant="h3" sx={{ mt: 1 }}>Spa Treatment Room</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>The source gallery image is currently unavailable.</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
