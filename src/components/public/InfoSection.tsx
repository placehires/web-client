import { Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";

import { headerBottomBorder, noBackgroundWrapper } from "../../constants/styles";
import MiddleHeader from "./MiddleHeader";

type InfoSectionProps = {
  children: React.ReactNode;
  subHeader: string;
  header: string;
  headerBorderWidth?: number;
  middleHeader?: boolean;
};

const InfoSection: React.FC<InfoSectionProps> = ({
  children,
  subHeader,
  header,
  headerBorderWidth = 96,
  middleHeader
}) => {
  const classes = useStyles({ headerBorderWidth });

  return (
    <div className={classes.wrapper}>
      {middleHeader ? (
        <MiddleHeader subHeader={subHeader} header={header} headerBorderWidth={headerBorderWidth} />
      ) : (
        <>
          <Typography variant="subtitle1">{subHeader}</Typography>
          <div>
            <Typography variant="h3" component="h2" className={classes.header}>
              {header}
            </Typography>
          </div>
        </>
      )}
      <Typography className={classes.content}>{children}</Typography>
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<InfoSectionProps>>((theme: Theme) => ({
  wrapper: {
    ...noBackgroundWrapper()
  },
  header: (props) => ({
    ...headerBottomBorder(theme, { width: props.headerBorderWidth })
  }),
  content: {
    marginTop: theme.spacing(4)
  }
}));

export default InfoSection;
