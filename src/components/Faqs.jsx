import { Accordion, AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

/** FAQ accordion plus FAQPage structured data. */
export default function Faqs({ items }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <>
      {items.map((f, i) => (
        <Accordion key={i} disableGutters data-reveal>
          <AccordionSummary expandIcon={<AddRoundedIcon />} sx={{ px: 0, '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'rotate(45deg)' } }}>
            <Typography variant="h5">{f.q}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0 }}>
            <Typography sx={{ color: 'text.secondary' }}>{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
