import React from "react";
import Img from "gatsby-image";
import { useStaticQuery, graphql } from "gatsby";
import { Button, Grid, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import HelpIcon from "@material-ui/icons/Help";
import PeopleIcon from "@material-ui/icons/People";
import Layout from "../layout/Layout";
import howItWorksPic from "../images/static/how-it-works.jpg";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "static/how-it-works.jpg" }) {
      ...fluidImage
    }
  }
`;

const HowItWorksPage = () => {
  const classes = useStyles();
  const data = useStaticQuery(IMAGE_QUERY);

  return (
    <Layout fullHeight>
      <Grid container className={classes.wrapper}>
        <Grid
          container
          direction="column"
          className={classes.xsCenter}
          xs={12}
          sm={5}
          md={4}
          spacing={1}
        >
          <Grid item>
            <Typography>FIND YOUR PERFECT JOB</Typography>
          </Grid>
          <Grid item>
            <Typography variant="h4">How It Works</Typography>
          </Grid>
          <Grid item>
            <Typography>
              Match with your favorite restaurants through us. We have the latest technology and
              wisdom to make your time using
            </Typography>
          </Grid>
          {/* use smaller picture for phone-size screen */}
          <Grid item className={classes.smallPicWrapper}>
            <Img fluid={data.file.childImageSharp.fluid} alt="" />
          </Grid>
          <Grid item className={classes.textWithIcon}>
            <HelpIcon color="secondary" />
            <Typography>Fill in a questionnaire we have set up for you.</Typography>
          </Grid>
          <Grid item className={classes.textWithIcon}>
            <PeopleIcon color="secondary" />
            <Typography display="inline"> Get Matched. </Typography>
          </Grid>
          <Grid item>
            <Button className={classes.button} variant="contained" color="primary">
              EXPLORE RESTAURANTS
            </Button>
          </Grid>
        </Grid>
        <Grid item sm={7} md={8} className={classes.bigPicWrapper}>
          <img src={howItWorksPic} alt="" />
        </Grid>
      </Grid>
    </Layout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  wrapper: {
    height: "100%",
    alignItems: "center",
    position: "relative",
    top: theme.spacing(-4)
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    }
  },
  button: {
    marginTop: theme.spacing(3),
    [theme.breakpoints.down("xs")]: {
      fontSize: "0.8125rem"
    }
  },
  xsCenter: {
    [theme.breakpoints.down("xs")]: {
      textAlign: "center"
    }
  },
  smallPicWrapper: {
    [theme.breakpoints.up("sm")]: {
      display: "none"
    },
    "& img": {
      paddingBottom: theme.spacing(4),
      width: "100%",
      height: "100%"
    }
  },
  bigPicWrapper: {
    [theme.breakpoints.down("xs")]: {
      display: "none"
    },
    "& img": {
      width: "100%"
    }
  }
}));

export default HowItWorksPage;
