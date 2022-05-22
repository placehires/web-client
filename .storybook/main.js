const path = require("path");
const Dotenv = require("dotenv-webpack");

// Location of root node_modules
const modulesDir = path.join(process.cwd(), "node_modules");

// https://github.com/storybookjs/storybook/pull/13300#issuecomment-756675536
const updateEmotionAliases = (config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {
      ...config.resolve.alias,
      "@emotion/core": path.join(modulesDir, "@emotion/react"),
      "@emotion/styled": path.join(modulesDir, "@emotion/styled"),
      "@emotion/styled-base": path.join(modulesDir, "@emotion/styled"),
      "emotion-theming": path.join(modulesDir, "@emotion/react")
    }
  }
});

module.exports = {
  stories: ["../src/**/*.stories.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    {
      name: "@storybook/addon-storysource",
      options: {
        rule: {
          test: /\.stories\.tsx?$/
        }
      }
    },
    "storybook-addon-apollo-client"
  ],
  core: {
    builder: "webpack5"
  },
  managerWebpack: updateEmotionAliases,
  webpackFinal: async (config, { configType }) => {
    // Gatsby setup
    // Transpile Gatsby module because Gatsby includes un-transpiled ES6 code.
    config.module.rules[0].exclude = [/node_modules\/(?!(gatsby)\/)/];
    // Use babel-plugin-remove-graphql-queries to remove static queries from components when rendering in storybook
    config.module.rules[0].use[0].options.plugins.push([
      require.resolve("babel-plugin-remove-graphql-queries"),
      {
        stage: config.mode === `development` ? "develop-html" : "build-html",
        staticQueryDir: "page-data/sq/d"
      }
    ]);
    // Svg setup
    const fileLoaderRule = config.module.rules.find((rule) => rule.test && rule.test.test(".svg"));
    fileLoaderRule.exclude = /\.svg$/;
    config.module.rules.push({
      test: /\.svg$/,
      enforce: "pre",
      use: ["@svgr/webpack", "url-loader"],
      exclude: /fonts\/.*\.svg/,
      include: path.resolve(__dirname, "../")
    });
    // Alias setup
    config.resolve.alias = {
      ...config.resolve.alias,
      // Reach router alias
      "@reach/router": "@gatsbyjs/reach-router"
    };
    // Enable sourcemaps
    if (configType === "PRODUCTION") config.devtool = "inline-source-map";
    // Load env variables
    config.plugins = [
      ...config.plugins,
      new Dotenv({
        path: path.join(process.cwd(), ".env.development")
      })
    ];
    return updateEmotionAliases(config);
  }
};
