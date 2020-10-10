import React, { useEffect } from "react";

import useGlobalContext from "../hooks/useGlobalContext";

interface LayoutStyleProps {
  bodyClassName: string;
}

const LayoutStyle: React.FC<LayoutStyleProps> = ({ bodyClassName }) => {
  const { updateState } = useGlobalContext();

  useEffect(() => {
    updateState({ bodyClassName });
    return () => updateState({ bodyClassName: null });
  }, []);
  return <div />;
};

export default LayoutStyle;
