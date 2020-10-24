import { Container, Grid, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { Link, graphql, useStaticQuery } from "gatsby";
import Img from "gatsby-image";
import React from "react";

import BackgroundImage from "../components/BackgroundImage";

const LINKS = [
  {
    name: "Home",
    to: "/"
  },
  {
    name: "Our Story",
    to: "/our-story"
  },
  {
    name: "For Restaurants",
    to: "/restaurants"
  },
  {
    name: "For Applicants",
    to: "/applicants"
  },
  {
    name: "Contact Us",
    to: "/contact-us"
  }
];

const LOGO_QUERY = graphql`
  query {
    logo: file(relativePath: { eq: "logoFillWhite.png" }) {
      childImageSharp {
        fixed(width: 35, height: 40, quality: 100) {
          ...GatsbyImageSharpFixed
        }
      }
    }

    footer: file(relativePath: { eq: "footer.png" }) {
      ...fluidImage
    }
  }
`;

const Footer: React.FC = () => {
  const classes = useStyles();
  const imagesQuery = useStaticQuery(LOGO_QUERY);
  const logoFixed = imagesQuery.logo.childImageSharp.fixed;
  const footer = imagesQuery.footer.childImageSharp.fluid;

  return (
    <BackgroundImage
      fullHeight
      fluid={footer}
      contentClassName={classes.wrapper}
      alt="Matchii Footer Purple Image"
    >
      <Container component="div" maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item md={7}>
            <Grid container>
              <Grid item md={10}>
                <Img
                  fixed={logoFixed}
                  loading="eager"
                  fadeIn={false}
                  alt="Matchii Logo"
                  className={classes.logo}
                />
                <Typography variant="body2">
                  Matchii is a selection tool platform aimed at building relations at the workplace
                  between employees and employers in the culinary industry. From a restaurant front,
                  it is screening and selecting possible candidates for junior jobs at restaurants,
                  including back and front house. From an applicant’s front, it is simply creating
                  and filling an application. Collectively, our unique matching algorithm tests all
                  candidates in the platform automatically that fundamentally benefits in terms of
                  organisation of application as well as potentially mitigating the time taken per
                  application.
                </Typography>
              </Grid>
            </Grid>
          </Grid>
          <Grid item md={5}>
            <Typography variant="h4" component="h3">
              Quick Links
            </Typography>
            <div className={classes.linksWrapper}>
              {LINKS.map(({ name, to }) => (
                <Typography key={to} variant="h6" component={Link} to={to} className={classes.link}>
                  {name}
                </Typography>
              ))}
            </div>
          </Grid>
          <Grid item xs={12}>
            <Typography align="center" className={classes.copyright}>
              &copy; {new Date().getFullYear()} Matchii. All Rights Reserved
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </BackgroundImage>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  wrapper: {
    color: "#fff",
    padding: theme.spacing(6)
  },
  logo: {
    top: -12
  },
  linksWrapper: {
    marginTop: 14,
    display: "flex",
    flexDirection: "column"
  },
  link: {
    color: "inherit",
    textDecoration: "none",
    marginBottom: theme.spacing(1)
  },
  copyright: {
    [theme.breakpoints.up("md")]: {
      marginTop: theme.spacing(2)
    }
  }
}));

export default Footer;
