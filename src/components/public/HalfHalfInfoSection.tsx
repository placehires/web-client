import { makeStyles } from "@matchii-dev/react-component-library";
import { Grid } from "@mui/material";
import { Theme } from "@mui/material/styles";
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
  spacing?: number; // defaults to 0
};

const HalfHalfInfoSection: React.FC<HalfHalfInfoSectionProps> = (props) => {
  const { header, content, children, infoSide = "left", minHeight, spacing } = props;
  const { classes } = useStyles({ infoSide, minHeight, spacing });
  const infoHalf = (side: "left" | "right") => (
    <Grid item xs={12} md={6} container alignItems="center" className={classes[`${side}InfoSide`]}>
      <InfoSection header={header} minHeight={0} content={content} noPadding />
    </Grid>
  );

  return (
    <div className={classes.wrapper}>
      <Grid container spacing={spacing}>
        {infoHalf("left")}
        <Grid item xs={12} md={6} container alignItems="center">
          {children}
        </Grid>
        {infoHalf("right")}
      </Grid>
    </div>
  );
};

const hideMdUp = (theme: Theme) => ({
  [theme.breakpoints.up("md")]: {
    display: "none"
  }
});

const useStyles = makeStyles<Partial<HalfHalfInfoSectionProps>>()((theme, props) => ({
  wrapper: {
    ...noBackgroundWrapper(props.minHeight)
  },
  // eslint-disable-next-line
  leftInfoSide: {
    ...(props.infoSide !== "left" && hideMdUp(theme)),
    [theme.breakpoints.down("md")]: {
      marginBottom: theme.spacing(props.spacing ?? 4)
    }
  },
  // eslint-disable-next-line
  rightInfoSide: {
    ...(props.infoSide !== "right" && hideMdUp(theme)),
    [theme.breakpoints.down("md")]: {
      display: "none"
    }
  }
}));

export default HalfHalfInfoSection;
