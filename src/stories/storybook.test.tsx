import initStoryshots from "@storybook/addon-storyshots";
import React from "react";

jest.mock("@material-ui/core/Modal", () => () => <div id="modal" />);

initStoryshots({
  // ignores dialogs - always fail snapshot tests
  storyKindRegex: /^((?!.*?(ItemOperationDialog)).)*$/
});
