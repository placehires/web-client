import React, { useContext } from "react";
import GlobalContext, { GlobalContextType } from "../contexts/GlobalContext";

const useGlobalContext = (): GlobalContextType => useContext(GlobalContext);

export default useGlobalContext;
