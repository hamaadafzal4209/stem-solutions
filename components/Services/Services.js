import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'next-i18next';
import useStyles from './services-style';
import useTitle from '../Title/title-style';
import Card from '../Cards/Default';

const servicesList = [
  {
    title: 'Web Development',
    points: ['Business websites', 'Web applications', 'Online stores'],
    desc: 'Crafting visually stunning and functional websites that drive results.'
  }, {
    title: 'Mobile App Development',
    points: ['iOS and Android apps', 'Cross-platform apps', 'App store release'],
    desc: 'Building high-performance mobile apps that captivate and engage users.'
  }, {
    title: 'UI/UX Design',
    points: ['User research', 'Wireframes and prototypes', 'Visual design'],
    desc: 'Designing intuitive interfaces that enhance user experience and reflect your brand.'
  },
  {
    title: 'Custom Software Development',
    points: ['Internal business tools', 'System integrations', 'Workflow automation'],
    desc: 'Delivering bespoke software solutions tailored to your specific business needs.'
  }, {
    title: 'SEO',
    points: ['Site audits', 'Keyword research', 'On-page optimisation'],
    desc: 'Boosting your online visibility and driving traffic with expert SEO strategies.'
  }, {
    title: 'Marketing',
    points: ['Campaign planning', 'Content', 'Social media'],
    desc: 'Creating impactful marketing campaigns that elevate your brand and drive business growth.'
  },
  {
    title: 'Startup Solution',
    points: ['MVP scoping', 'Rapid development', 'Launch and scaling'],
    desc: 'Tailored services to accelerate startup growth, from MVP development to efficient launch and scaling.'
  }
];

function Services() {
  const { t } = useTranslation('common');
  const { classes } = useStyles();
  const { classes: title } = useTitle();

  return (
    <div className={classes.root}>
      <Container>
        <Typography variant="h4" align="center" className={title.primary}>
          {t('agency-landing.services_title')}
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {servicesList.map(item => (
            <Grid item xs={12} sm={6} md={4} key={item.title}>
              <Card title={item.title} desc={item.desc} points={item.points} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
}

export default Services;
