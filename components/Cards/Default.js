import React from 'react';
import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import useStyles from './cards-style';

function Services(props) {
  const { classes } = useStyles();
  const { title, desc, points } = props;
  return (
    <Paper className={classes.defaultCard}>
      <div className={classes.text}>
        <Typography display="block" variant="h6">{title}</Typography>
        <Typography component="p">{desc}</Typography>
        <ul>
          {points.map(point => (
            <Typography component="li" variant="body2" key={point}>{point}</Typography>
          ))}
        </ul>
      </div>
    </Paper>
  );
}

Services.propTypes = {
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  points: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default Services;
