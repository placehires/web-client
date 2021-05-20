import { Typography, useMediaQuery } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Breakpoint } from "@material-ui/core/styles/createBreakpoints";
import classNames from "classnames";
import React from "react";

const defaultStyleOptions = {
  borderColor: "#757575",
  numberLabelSpace: 0,
  verticalFullWidth: false
};

const numberDimensionLength = 50;

type StepStyleProps = Partial<typeof defaultStyleOptions>;

export interface StaticStepperProps extends StepStyleProps {
  items: React.ReactNode[];
  vertical?: boolean;
  /**
   * Breakpoint or screen width to switch from horizontal to vertical (from that breakpoint/width down)
   */
  responsiveBreakpointOrWidth?: Breakpoint | number;
}

const StaticStepper: React.FC<StaticStepperProps> = ({
  items,
  vertical,
  responsiveBreakpointOrWidth,
  ...styleProps
}) => {
  const classes = useStyles(styleProps);
  const smDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(responsiveBreakpointOrWidth)
  );
  if (responsiveBreakpointOrWidth) vertical = smDown;

  return (
    <div
      className={classNames(classes.wrapper, {
        [classes.verticalWrapper]: vertical,
        [classes.horizontalWrapper]: !vertical
      })}
    >
      {items.map((item, index) => (
        <Step key={index} stepNumber={index + 1} {...styleProps} vertical={vertical}>
          {item}
        </Step>
      ))}
    </div>
  );
};

interface StepProps extends StepStyleProps {
  stepNumber: number;
  children: React.ReactNode;
  vertical?: boolean;
}

const Step: React.FC<StepProps> = ({ stepNumber, children, vertical, ...styleProps }) => {
  const classes = useStyles(Object.assign(defaultStyleOptions, styleProps, vertical));

  return (
    <div className={classes.step}>
      <Typography
        variant="h4"
        component="span"
        className={classNames(classes.labelNumber, {
          [classes.withConnector]: stepNumber !== 1,
          [classes.verticalConnector]: vertical,
          [classes.horizontalConnector]: !vertical
        })}
      >
        {stepNumber}
      </Typography>
      <div
        className={classNames(classes.labelInfo, {
          [classes.verticalLabelInfo]: vertical,
          [classes.horizontalLabelInfo]: !vertical
        })}
      >
        {children}
      </div>
    </div>
  );
};

const useStyles = makeStyles<Theme, StepStyleProps>((theme: Theme) => ({
  wrapper: {
    display: "flex",
    alignItems: "flex-start"
  },
  horizontalWrapper: {
    "& $step": {
      flexDirection: "column",
      padding: theme.spacing(0, 1)
    },
    "& $labelNumber": {
      margin: "0 auto 8px auto"
    }
  },
  verticalWrapper: {
    flexDirection: "column",
    marginLeft: theme.spacing(2),
    "& $step": {
      width: "100%",
      padding: theme.spacing(2, 0)
    }
  },
  step: {
    flex: 1,
    position: "relative",
    display: "flex",
    alignItems: "center"
  },
  labelNumber: (props) => ({
    border: `1px solid ${props.borderColor}`,
    width: numberDimensionLength,
    height: numberDimensionLength,
    lineHeight: `${numberDimensionLength - 3}px`,
    borderRadius: "50%",
    textAlign: "center",
    color: props.borderColor,
    userSelect: "none",
    backgroundColor: "#fff"
  }),
  withConnector: (props) => ({
    "&::after": {
      content: "''",
      position: "absolute",
      backgroundColor: props.borderColor,
      zIndex: -1
    }
  }),
  horizontalConnector: {
    "&::after": {
      width: "100%",
      height: 1,
      top: numberDimensionLength / 2,
      left: "-50%"
    }
  },
  verticalConnector: {
    "&::after": {
      width: 1,
      left: numberDimensionLength / 2,
      height: "100%",
      top: "-50%"
    }
  },
  labelInfo: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  horizontalLabelInfo: (props) => ({
    marginTop: theme.spacing(props.numberLabelSpace)
  }),
  verticalLabelInfo: (props) => ({
    margin: theme.spacing(0, props.numberLabelSpace),
    flex: props.verticalFullWidth ? 1 : 0
  })
}));

export default StaticStepper;
