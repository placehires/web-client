import { m as motion, useTransform, useViewportScroll } from "framer-motion";
import React, { useEffect, useState } from "react";
import { TOOLBAR_HEIGHT } from "../../constants/styles";
import theme from "../../gatsby-theme-material-ui-top-layout/theme";

const defaultPageProgressProps = {
  height: 4,
  background: theme.palette.primary.main,
  borderRadius: "0 0 4px 0"
};

export type PageProgressProps = Partial<typeof defaultPageProgressProps>;

/**
 * A linear progress with custom height and border radius
 */
const PageProgress: React.FC<PageProgressProps> = (props) => {
  props = {
    ...defaultPageProgressProps,
    ...props
  };
  const [contentHeight, setContentHeight] = useState(10000);
  const { scrollY } = useViewportScroll();
  const scaleX = useTransform(scrollY, (y) => y / contentHeight);

  useEffect(() => {
    const updateContentHeight = () => {
      const bodyHeight = document.body.clientHeight;
      const footerHeight = document.querySelector("footer")?.offsetHeight || 0;
      setContentHeight(bodyHeight - footerHeight - window.innerHeight);
    };
    updateContentHeight();
    window.addEventListener("resize", updateContentHeight);
    return () => window.removeEventListener("resize", updateContentHeight);
  }, []);

  return (
    <motion.div
      style={{
        position: "fixed",
        top: TOOLBAR_HEIGHT,
        left: 0,
        right: 0,
        scaleX,
        zIndex: 5,
        transformOrigin: "left center",
        ...props
      }}
    />
  );
};

export default PageProgress;
