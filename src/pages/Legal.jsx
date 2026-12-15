import { Box, Container, Typography } from '@mui/material';
import PageHero from '../components/PageHero';
import { site } from '../config/site';
import useDocumentMeta from '../hooks/useDocumentMeta';

/** Placeholder legal pages. Have your own policies written and reviewed before launch. */
const pages = {
  privacy: {
    title: 'Privacy policy',
    body: [
      'Replace this page with your own privacy policy. It should explain what you collect (name, phone, trip details), why, how long you keep it, who you share it with (drivers, payment providers), and how customers can ask for deletion.',
      'Confirm your obligations under India’s Digital Personal Data Protection Act with a professional.',
    ],
  },
  terms: {
    title: 'Terms & cancellation',
    body: [
      'Replace this page with your own terms: how fares are calculated, minimum km per day, driver allowance, night charges, tolls and parking, waiting charges, advance payment, cancellation windows and refunds.',
      'Publish only terms you will honour, and keep them consistent with the rate cards on each vehicle page.',
    ],
  },
};

export default function Legal({ kind }) {
  const p = pages[kind];
  useDocumentMeta({ title: `${p.title} | ${site.brand}` });
  return (
    <>
      <PageHero title={p.title} crumbs={[{ label: p.title }]} />
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          {p.body.map((t, i) => <Typography key={i} sx={{ mb: 2, color: 'text.secondary' }}>{t}</Typography>)}
        </Container>
      </Box>
    </>
  );
}
