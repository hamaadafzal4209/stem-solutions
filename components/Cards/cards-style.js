import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles({ uniqId: 'cards' })(theme => ({
  defaultCard: {
    direction: 'ltr',
    borderRadius: 12,
    height: '100%',
    padding: theme.spacing(3),
    '& h6': {
      fontWeight: 'bold',
      marginBottom: theme.spacing(1),
    },
    '& p': {
      color: theme.palette.text.secondary,
    },
  }
}));

export default useStyles;
