import { Container, Grid, Link as MLink, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Instagram, LinkedIn, Facebook } from "@material-ui/icons";
import { graphql, Link, useStaticQuery } from "gatsby";
import Img from "gatsby-image";
import React from "react";
import BackgroundImage from "../components/BackgroundImage";
import { PUBLIC_LINKS } from "../constants/general";

const LOGO_QUERY = graphql`
  query {
    logo: file(relativePath: { eq: "logoFillWhite.png" }) {
      childImageSharp {
        fixed(width: 35, height: 40, quality: 100) {
          ...GatsbyImageSharpFixed_withWebp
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
    <footer>
      <BackgroundImage
        fullHeight
        fluid={footer}
        contentClassName={classes.wrapper}
        alt="Matchii Footer Purple Image"
      >
        <Container component="div" maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item sm={7}>
              <Grid container>
                <Grid item sm={10}>
                  <Img
                    fixed={logoFixed}
                    loading="eager"
                    fadeIn={false}
                    className={classes.logo}
                    alt=""
                  />
                  <Typography>A brighter tomorrow starts with you.</Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid item sm={5}>
              <Typography variant="h4" component="h3">
                Quick Links
              </Typography>
              <div className={classes.linksWrapper}>
                {PUBLIC_LINKS.map(({ name, to }) => (
                  <Typography
                    key={to}
                    variant="h6"
                    component={Link}
                    to={to}
                    className={classes.link}
                  >
                    {name}
                  </Typography>
                ))}
              </div>
            </Grid>
            <Grid item xs={12} className={classes.socialMediaWrapper}>
              <div className={classes.halfSeparator} />
              <div className={classes.socialMediaLogoWrapper}>
                <SocialMediaLogo href="https://linkedin.com/company/matchii" Icon={LinkedIn} />
                <SocialMediaLogo href="https://www.instagram.com/matchii.io/" Icon={Instagram} />
                <SocialMediaLogo href="https://www.facebook.com/matchii.io/" Icon={Facebook} />
              </div>
              <div className={classes.halfSeparator} />
            </Grid>
            <Grid item xs={12}>
              <Typography align="center" className={classes.copyright}>
                &copy; {new Date().getFullYear()} Matchii. All Rights Reserved
              </Typography>
              <Typography variant="h3" color="inherit" align="center">
                <MLink
                  component={Link}
                  to="/privacy-policy"
                  variant="body1"
                  underline="none"
                  color="inherit"
                  className={classes.legalLink}
                >
                  Privacy Policy
                </MLink>
                <MLink
                  component={Link}
                  to="/terms-of-service"
                  variant="body1"
                  underline="none"
                  color="inherit"
                  className={classes.legalLink}
                >
                  Terms of Service
                </MLink>
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </BackgroundImage>
    </footer>
  );
};

const SocialMediaLogo = ({ href, Icon }: any) => {
  const classes = useStyles();

  return (
    <MLink
      href={href}
      className={classes.socialMediaLogo}
      color="inherit"
      target="_blank"
      rel="noreferrer"
    >
      <Icon fontSize="large" />
    </MLink>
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
  socialMediaWrapper: {
    display: "flex",
    justifyContent: "center",
    padding: "0 !important"
  },
  halfSeparator: {
    [theme.breakpoints.down("xs")]: {
      display: "none"
    },
    flex: 1,
    position: "relative",
    textAlign: "center",
    "&::before": {
      position: "absolute",
      top: "50%",
      left: 0,
      width: "100%",
      borderTop: `1px solid white`,
      content: "''"
    }
  },
  socialMediaLogoWrapper: {
    display: "flex",
    margin: theme.spacing(0, 2)
  },
  socialMediaLogo: {
    margin: theme.spacing(0, 1),
    display: "flex",
    alignSelf: "center",
    "& :hover": {
      color: "#9A64DD"
    }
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
  },
  legalLink: {
    margin: theme.spacing(0, 2)
  }
}));

export default Footer;
