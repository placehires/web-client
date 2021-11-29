import { makeStyles } from "@matchii-dev/react-component-library";
import { Button, Typography } from "@mui/material";
import { Link } from "gatsby";
import React from "react";
import { noBackgroundWrapper, TEXT_CAPITALIZE } from "../../constants/styles";

type ContactUsSectionProps = {
  userType?: "applicant" | "recruiter";
  minHeight?: number;
};

const ContactUsSection: React.FC<ContactUsSectionProps> = ({ userType = "", minHeight }) => {
  const { classes } = useStyles({ minHeight });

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

const useStyles = makeStyles<Partial<ContactUsSectionProps>>()((theme, props) => ({
  wrapper: {
    ...noBackgroundWrapper(props.minHeight),
    alignItems: "center"
  },
  header: {
    marginBottom: theme.spacing(1)
  },
  actionButton: {
    ...TEXT_CAPITALIZE
  }
}));

export default ContactUsSection;
