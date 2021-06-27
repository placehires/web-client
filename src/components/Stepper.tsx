import { makeStyles, Theme } from "@material-ui/core/styles";
import React from "react";
import { Typography,
  Step,
  Stepper,
  StepLabel,
  Button,
} from "@material-ui/core";
import BoxLayout from "./BoxLayout";
import ExtendedButton from "./ExtendedButton";



export type StepperProps = {
  children: React.ReactNode[];
  steps: string[];
  title: string;
};



const GenericStepper: React.FC<StepperProps> = ({
  children,
  steps,
  title
}) => {
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((activeStep) => activeStep + 1);
  }

  const getStepContent = (stepIndex: number) => {
    if(stepIndex > children.length-1 || stepIndex < 0){
      return <Typography>Unknown Step</Typography>
    }else{
      return children[stepIndex];
    }
  }

  return (
    <BoxLayout>
      <Typography variant="h4" align="center">
        <strong>{title}</strong>
      </Typography>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          return (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          );
        })}
        <div>
          {activeStep === steps.length ? (
            <div>
              <Typography >
                All steps completed - you're finished
              </Typography>
              <ExtendedButton variant="contained" color="primary" type="submit">
                Publish
              </ExtendedButton>
            </div>
          ) : (
            <div>
              {getStepContent(activeStep)}
              <div>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNext}
                  //className={classes.buttonArea}
                >
                  {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                </Button>
              </div>
            </div>
          )}
        </div>

      </Stepper>
    </BoxLayout>
  );
};

export default GenericStepper;