import { alpha, lighten } from '@mui/material/styles';
import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles({ uniqId: 'services' })(theme => ({
  root: {
    background: theme.palette.mode === 'dark' ? alpha(theme.palette.primary.dark, 0.4) : lighten(theme.palette.primary.light, 0.8),
    padding: theme.spacing(10, 0),
    position: 'relative',
    zIndex: 10,
  }
}));

export default useStyles;
