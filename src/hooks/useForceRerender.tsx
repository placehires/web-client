import { useState } from "react";

const useForceRerender = () => {
  const [value, setValue] = useState(0);
  return () => setValue(value + 1);
};

export default useForceRerender;
