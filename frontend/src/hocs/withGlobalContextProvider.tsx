import React, { Component } from "react";
import GlobalContext, { GlobalState } from "../contexts/GlobalContext";

const withGlobalContextProvider = (WrappedComponent: React.ComponentType) => {
  return class extends Component {
    constructor(props) {
      super(props);
      this.state = {};
    }

    updateState = (newState: Partial<GlobalState>): Promise<GlobalState> => {
      return new Promise(resolve => {
        this.setState(
          {
            ...this.state,
            ...newState
          },
          () => resolve(this.state)
        );
      });
    };

    render() {
      return (
        <GlobalContext.Provider
          value={{
            updateState: this.updateState,
            state: this.state
          }}
        >
          <WrappedComponent {...this.props} />
        </GlobalContext.Provider>
      );
    }
  };
};

export default withGlobalContextProvider;
