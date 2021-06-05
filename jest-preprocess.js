const transformer = require("babel-jest");

const babelOptions = {
  presets: ["babel-preset-gatsby"]
};

module.exports = transformer.default.createTransformer(babelOptions);
