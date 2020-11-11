import { Button, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { Link } from "gatsby";
import React from "react";

import { noBackgroundWrapper } from "../../constants/styles";

type RecoveryPlansLinkProps = {
  minHeight?: number;
  subtitle: string;
  title: string;
};

const RecoveryPlansLink: React.FC<RecoveryPlansLinkProps> = ({ minHeight, subtitle, title }) => {
  const classes = useStyles({ minHeight });

  return (
    <div className={classes.wrapper}>
      <Typography variant="subtitle1">{subtitle}</Typography>
      <Typography variant="h3" component="h2" display="inline" className={classes.header}>
        {title}
      </Typography>
      <Button
        component={Link}
        to="/covid-recovery-plans"
        size="large"
        variant="contained"
        color="primary"
        className={classes.actionButton}
      >
        Discover covid emergency plans
      </Button>
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<RecoveryPlansLinkProps>>((theme: Theme) => ({
  wrapper: (props) => ({
    ...noBackgroundWrapper(props.minHeight),
    alignItems: "center"
  }),
  header: {
    marginBottom: theme.spacing(1)
  },
  actionButton: {}
}));

export default RecoveryPlansLink;
