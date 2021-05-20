import { Button, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React from "react";
import { signUpFormUrl } from "../../constants/general";
import { noBackgroundWrapper } from "../../constants/styles";

type SignUpFormLinkProps = {
  minHeight?: number;
  subtitle: string;
  title: string;
};

const SignUpFormLink: React.FC<SignUpFormLinkProps> = ({ minHeight, subtitle, title }) => {
  const classes = useStyles({ minHeight });

  return (
    <div className={classes.wrapper}>
      <Typography variant="subtitle1">{subtitle}</Typography>
      <Typography variant="h3" component="h2" display="inline" className={classes.header}>
        {title}
      </Typography>
      <Button
        href={signUpFormUrl}
        target="_blank"
        rel="noreferrer"
        size="large"
        variant="contained"
        color="primary"
      >
        Sign up for launch
      </Button>
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<SignUpFormLinkProps>>((theme: Theme) => ({
  wrapper: (props) => ({
    ...noBackgroundWrapper(props.minHeight),
    alignItems: "center"
  }),
  header: {
    marginBottom: theme.spacing(1)
  }
}));

export default SignUpFormLink;
