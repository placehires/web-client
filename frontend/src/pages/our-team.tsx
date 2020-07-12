import React from "react";
import { Typography, Grid, useMediaQuery } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Layout from "../layout/Layout";
import ourTeamPic from "../images/static/ourTeam.jpg";
import defaultProfile from "../images/static/defaultProfilePic.jpg";

const OurTeamPage = () => {
  const classes = useStyles();

  return (
    <Layout>
      <Grid container direction="column" spacing={10}>
        <Grid item>
          <div className={classes.themeImg}>
            <Typography className={classes.overlay}>Powered by People</Typography>
          </div>
        </Grid>
        <Grid item>
          <Typography component="h1" variant="h3" align="center">
            Our Team
          </Typography>
        </Grid>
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
      </Grid>
    </Layout>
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
        <img src={imageSrc} alt="" style={{ width: "100%" }} />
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
  overlay: {
    position: "absolute",
    color: "white",
    fontFamily: "arial",
    fontWeight: "bolder",
    fontSize: theme.spacing(5),
    paddingLeft: theme.spacing(10),
    paddingTop: theme.spacing(15)
  },
  themeImg: {
    width: "100%",
    objectFit: "cover",
    height: 400,
    backgroundImage: `url(${ourTeamPic})`
  }
}));

export default OurTeamPage;
