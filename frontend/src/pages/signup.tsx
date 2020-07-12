import React from "react";
import { Link as GLink } from "gatsby";
import { Typography, Link, Grid, Card, CardMedia, CardActionArea } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import AuthLayout from "../layout/AuthLayout";
import presentImg from "../images/public/present.jpg";

const SignupPage = () => {
  const classes = useStyles();

  return (
    <AuthLayout imageSrc={presentImg}>
      <Grid container justify="center" spacing={6}>
        <Grid item>
          <Link underline="none" component={GLink} to="/auth/signup">
            <Card>
              <CardActionArea className={classes.cardAction}>
                <CardMedia
                  component="img"
                  className={classes.media}
                  image={require("../images/public/business.jpg")}
                  title="I am a business"
                />
                <Typography className={classes.text}> I am a business </Typography>
              </CardActionArea>
            </Card>
          </Link>
        </Grid>

        <Grid item>
          <Link underline="none" component={GLink} to="/auth/signup" state={{ personal: true }}>
            <Card>
              <CardActionArea className={classes.cardAction}>
                <CardMedia
                  component="img"
                  className={classes.media}
                  image={require("../images/public/business.jpg")}
                  title="I am a student"
                />
                <Typography className={classes.text}> I am a student </Typography>
              </CardActionArea>
            </Card>
          </Link>
        </Grid>
      </Grid>
    </AuthLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  cardAction: {
    width: 150,
    height: 150,
    padding: theme.spacing(2, 0),
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  media: {
    height: 70,
    width: 90
  },
  text: {
    fontWeight: 500,
    marginTop: theme.spacing(2)
  }
}));

export default SignupPage;
