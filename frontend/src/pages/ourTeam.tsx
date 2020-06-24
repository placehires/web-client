import React from "react";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import Layout from "../layout/Layout";
import OurTeamPic from "../images/ourTeam.jpg";
import ThemeImage from "../components/ThemeImage";
import TeamMember from "../components/ourTeams/TeamMember";

const OurTeamPage = () => (
  <Layout>
    {/* <img src={OurTeamPic}></img> */}
    {/* <ThemeImage imageLink={OurTeamPic} /> */}
      <Grid container direction="column" spacing={10}>
        <Grid item> 
          <ThemeImage imageLink={OurTeamPic} />
        </Grid>
        <Grid item>
          <Typography component="h1" variant="h3" align="center">
            Our Team
          </Typography>
        </Grid>
        <Grid item container>
          <Grid item sm={1}/>
          <Grid item container direction="column" xs={12} sm={10} spacing={4}> 
            <Grid item>
              <TeamMember 
              imageSrc="../../images/default_profilepic.jpg"
              name="Sebastian Rosas" 
              description="Sebastian Rosas is the founder of MATCHII, which he started since last year. During the company early months, he has achieved numerous records. He is still one of the best economists. So look out for him."
              title="CEO"/>
            </Grid>
            <Grid item>
              <TeamMember 
                imageSrc="../../images/default_profilepic.jpg"
                name="Sebastian Rosas" 
                description="Sebastian Rosas"
                title="CEO"/>
            </Grid>
            <Grid item>
              <TeamMember 
                imageSrc="../../images/default_profilepic.jpg"
                name="Sebastian Rosas" 
                description="Sebastian Rosas"
                title="CEO"/>
              </Grid>
            <Grid item>
              <TeamMember 
                imageSrc="../../images/default_profilepic.jpg"
                name="Sebastian Rosas" 
                description="Sebastian Rosas"
                title="CEO"/>
            </Grid>
          </Grid>
          <Grid item sm={1}/>
        </Grid> 
      </Grid>
  </Layout>
);

export default OurTeamPage;
