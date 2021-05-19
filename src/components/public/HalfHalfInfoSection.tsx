import { Grid } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React from "react";
import { noBackgroundWrapper } from "../../constants/styles";
import InfoSection from "./InfoSection";

export type HalfHalfInfoSectionProps = {
  header: string;
  content: string;
  /** This goes to the opposite side of info content */
  children: React.ReactNode;
  /** Side on which text info is. Defaults to left */
  infoSide?: "left" | "right";
  minHeight?: number; // defaults to 500
};

const HalfHalfInfoSection: React.FC<HalfHalfInfoSectionProps> = (props) => {
  const { header, content, children, infoSide = "left" } = props;
  const classes = useStyles(props);
  const infoHalf = (
    <Grid item xs={12} md={6} container alignItems="center">
      <InfoSection header={header} minHeight={0} content={content} noPadding />
    </Grid>
  );

  return (
    <div className={classes.wrapper}>
      <Grid container>
        {infoSide === "left" && infoHalf}
        <Grid item xs={12} md={6} container alignItems="center">
          {children}
        </Grid>
        {infoSide === "right" && infoHalf}
      </Grid>
    </div>
  );
};

const useStyles = makeStyles<Theme, HalfHalfInfoSectionProps>((theme: Theme) => ({
  wrapper: (props) => ({
    ...noBackgroundWrapper(props.minHeight)
  })
}));

export default HalfHalfInfoSection;
