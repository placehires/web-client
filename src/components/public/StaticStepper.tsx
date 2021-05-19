import { Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import classNames from "classnames";
import React from "react";

const defaultStyleOptions = {
  borderColor: "#757575",
  numberLabelSpace: 0
};

const numberDimensionLength = 50;

type StepStyleProps = Partial<typeof defaultStyleOptions>;

export interface StaticStepperProps extends StepStyleProps {
  items: React.ReactNode[];
  vertical?: boolean;
}

const StaticStepper: React.FC<StaticStepperProps> = ({ items, vertical, ...styleProps }) => {
  const classes = useStyles(styleProps);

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
  const classes = useStyles(Object.assign(defaultStyleOptions, styleProps));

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
    padding: theme.spacing(3),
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
    lineHeight: `${numberDimensionLength}px`,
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
  labelInfo: (props) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  }),
  horizontalLabelInfo: (props) => ({
    marginTop: theme.spacing(props.numberLabelSpace)
  }),
  verticalLabelInfo: (props) => ({
    marginLeft: theme.spacing(props.numberLabelSpace)
    // flex: 1
  })
}));

export default StaticStepper;
