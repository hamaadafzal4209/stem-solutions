import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import useTitle from '../Title/title-style';

const steps = [
  { title: 'Discover', desc: 'We talk through your goals, users, budget and timeline, and agree what success looks like.' },
  { title: 'Design', desc: 'We map user journeys and prepare wireframes and visual designs for your feedback.' },
  { title: 'Build', desc: 'We develop in stages, so you can review progress and adjust priorities along the way.' },
  { title: 'Launch', desc: 'We test, release and hand over, then plan the next improvements with you.' },
];

function Process() {
  const { classes: title } = useTitle();

  return (
    <Container sx={{ position: 'relative', zIndex: 10 }}>
      <Typography variant="h4" align="center" className={title.primary}>
        How We Work
      </Typography>
      <Grid container spacing={3}>
        {steps.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Paper sx={{ p: 3, height: '100%', borderRadius: 3, borderTop: 4, borderColor: 'primary.main' }}>
              <Typography variant="h4" color="primary" gutterBottom>{'0' + (index + 1)}</Typography>
              <Typography variant="h6" gutterBottom>{item.title}</Typography>
              <Typography color="textSecondary">{item.desc}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Process;
