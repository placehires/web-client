import { Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";

import { headerBottomBorder } from "../../constants/styles";

type MiddleHeaderProps = {
  subHeader: string;
  header: string | React.ReactNode;
  headerBorderWidth?: number;
  maxWidth?: number;
};

const MiddleHeader: React.FC<MiddleHeaderProps> = ({
  subHeader,
  header,
  headerBorderWidth = 112,
  maxWidth = 655
}) => {
  const classes = useStyles({ headerBorderWidth, maxWidth });

  return (
    <>
      <Typography variant="subtitle1" align="center">
        {subHeader}
      </Typography>
      <div>
        <Typography variant="h3" component="h2" className={classes.header} align="center">
          {header}
        </Typography>
      </div>
    </>
  );
};

const useStyles = makeStyles<Theme, Partial<MiddleHeaderProps>>((theme: Theme) => ({
  header: (props) => ({
    ...headerBottomBorder(theme, {
      width: props.headerBorderWidth,
      position: "center",
      bottomSpacing: -4
    }),
    marginRight: "auto",
    marginLeft: "auto",
    maxWidth: props.maxWidth
  })
}));

export default MiddleHeader;
