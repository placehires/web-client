import { Button, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { Link } from "gatsby";
import React from "react";

import { headerBottomBorder, noBackgroundWrapper } from "../../constants/styles";
import MiddleHeader from "./MiddleHeader";

type InfoSectionProps = {
  children: React.ReactNode;
  minHeight?: number;
  subHeader?: string;
  header?: string | React.ReactNode;
  headerBorderWidth?: number;
  middleHeader?: boolean;
  buttons?: Array<{
    buttonText: string;
    to?: string;
    externalLink?: "new-window" | "same-window";
  }>;
};

const InfoSection: React.FC<InfoSectionProps> = ({
  children,
  minHeight,
  subHeader,
  header,
  headerBorderWidth = 96,
  middleHeader,
  buttons,
}) => {
  const classes = useStyles({ headerBorderWidth, header, minHeight });

  return (
    <div className={classes.wrapper}>
      {header &&
        (middleHeader ? (
          <MiddleHeader
            subHeader={subHeader}
            header={header}
            headerBorderWidth={headerBorderWidth}
          />
        ) : (
          <>
            <Typography variant="subtitle1">{subHeader}</Typography>
            <div>
              <Typography variant="h3" component="h2" className={classes.header}>
                {header}
              </Typography>
            </div>
          </>
        ))}
      <Typography className={classes.content}>{children}</Typography>
      {buttons && (
        <div className={classes.actionButton}>
          {buttons.map(({ buttonText, to, externalLink }, index) => (
            <Button
              key={index}
              {...(externalLink
                ? {
                    component: "a",
                    href: to,
                    target: externalLink === "new-window" && "_blank"
                  }
                : {
                    component: Link,
                    to
                  })}
              variant="contained"
              color="primary"
              size="large"
            >
              {buttonText}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<InfoSectionProps>>((theme: Theme) => ({
  wrapper: (props) => ({
    ...noBackgroundWrapper(props.minHeight)
  }),
  header: (props) => ({
    ...headerBottomBorder(theme, { width: props.headerBorderWidth })
  }),
  content: (props) => ({
    ...(props.header && { marginTop: theme.spacing(4) })
  }),
  actionButton: {
    marginTop: theme.spacing(4),
    display: "flex",
    justifyContent: "space-around"
  }
}));

export default InfoSection;
