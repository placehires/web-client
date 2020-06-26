import React from "react";
import Typography from "@material-ui/core/Typography";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import SEO from "../layout/SEO";
import Layout from "../layout/Layout";
import ToAuth from "../components/auth/ToAuth";
import Paper from "@material-ui/core/Paper";
import Container from "@material-ui/core/Container";
import Card from "@material-ui/core/Card";
import CardMedia from "@material-ui/core/CardMedia";
import CardActionArea from "@material-ui/core/CardActionArea";
import Image from "../images/present.jpg";

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    marginTop: theme.spacing(5)
  },
  image: {
    backgroundImage: `url(${Image})`,
    backgroundRepeat: "no-repeat",
    backgroundColor:
      theme.palette.type === "dark" ? theme.palette.grey[900] : theme.palette.grey[50],
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  media: {
    height: 140,
    paddingTop: "56.25%"
  },
  header: {
    marginTop: theme.spacing(30),
    fontWeight: "bolder",
    fontSize: theme.spacing(5),
    textAlign: "center"
  },
  paper: {
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(40)
  }
}));

const SignupPage = () => {
  const classes = useStyles();

  return (
    <Grid container component="main" className={classes.root}>
      <Grid item xs={false} sm={4} md={6} className={classes.image} />
      <Grid item xs={12} sm={8} md={6} spacing={2}>
        <Typography variant="h3" className={classes.header}>
          Sign up to Matchii
        </Typography>
        <Grid container justify="center" className={classes.paper} spacing={6} >
          <Grid item>
            <Card>
              <CardActionArea>
                <CardMedia
                  component="img"
                  className={classes.media}
                  image="../images/business.jpg"
                  title="I am a business"
                />
              </CardActionArea>
            </Card>
          </Grid>

          <Grid item>
            <Card>
              <CardActionArea>
                <CardMedia
                  component="img"
                  className={classes.media}
                  image="../images/business.jpg"
                  title="I am a students"
                />
              </CardActionArea>
            </Card>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default SignupPage;
