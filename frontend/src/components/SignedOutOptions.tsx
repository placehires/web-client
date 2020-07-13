import React from "react";
import { Link as GLink} from "gatsby";
import { makeStyles } from "@material-ui/core/styles";
import { Typography, TextField, Button, Theme, Link, Hidden } from "@material-ui/core";
import { Search } from "@material-ui/icons";


const SignedOutOptions = () => {
  const classes = useStyles();
  
  return (
    <Hidden only={['sm', 'md']}>
      <div className={classes.root}>
        <div className={classes.leftLinks}>
          <Link component={GLink} to="/discover-restaurant" underline="none" color='inherit' variant="subtitle1" >
            DISCOVER RESTAURANTS
          </Link>
          <Typography variant="caption" color="textSecondary">|</Typography>
          <Link component={GLink} to="/discover-restaurant" underline="none" color='inherit' variant="subtitle1" >
            ABOUT MATCHII
          </Link>
          <Typography variant="caption" color="textSecondary">|</Typography>
          <Link component={GLink} to="/discover-restaurant" underline="none" color='inherit' variant="subtitle1" >
            HOW IT WORKS
          </Link>
          <Typography variant="caption" color="textSecondary">|</Typography>
          <Link component={GLink} to="/discover-restaurant" underline="none" color='inherit' variant="subtitle1" >
            OUR TEAM
          </Link>
          <Typography variant="caption" color="textSecondary">|</Typography>
          <Link component={GLink} to="/discover-restaurant" underline="none" color='inherit' variant="subtitle1" >
            PRICING
          </Link>
        </div>
        <div className={classes.rightLinks}>
          <Search />
          <TextField label="Search" className={classes.searchBar}/>
          
          <Button color="inherit" component={GLink} to="/signup" className={classes.signUp}>
            Sign up
          </Button>
          <Button variant="contained" color="primary" component={GLink} to="/login" >
            Sign In
          </Button>
        </div>
      </div>
    </Hidden>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: "flex",
    alignItems: "flex-end",
  },
  leftLinks: {
    display: "flex",
    flexGrow: 5,
    justifyContent: "space-between",
    alignItems: "center"
  },
  rightLinks: {
    display: "flex",
    alignItems: "flex-end",
    flexGrow: 1,
    justifyContent: "flex-end"
  },
  searchBar: {
    width: "25%"
  },
  signUp: {
    marginRight: theme.spacing(2)
  }
}));

export default SignedOutOptions;
