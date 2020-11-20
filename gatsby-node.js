const SentryWebpackPlugin = require("@sentry/webpack-plugin");

exports.onCreateWebpackConfig = ({ actions }) => {
  const env = process.env.ACTIVE_ENV || process.env.NODE_ENV;
  actions.setWebpackConfig({
    plugins:
      (env === "production" || env === "staging") && process.env.SENTRY_AUTH_TOKEN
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
