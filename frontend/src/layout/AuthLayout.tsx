import React from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import Container from "@material-ui/core/Container";
import Header from "./Header";

type AuthLayoutProps = {
  children: React.ReactNode;
  imageSrc: string;
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, imageSrc }) => {
  const classes = useStyles({ imageSrc });

  return (
    <div className={classes.outer}>
      <Header />
      <Grid container component="main" className={classes.root}>
        <Grid item md={6} className={classes.image} />
        <Grid
          item
          xs={12}
          md={6}
          component={Paper}
          elevation={6}
          square
          className={classes.paperWrapper}
        >
          <Container className={classes.paper} maxWidth="xs">
            {children}
          </Container>
        </Grid>
      </Grid>
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<AuthLayoutProps>>(() => ({
  outer: {
    display: "flex",
    flexFlow: "column",
    position: "fixed",
    width: "100%",
    height: "100%"
  },
  root: {
    flexGrow: 1
  },
  image: (props) => ({
    backgroundImage: `url(${props.imageSrc})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center"
  }),
  paperWrapper: {
    display: "flex",
    alignItems: "center"
  },
  paper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"asdasd
  }sad
}));

export default AuthLayout;
