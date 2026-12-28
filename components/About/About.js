import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import useTitle from '../Title/title-style';

const points = [
  {
    title: 'One team, idea to launch',
    desc: 'Design, development and marketing sit side by side, so your product and the way you promote it can be planned together.',
  }, {
    title: 'Built around your business',
    desc: 'We start with your goals and users, then choose the approach and technology that fit them.',
  }, {
    title: 'Flexible by design',
    desc: 'Begin with a single service or a first version of your product, and add more as your needs grow.',
  },
];

function About() {
  const { classes: title } = useTitle();

  return (
    <Container sx={{ position: 'relative', zIndex: 10 }}>
      <Typography variant="h4" align="center" className={title.primary}>
        About Us
      </Typography>
      <Typography variant="h6" component="p" align="center" color="textSecondary" sx={{ maxWidth: 760, mx: 'auto', mb: 6 }}>
        Stem Solutions Limited is a digital agency offering web and mobile development,
        design, custom software, SEO and marketing for businesses and startups.
      </Typography>
      <Grid container spacing={3}>
        {points.map(item => (
          <Grid item xs={12} md={4} key={item.title}>
            <Paper sx={{ p: 3, height: '100%', borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>{item.title}</Typography>
              <Typography color="textSecondary">{item.desc}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default About;
