import { makeStyles } from "@matchii-dev/react-component-library";
import { Button, Grid, Typography } from "@mui/material";
import { Link } from "gatsby";
import { IGatsbyImageData } from "gatsby-plugin-image";
import React from "react";
import { FULL_SCREEN_WIDTH, LAYOUT_PADDING } from "../../constants/styles";
import BackgroundImage from "../BackgroundImage";

type HalfHalfSectionProps = {
  leftSectionProps: HalfSectionProps;
  rightSectionProps: HalfSectionProps;
};

const HalfHalfImageSection: React.FC<HalfHalfSectionProps> = ({
  leftSectionProps,
  rightSectionProps
}) => {
  const { classes } = useStyles();

  return (
    <div className={classes.wrapper}>
      <Grid container className={classes.container}>
        <HalfSection {...leftSectionProps} extraWidth />
        <HalfSection {...rightSectionProps} />
      </Grid>
    </div>
  );
};

type HalfSectionProps = {
  image: IGatsbyImageData;
  subtitle: string;
  title: string | React.ReactNode;
  text?: string;
  buttonText?: string;
  to?: string;
  extraWidth?: boolean;
  externalLink?: "new-window" | "same-window";
  imageStyle?: Record<string, unknown>;
};

const HalfSection: React.FC<HalfSectionProps> = ({
  image,
  subtitle,
  title,
  text,
  buttonText,
  to,
  externalLink,
  extraWidth,
  imageStyle
}) => {
  const { classes } = useStyles();

  return (
    <Grid item xs={12} md={6}>
      <BackgroundImage
        image={image}
        imgStyle={imageStyle}
        alt=""
        className={classes.halfSectionImage}
        contentClassName={classes.halfSectionContent}
        style={{
          width: extraWidth ? "calc(100% + 1px)" : "100%"
        }}
      >
        <Typography variant="subtitle1" align="center">
          {subtitle}
        </Typography>
        <Typography variant="h3" component="h2" align="center" className={classes.halfSectionTitle}>
          {title}
        </Typography>
        {text && <Typography className={classes.halfSectionText}>{text}</Typography>}
        {buttonText && (
          <Button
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
        )}
      </BackgroundImage>
    </Grid>
  );
};

const useStyles = makeStyles()((theme) => ({
  wrapper: {
    ...FULL_SCREEN_WIDTH,
    backgroundColor: "rgb(44, 12, 84)",
    whiteSpace: "pre-line"
  },
  container: {
    maxWidth: `calc(1128px + ${LAYOUT_PADDING}rem)`,
    marginLeft: "auto",
    marginRight: "auto"
  },
  halfSectionImage: {
    height: 500,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    color: "#fff"
  },
  halfSectionContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  halfSectionTitle: {
    [theme.breakpoints.down("md")]: {
      padding: theme.spacing(0, 4)
    },
    marginBottom: theme.spacing(1),
    padding: theme.spacing(0, 1),
    maxWidth: 550
  },
  halfSectionText: {
    maxWidth: 428,
    textAlign: "center",
    margin: theme.spacing(0, 4, 1)
  }
}));

export default HalfHalfImageSection;
