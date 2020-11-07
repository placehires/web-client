import { Container, Grid, Typography, useMediaQuery } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { graphql, useStaticQuery } from "gatsby";
import React from "react";

import defaultProfile from "../assets/defaultProfilePic.jpg";
import BackgroundImage from "../components/BackgroundImage";
import PublicHeader from "../layout/PublicHeader";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "ourTeam.jpg" }) {
      ...fluidImage
    }
  }
`;

const OurTeamPage = () => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return (
    <>
      <PublicHeader />
      <BackgroundImage
        fluid={fluidImage}
        loading="eager"
        style={{ height: 400 }}
        alt="Matchii Team"
      >
        <Container maxWidth="lg">
          {/*<Typography className={classes.overlay}>Powered by People</Typography>*/}
        </Container>
      </BackgroundImage>
      <Container maxWidth="lg">
        <Typography component="h1" variant="h3" align="center" className={classes.header}>
          Our Team
        </Typography>
        <Grid item container>
          <Grid item sm={1} />
          <Grid item container direction="column" xs={12} sm={10} spacing={4}>
            <Grid item>
              <TeamMember
                imageSrc={defaultProfile}
                name="Sebastian Rosas"
                description="Sebastian Rosas is the founder of MATCHII, which he started since last year. During the company early months, he has achieved numerous records. He is still one of the best economists. So look out for him."
                title="CEO"
              />
            </Grid>
            <Grid item>
              <TeamMember
                imageSrc={defaultProfile}
                name="Sebastian Rosas"
                description="Sebastian Rosas is the founder of MATCHII, which he started since last year. During the company early months, he has achieved numerous records. He is still one of the best economists. So look out for him."
                title="CEO"
              />
            </Grid>
            <Grid item>
              <TeamMember
                imageSrc={defaultProfile}
                name="Sebastian Rosas"
                description="Sebastian Rosas is the founder of MATCHII, which he started since last year. During the company early months, he has achieved numerous records. He is still one of the best economists. So look out for him."
                title="CEO"
              />
            </Grid>
            <Grid item>
              <TeamMember
                imageSrc={defaultProfile}
                name="Sebastian Rosas"
                description="Sebastian Rosas is the founder of MATCHII, which he started since last year. During the company early months, he has achieved numerous records. He is still one of the best economists. So look out for him."
                title="CEO"
              />
            </Grid>
          </Grid>
          <Grid item sm={1} />
        </Grid>
      </Container>
    </>
  );
};

type TeamMemberProps = {
  imageSrc: string;
  description: string;
  title: string;
  name: string;
};

const TeamMember: React.FC<TeamMemberProps> = ({ imageSrc, description, title, name }) => {
  const isSmall = useMediaQuery((theme: Theme) => theme.breakpoints.down("xs"));

  return (
    <Grid container spacing={isSmall ? 0 : 5}>
      <Grid item xs={12} sm={5} md={4}>
        <img src={imageSrc} alt={`Matchii ${title} Avatar`} style={{ width: "100%" }} />
      </Grid>
      <Grid item container direction="column" xs={12} sm={7} md={8}>
        <Grid item>
          <Typography variant="h6">{name}</Typography>
        </Grid>
        <Grid item>
          <Typography variant="subtitle2">{title}</Typography>{" "}
        </Grid>
        <Grid item>
          <Typography variant="body1"> {description} </Typography>{" "}
        </Grid>
      </Grid>
    </Grid>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  header: {
    margin: theme.spacing(3, 0, 3)
  },
  overlay: {
    position: "absolute",
    color: "white",
    fontFamily: "arial",
    fontWeight: "bolder",
    fontSize: theme.spacing(5),
    paddingLeft: theme.spacing(10),
    paddingTop: theme.spacing(15)
  }
}));

export default OurTeamPage;
