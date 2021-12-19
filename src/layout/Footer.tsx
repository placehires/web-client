import { makeStyles } from "@matchii-dev/react-component-library";
import { FacebookOutlined, Instagram, LinkedIn, YouTube } from "@mui/icons-material";
import { Avatar, Container, Grid, Link as MLink, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { graphql, Link, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";
import BackgroundImage from "../components/BackgroundImage";
import { PUBLIC_LINKS } from "../constants/general";

const LOGO_QUERY = graphql`
  {
    logo: file(relativePath: { eq: "logoFillWhite.png" }) {
      childImageSharp {
        gatsbyImageData(width: 35, height: 40, quality: 100, layout: FIXED, placeholder: BLURRED)
      }
    }
    footer: file(relativePath: { eq: "footer.png" }) {
      ...fluidImage
    }
  }
`;

const Footer: React.FC = () => {
  const { classes } = useStyles();
  const imagesQuery = useStaticQuery(LOGO_QUERY);
  const logoFixed = imagesQuery.logo.childImageSharp.gatsbyImageData;
  const footer = imagesQuery.footer.childImageSharp.gatsbyImageData;

  return (
    <footer>
      <BackgroundImage
        fullHeight
        image={footer}
        contentClassName={classes.wrapper}
        alt="Matchii Footer Purple Image"
      >
        <Container>
          <Grid container spacing={4}>
            <Grid item md={6} xs={12} sx={{ textAlign: { xs: "center", md: "unset" } }}>
              <Avatar
                sx={{
                  height: 80,
                  width: 80,
                  bgcolor: "rgba(0,0,0,0.05)",
                  mb: "1rem",
                  display: "inline-flex"
                }}
              >
                <GatsbyImage image={logoFixed} loading="eager" alt="" />
              </Avatar>
              <Typography paragraph>
                © 2021 Matchii. All Rights Reserved <br /> 5 Bryant Park, New York, NY 10018 • (212)
                729-5712
              </Typography>
              <MLink
                component={Link}
                to="/privacy-policy"
                variant="body1"
                underline="none"
                color="inherit"
                sx={{ mr: "1rem" }}
              >
                Privacy Policy
              </MLink>
              <MLink
                component={Link}
                to="/terms-of-service"
                variant="body1"
                underline="none"
                color="inherit"
              >
                Terms of Service
              </MLink>
            </Grid>
            <Grid item md={3} xs={6}>
              <Typography variant="h4" component="h3" mb="0.75rem">
                Quick Links
              </Typography>
              {PUBLIC_LINKS.map(({ name, to }) => (
                <Typography
                  key={to}
                  variant="h6"
                  component={Link}
                  to={to}
                  sx={{
                    textDecoration: "none",
                    color: "primary.contrastText",
                    display: "block",
                    py: "0.25rem"
                  }}
                >
                  {name}
                </Typography>
              ))}
            </Grid>
            <Grid item md={3} xs={6}>
              <Typography variant="h4" component="h3" mb="2rem" textAlign="center">
                Social
              </Typography>
              <Box display="flex" justifyContent="center" alignItems="center" flexWrap="wrap">
                <SocialMediaLogo
                  href="https://www.facebook.com/matchii.io/"
                  Icon={FacebookOutlined}
                  titleAccess="Matchii Facebook Link"
                />
                <SocialMediaLogo
                  href="https://www.instagram.com/matchii.io/"
                  Icon={Instagram}
                  titleAccess="Matchii Instagram Link"
                />
                <SocialMediaLogo
                  href="https://www.youtube.com/channel/UCG0PhpJTY7x6ostqQcZ5c2g/"
                  Icon={YouTube}
                  titleAccess="Matchii Youtube Link"
                />
                <SocialMediaLogo
                  href="https://linkedin.com/company/matchii"
                  Icon={LinkedIn}
                  titleAccess="Matchii LinkedIn Link"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </BackgroundImage>
    </footer>
  );
};

const SocialMediaLogo = ({ href, titleAccess, Icon }: any) => {
  return (
    <MLink
      href={href}
      color="inherit"
      target="_blank"
      rel="noreferrer"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: 44,
        width: 44,
        borderRadius: 44,
        border: "1px solid rgba(255, 255, 255, 0.1)",
        m: "0.5rem"
      }}
    >
      <Icon titleAccess={titleAccess} />
    </MLink>
  );
};

const useStyles = makeStyles()((theme) => ({
  wrapper: {
    color: "#fff",
    padding: theme.spacing(6)
  }
}));

export default Footer;
