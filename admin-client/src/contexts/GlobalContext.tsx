import React from "react";

export type GlobalState = {};

export type GlobalContextType = {
  state: GlobalState;
  updateState: (newState: Partial<GlobalState>) => Promise<GlobalState>;
};

const GlobalContext = React.createContext(undefined as GlobalContextType | undefined);

export default GlobalContext;
