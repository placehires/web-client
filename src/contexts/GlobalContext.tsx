import React from "react";

export type GlobalState = {
  bodyClassName?: string;
};

export type GlobalContextType = {
  state: GlobalState;
  updateState: (newState: Partial<GlobalState>) => Promise<GlobalState>;
};

const GlobalContext: React.Context<GlobalContextType> = React.createContext(null);

export default GlobalContext;
