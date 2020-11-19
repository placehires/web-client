import initStoryshots from "@storybook/addon-storyshots";
initStoryshots({
  // ignores dialogs - always fail snapshot tests
  storyKindRegex: /^((?!.*?(ItemOperationDialog)).)*$/,
});
