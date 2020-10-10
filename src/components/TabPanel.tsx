import Typography from "@material-ui/core/Typography";
import React from "react";

type TopLayoutProps = {
  children: React.ReactNode;
  value: number;
  index: number;
};

const TabPanel: React.FC<TopLayoutProps> = ({ children, value, index }) => {
  return (
    <Typography style={{ width: "100%" }} component="div" hidden={value !== index}>
      {children}
    </Typography>
  );
};

export default TabPanel;
