import { makeStyles } from "@matchii-dev/react-component-library";
import { Typography } from "@mui/material";
import React from "react";
import { headerBottomBorder } from "../../constants/styles";

export type InfoHeaderProps = {
  header: string | React.ReactNode;
  headerBorderWidth?: number;
  maxWidth?: number;
  center?: boolean;
};

const InfoHeader: React.FC<InfoHeaderProps> = ({
  header,
  headerBorderWidth = 112,
  maxWidth = 655,
  center
}) => {
  const { classes } = useStyles({ headerBorderWidth, maxWidth, center: center });
  const align = center ? "center" : "inherit";

  return (
    <div>
      <Typography variant="h3" component="h2" className={classes.header} align={align}>
        {header}
      </Typography>
    </div>
  );
};

const useStyles = makeStyles<Partial<InfoHeaderProps>>()((theme, props) => ({
  header: {
    maxWidth: props.maxWidth,
    ...headerBottomBorder(theme, {
      width: props.headerBorderWidth,
      ...(props.center && {
        position: "center",
        bottomSpacing: -4
      })
    }),
    ...(props.center && {
      marginRight: "auto",
      marginLeft: "auto"
    })
  }
}));

export default InfoHeader;
