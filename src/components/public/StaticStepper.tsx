import { Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Breakpoint } from "@material-ui/core/styles/createBreakpoints";
import { Styles } from "@material-ui/styles/withStyles";
import classNames from "classnames";
import React from "react";
import { mergeTwoConditionalStylesResponsively } from "../../utils/styles-utils";

const defaultStyleOptions = {
  borderColor: "#757575",
  numberLabelSpace: 0,
  verticalFullWidth: false,
};

const numberDimensionLength = 50;

type StepStyleProps = Partial<typeof defaultStyleOptions> & {
  /**
   * Breakpoint or screen width to switch from horizontal to vertical
   * (from that breakpoint/width down)
   */
  responsiveBreakpointOrWidth?: Breakpoint | number;
  /**
   * By default the stepper is horizontal. If this is true, it will be vertical.
   * This does not matter if *responsiveBreakpointOrWidth* is set
   */
  vertical?: boolean
};

export interface StaticStepperProps extends StepStyleProps {
  items: React.ReactNode[];
}

const StaticStepper: React.FC<StaticStepperProps> = ({ items, ...styleProps }) => {
  const classes = useStyles(Object.assign(defaultStyleOptions, styleProps));
  console.log(Object.assign(defaultStyleOptions, styleProps))

  return (
    <div className={classes.wrapper}>
      {items.map((item, index) => (
        <Step key={index} stepNumber={index + 1} {...styleProps}>
          {item}
        </Step>
      ))}
    </div>
  );
};

interface StepProps extends StepStyleProps {
  stepNumber: number;
  children: React.ReactNode;
}

const Step: React.FC<StepProps> = ({ stepNumber, children, ...styleProps }) => {
  const classes = useStyles(Object.assign(defaultStyleOptions, styleProps));
  console.log(Object.assign(defaultStyleOptions, styleProps))
  return (
    <div className={classes.step}>
      <Typography
        variant="h4"
        component="span"
        className={classNames(classes.labelNumber, {
          [classes.withConnector]: stepNumber !== 1
        })}
      >
        {stepNumber}
      </Typography>
      <div className={classNames(classes.labelInfo)}>{children}</div>
    </div>
  );
};

const commonStyles: Styles<Theme, StepStyleProps> = {
  wrapper: {
    display: "flex",
    alignItems: "flex-start"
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
  labelInfo: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  }
};

const horizontalStyles: Styles<Theme, StepStyleProps> = (theme) => ({
  step: {
    flexDirection: "column",
    padding: theme.spacing(0, 1)
  },
  withConnector: {
    "&::after": {
      width: "100%",
      height: 1,
      top: numberDimensionLength / 2,
      left: "-50%"
    }
  },
  labelNumber: {
    margin: "0 auto 8px auto"
  },
  labelInfo: (props) => ({
    marginTop: theme.spacing(props.numberLabelSpace)
  })
});

const verticalStyles: Styles<Theme, StepStyleProps> = (theme) => ({
  wrapper: {
    flexDirection: "column",
    marginLeft: theme.spacing(2)
  },
  step: {
    width: "100%",
    padding: theme.spacing(2, 0)
  },
  withConnector: {
    "&::after": {
      width: 1,
      left: numberDimensionLength / 2,
      height: "100%",
      top: "-50%"
    }
  },
  labelInfo: (props) => ({
    margin: theme.spacing(0, props.numberLabelSpace),
    flex: props.verticalFullWidth ? 1 : 0
  })
});

const merged = mergeTwoConditionalStylesResponsively(
  commonStyles,
  {
    styles: verticalStyles,
    condition: (props) => !!props.vertical
  },
  {
    styles: horizontalStyles,
    condition: (props) => !props.vertical
  },
  "responsiveBreakpointOrWidth"
);

const useStyles = makeStyles(merged);

export default StaticStepper;
