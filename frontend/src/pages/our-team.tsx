import React from "react";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import Layout from "../layout/Layout";
import OurTeamPic from "../images/ourTeam.jpg";
import ThemeImage from "../components/ThemeImage";
// import TeamMember from "../components/ourTeams/TeamMember";
import {
  makeStyles,
  createStyles,
  Theme,
} from "@material-ui/core/styles";
import DefaultPic from "../images/default_profilepic.jpg";
import useMediaQuery from '@material-ui/core/useMediaQuery';
import theme from "../theme";




type TeamMemberProps = {
  imageSrc: string;
  description: string;
  title: string;
  name: string;
};

const TeamMember: React.FC<TeamMemberProps> = ({imageSrc, description, title, name}) => {
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  return (
      <Grid container spacing={isSmall ? 0 : 10} >
          <Grid item xs={12} md={3} > 
              <img src={DefaultPic}></img>
          </Grid>
          <Grid item container direction="column" sm={12} md ={9}> 
              <Grid item> <Typography variant="subtitle1"> <strong> {title} </strong> </Typography> </Grid>
              <Grid item> <Typography variant="subtitle1"> {name} </Typography> </Grid>
              <Grid item> <Typography variant="body1"> {description} </Typography> </Grid>
          </Grid>
      </Grid>
  );
};

const OurTeamPage = () => {
  const classes = useStyles();
  return (
  <Layout>
    {/* <img src={OurTeamPic}></img> */}
    {/* <ThemeImage imageLink={OurTeamPic} /> */}
      <Grid container direction="column" spacing={10}>
        <Grid item> 
          <div className={classes.themeimg}>
            <Typography className={classes.overlay} >Powered by People</Typography>
          </div>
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
};

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    header: {
      fontFamily: "arial",
      fontWeight: "bolder",
      fontSize: theme.spacing(5)
    },
    div: {
      paddingLeft: "0%",
      paddingTop: theme.spacing(0),
      paddingBottom: theme.spacing(0)
    },
    button: {
      marginTop: theme.spacing(10),
      backgroundColor: "#8d0982",
    },
    overlay: {
      position: 'absolute',
      color: "white",
      fontFamily: "arial",
      fontWeight: "bolder",
      fontSize: theme.spacing(5),
      paddingLeft: theme.spacing(10),
      paddingTop: theme.spacing(15),
    },
    themeimg: {
      width: "100%",
      objectFit: "cover",
      height: 400,
      backgroundImage: `url(${OurTeamPic})`
    }
  })
);

export default OurTeamPage;
