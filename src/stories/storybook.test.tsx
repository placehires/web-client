import initStoryshots, { snapshotWithOptions } from "@storybook/addon-storyshots";
import React from "react";

jest.mock("@material-ui/core/Modal", () => () => <div id="modal" />);

initStoryshots({
  test: snapshotWithOptions({
    createNodeMock: (element: any) => {
      return document.createElement(element.type);
    }
  } as any)
});
