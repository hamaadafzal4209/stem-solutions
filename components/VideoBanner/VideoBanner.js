import React from 'react';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useTranslation } from 'next-i18next';
import { useText } from 'theme/common';
import linkRoute from 'public/text/link';
import Link from '../Link';
import useStyles from './banner-style';

function VideoBanner() {
  const { classes: text } = useText();
  const { t } = useTranslation('common');
  const { classes, cx } = useStyles();

  return (
    <div className={classes.heroContent}>
      <Container>
        <Grid container>
          <Grid item md={8} xs={12}>
            <div className={classes.bannerText}>
              <div className={classes.title}>
                <Typography variant="h3" className={cx(classes.textHelper, text.title)}>
                  {t('agency-landing.banner_title')}
                </Typography>
              </div>
              <Typography className={cx(classes.subtitle, text.subtitle)} variant="h5">
                {t('agency-landing.banner_subtitle')}
              </Typography>
              <Button component={Link} href={linkRoute.agency.contact} variant="outlined" size="large" color="secondary" className={classes.button}>
                {t('agency-landing.banner_button')}
                <SendIcon className={classes.icon} />
              </Button>
            </div>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}

export default VideoBanner;
