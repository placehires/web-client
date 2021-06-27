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
  const { header, content, children, infoSide = "left", minHeight } = props;
  const classes = useStyles({ infoSide, minHeight });
  const infoHalf = (side: "left" | "right") => (
    <Grid item xs={12} md={6} container alignItems="center" className={classes[`${side}InfoSide`]}>
      <InfoSection header={header} minHeight={0} content={content} noPadding />
    </Grid>
  );

  return (
    <div className={classes.wrapper}>
      <Grid container>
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

const useStyles = makeStyles<Theme, Partial<HalfHalfInfoSectionProps>>((theme: Theme) => ({
  wrapper: (props) => ({
    ...noBackgroundWrapper(props.minHeight)
  }),
  // eslint-disable-next-line
  leftInfoSide: (props) => ({
    ...(props.infoSide !== "left" && hideMdUp(theme)),
    [theme.breakpoints.down("sm")]: {
      marginBottom: theme.spacing(4)
    }
  }),
  // eslint-disable-next-line
  rightInfoSide: (props) => ({
    ...(props.infoSide !== "right" && hideMdUp(theme)),
    [theme.breakpoints.down("sm")]: {
      display: "none"
    }
  })
}));

export default HalfHalfInfoSection;
