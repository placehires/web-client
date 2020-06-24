import React from "react";
import Grid from "@material-ui/core/Grid";
import DefaultPic from "../../images/default_profilepic.jpg";



type TeamMemberProps = {
    imageSrc: string;
    description: string;
    title: string;
    name: string;
  };

const TeamMember: React.FC<TeamMemberProps> = ({imageSrc, description, title, name}) => {

    return (
        // <h1>  {this.TeamMemberProps.descriptoin} </h1>
        <Grid container spacing={10}>
            <Grid item xs={3} > 
                <img src={DefaultPic}></img>
            </Grid>
            <Grid item container direction="column" xs={9}> 
                <Grid item> {title} </Grid>
                <Grid item> {name} </Grid>
                <Grid item> {description}</Grid>
            </Grid>
        </Grid>
    );
};

export default TeamMember;