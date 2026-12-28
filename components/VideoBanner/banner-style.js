import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles({ uniqId: 'banner' })((theme, _params, classes) => ({
  heroContent: {
    position: 'relative',
    '& > div': {
      paddingLeft: 0,
      paddingRight: 0
    },
    [theme.breakpoints.up('lg')]: {
      paddingLeft: theme.spacing(6),
      marginBottom: 0
    },
    [theme.breakpoints.down('md')]: {
      marginBottom: 0,
      paddingBottom: theme.spacing(6)
    },
  },
  bannerText: {
    position: 'relative',
    zIndex: 10,
    color: theme.palette.text.primary,
    padding: theme.spacing(4),
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(4),
    },
    [theme.breakpoints.up('lg')]: {
      padding: theme.spacing(4, 0),
    },
    [theme.breakpoints.down('md')]: {
      maxWidth: 640,
      margin: '0 auto',
      textAlign: 'center',
    }
  },
  title: {
    fontSize: 24,
    fontWeight: 800,
    width: '80%',
    [theme.breakpoints.down('md')]: {
      width: '100%',
    },
    marginTop: theme.spacing(15),
    marginBottom: theme.spacing(3),
    [theme.breakpoints.down('sm')]: {
      marginTop: theme.spacing(15),
    },
    '& h5': {
      fontFamily: 'Roboto Condensed',
    }
  },
  textHelper: {
    display: 'inline-block',
    [theme.breakpoints.up('lg')]: {
      paddingRight: theme.spacing(10)
    }
  },
  secondRow: {
    display: 'flex',
    alignItems: 'center'
  },
  subtitle: {
    marginBottom: theme.spacing(3),
    [theme.breakpoints.up('lg')]: {
      paddingRight: theme.spacing(8)
    },
    [theme.breakpoints.down('sm')]: {
      marginBottom: theme.spacing(5),
    }
  },
  button: {
    minWidth: 200,
    height: 48,
  },
  icon: {
    marginLeft: theme.spacing(),
    transform: theme.direction === 'rtl' ? 'transform: rotate(180deg)' : 'none'
  },
}));

// TODO jss-to-tss-react codemod: usages of this hook outside of this file will not be converted.
export default useStyles;
