const SentryWebpackPlugin = require("@sentry/webpack-plugin");

exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    plugins:
      (process.env.NODE_ENV === "production" || process.env.NODE_ENV === "staging") &&
      process.env.SENTRY_AUTH_TOKEN
        ? [
            new SentryWebpackPlugin({
              // sentry-cli configuration
              authToken: process.env.SENTRY_AUTH_TOKEN,
              org: "matchii",
              project: "web-client",
              include: "public/"
            })
          ]
        : []
  });
};
