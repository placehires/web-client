import React from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Typography } from "@material-ui/core";
import { headerBottomBorder, noBackgroundWrapper } from "../styles/variables";

type PublicInfoSectionProps = {
  subHeader: string;
  header: string;
  headerBorderWidth?: number;
  children: React.ReactNode;
};

const PublicInfoSection: React.FC<PublicInfoSectionProps> = ({
  subHeader,
  header,
  headerBorderWidth,
  children
}) => {
  const classes = useStyles({ headerBorderWidth });

  return (
    <div className={classes.wrapper}>
      <Typography variant="subtitle1">{subHeader}</Typography>
      <div>
        <Typography variant="h3" display="inline" className={classes.header}>
          {header}
        </Typography>
      </div>
      <Typography className={classes.content}>{children}</Typography>
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<PublicInfoSectionProps>>((theme: Theme) => ({
  wrapper: {
    ...noBackgroundWrapper()
  },
  header: (props) => ({
    ...headerBottomBorder(theme.palette.primary.main, props.headerBorderWidth)
  }),
  content: {
    marginTop: theme.spacing(5)
  }
}));

export default PublicInfoSection;
