import { Card, CardActionArea, CardMedia, Grid, Link, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { Link as GLink, graphql, useStaticQuery } from "gatsby";
import React from "react";

import AuthLayout from "../layout/AuthLayout";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "present.jpg" }) {
      ...fluidImage
    }
  }
`;

const SignupPage = () => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return (
    <AuthLayout fluidImage={fluidImage}>
      <Grid container justify="center" spacing={6}>
        <Grid item>
          <Link underline="none" component={GLink} to="/auth/signup">
            <Card>
              <CardActionArea className={classes.cardAction}>
                <CardMedia
                  component="img"
                  className={classes.media}
                  image={require("../images/business.jpg")}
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
                  image={require("../images/business.jpg")}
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
