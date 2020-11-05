import { Button, Grid, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { RouteComponentProps } from "@reach/router";
import { Link as GLink, graphql, useStaticQuery } from "gatsby";
import Img from "gatsby-image";
import React from "react";

import { LAYOUT_PADDING } from "../styles/variables";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "notFound.png" }) {
      ...fluidImage
    }
  }
`;

const NotFoundComponent: React.FC<RouteComponentProps> = () => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return (
    <Grid container className={classes.wrapper}>
      <Grid item container xs={5}>
        <Grid item>
          <Typography variant="h2"> OOPS!</Typography>
        </Grid>
        <Grid item>
          <Typography variant="h2" gutterBottom>
            Page Not Found
          </Typography>
        </Grid>
        <Grid item>
          <Typography variant="h6" className={classes.text}>
            The page you are looking for does not exist or has been removed.
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Button
            component={GLink}
            to="/"
            variant="contained"
            color="primary"
            className={classes.button}
          >
            Go Home
          </Button>
        </Grid>
      </Grid>
      <Img fluid={fluidImage} loading="eager" className={classes.img} alt="Not Found Image" />
    </Grid>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  wrapper: {
    height: "100%",
    alignItems: "center",
    position: "relative",
    paddingLeft: theme.spacing(LAYOUT_PADDING)
  },
  button: {
    marginTop: theme.spacing(3),
    [theme.breakpoints.down("xs")]: {
      fontSize: "0.8125rem"
    }
  },
  img: {
    position: "absolute !important" as any,
    top: 0,
    right: 0,
    bottom: 0,
    width: "66%"
  },
  text: {
    fontWeight: 400
  }
}));

export default NotFoundComponent;
