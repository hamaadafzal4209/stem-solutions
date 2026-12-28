import React from 'react';
import PropTypes from 'prop-types';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import brand from 'public/text/brand';
import useStyles from './footer-style';
import SelectLang from '../LangSwitch/Select';

function Copyright() {
  return (
    <Typography variant="body2" display="block" color="textSecondary">
      &copy;&nbsp;
      {brand.agency.footerText}
    </Typography>
  );
}

function Footer(props) {
  const { toggleDir } = props;
  const { classes } = useStyles();

  return (
    <Container maxWidth="lg" component="footer" className={classes.footer}>
      <Grid container spacing={4} justifyContent="space-between">
        <Grid item xs={12} md={6}>
          <div className={classes.logo}>
            <img src="/images/logo.svg" alt="" />
            <Typography variant="h6" color="textPrimary">
              {brand.agency.name}
            </Typography>
          </div>
          <Copyright />
        </Grid>
        <Grid item xs={12} md={3}>
          <SelectLang toggleDir={toggleDir} />
        </Grid>
      </Grid>
    </Container>
  );
}

Footer.propTypes = {
  toggleDir: PropTypes.func,
};

Footer.defaultProps = {
  toggleDir: () => {},
};

export default Footer;
