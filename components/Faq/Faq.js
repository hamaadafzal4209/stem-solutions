import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Container from '@mui/material/Container';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Typography from '@mui/material/Typography';
import useTitle from '../Title/title-style';

const questions = [
  {
    q: 'How do we get started?',
    a: 'Send us a message from the contact page describing your idea or problem. We then arrange a conversation to understand what you need.',
  }, {
    q: 'How much will my project cost?',
    a: 'It depends on the scope, features and timeline. A short description of your project is enough to begin discussing a quote.',
  }, {
    q: 'How long does a project take?',
    a: 'Timelines vary with complexity. We agree the stages and dates with you before development starts.',
  }, {
    q: 'I am not sure which service I need. Can you help?',
    a: 'Yes. Tell us what you want to achieve and we will suggest where to start.',
  }, {
    q: 'Do you work with startups?',
    a: 'Yes. Our startup solution covers the path from a first MVP to launch and scaling.',
  },
];

function Faq() {
  const { classes: title } = useTitle();

  return (
    <Container maxWidth="md" sx={{ position: 'relative', zIndex: 10 }}>
      <Typography variant="h4" align="center" className={title.primary}>
        Frequently Asked Questions
      </Typography>
      {questions.map(item => (
        <Accordion key={item.q}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{item.q}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="textSecondary">{item.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  );
}

export default Faq;
