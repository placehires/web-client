import { makeStyles } from "@material-ui/core/styles";
import classNames from "classnames";
import Img, { GatsbyImageProps } from "gatsby-image";
import React from "react";

interface BackgroundImageProps extends GatsbyImageProps {
  className?: string | object;
  fullHeight?: boolean;
  contentClassName?: string | object;
  children?: React.ReactNode;
}

const BackgroundImage: React.FC<BackgroundImageProps> = ({
  className,
  contentClassName,
  fullHeight,
  children,
  ...gatsbyImageProps
}) => {
  const classes = useStyles();

  return (
    <div
      className={classNames(
        classes.backgroundWrapper,
        { [classes.fullHeight]: fullHeight },
        className
      )}
    >
      <div className={classes.imgWrapper}>
        <Img className={classes.img} {...gatsbyImageProps} />
      </div>
      <div className={classNames(classes.content, contentClassName)}>{children}</div>
    </div>
  );
};

const useStyles = makeStyles(() => ({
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
