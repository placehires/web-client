import initStoryshots, { snapshotWithOptions } from "@storybook/addon-storyshots";
import React from "react";

jest.mock("@mui/material/Modal", () => () => <div id="modal" />);

initStoryshots({
  test: snapshotWithOptions({
    createNodeMock: (element: any) => {
      return document.createElement(element.type);
    }
  } as any)
});
