import { Button, Container, Grid, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { Link, graphql, useStaticQuery } from "gatsby";
import React from "react";

import { TEXT_CAPITALIZE, noBackgroundWrapper } from "../../styles/variables";

type ContactUsSectionProps = {
  userType?: "applicant" | "recruiter";
  minHeight?: number;
};

const ContactUsSection: React.FC<ContactUsSectionProps> = ({ userType = "", minHeight }) => {
  const classes = useStyles({ minHeight });

  return (
    <div className={classes.wrapper}>
      <Typography variant="subtitle1">CONNECT WITH US</Typography>
      <Typography variant="h3" component="h2" display="inline" className={classes.header}>
        Keep in touch with us.
      </Typography>
      <Button
        component={Link}
        to="/contact-us"
        state={{
          userType
        }}
        variant="contained"
        color="primary"
        className={classes.actionButton}
      >
        Contact us
      </Button>
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<ContactUsSectionProps>>((theme: Theme) => ({
  wrapper: (props) => ({
    ...noBackgroundWrapper(props.minHeight),
    alignItems: "center"
  }),
  header: {
    margin: theme.spacing(0.5, 0, 1)
  },
  actionButton: {
    ...TEXT_CAPITALIZE
  }
}));

export default ContactUsSection;
