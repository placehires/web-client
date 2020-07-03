import React from "react";
import { Typography, Link, Container } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Card from "@material-ui/core/Card";
import CardMedia from "@material-ui/core/CardMedia";
import CardActionArea from "@material-ui/core/CardActionArea";
import Image from "../images/present.jpg";
import { Link as GLink } from "gatsby";


const DiscoverRestaurant = () => {
  const classes = useStyles();

  return (
    <Container>
        <Grid container component="main" className={classes.root}>
        <Grid item sm={12} md={10} spacing={2}>
            <Typography variant="h3" className={classes.header}>
            Sign up to Matchii
            </Typography>
            <Grid container justify="center" className={classes.paper} spacing={6}>
            <Grid item>
                <Link component={GLink} to="/auth/signup">
                <Card>
                    <CardActionArea>
                    <CardMedia
                        component="img"
                        className={classes.media}
                        title="I am a business"
                    />
                    <Typography className={classes.text}> I am a business </Typography>
                    </CardActionArea>
                </Card>
                </Link>
            </Grid>

            <Grid item>
                <Link component={GLink} to="/auth/signup">
                <Card>
                    <CardActionArea>
                    <CardMedia
                        component="img"
                        className={classes.media}
                        title="I am a students"
                    />
                    <Typography className={classes.text}> I am a student </Typography>
                    </CardActionArea>
                </Card>
                </Link>
            </Grid>
            </Grid>
        </Grid>

        <Grid item sm={false} md={2} className={classes.image} />
        </Grid>
    </Container>
  );
};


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
    height: 70,
    width: 90,
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(2),
    marginLeft: "auto",
    marginRight: "auto"
  },
  text: {
    marginLeft: theme.spacing(2),
    marginRight: theme.spacing(2),
    marginBottom: theme.spacing(2),
    fontWeight: "bold"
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


export default DiscoverRestaurant;