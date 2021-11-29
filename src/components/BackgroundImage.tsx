import { makeStyles } from "@matchii-dev/react-component-library";
import classNames from "classnames";
import { GatsbyImage, GatsbyImageProps } from "gatsby-plugin-image";
import React from "react";

type BackgroundImageProps = GatsbyImageProps & {
  className?: string;
  fullHeight?: boolean;
  contentClassName?: string;
  children?: React.ReactNode;
};

const BackgroundImage: React.FC<BackgroundImageProps> = ({
  className,
  contentClassName,
  fullHeight,
  children,
  ...gatsbyImageProps
}) => {
  const { classes } = useStyles();

  return (
    <div
      className={classNames(
        classes.backgroundWrapper,
        { [classes.fullHeight]: fullHeight },
        className
      )}
    >
      <div className={classes.imgWrapper}>
        <GatsbyImage className={classes.img} {...gatsbyImageProps} />
      </div>
      <div className={classNames(classes.content, contentClassName)}>{children}</div>
    </div>
  );
};

const useStyles = makeStyles()(() => ({
  backgroundWrapper: {
    position: "relative"
  },
  fullHeight: {
    height: "100%"
  },
  imgWrapper: {
    position: "absolute",
    width: "100%",
    height: "100%"
  },
  img: {
    width: "100%",
    height: "100%"
  },
  content: {
    position: "relative"
  }
}));

export default BackgroundImage;
