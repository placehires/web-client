import React, { useContext } from "react";
import GlobalContext, { GlobalContextType } from "../contexts/GlobalContext";

const useGlobalContext = () => useContext(GlobalContext) as GlobalContextType;

export default useGlobalContext;
