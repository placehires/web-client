const SentryWebpackPlugin = require("@sentry/webpack-plugin");

module.exports = {
  // other configuration
  configureWebpack: {
    plugins: [
      new SentryWebpackPlugin({
        // sentry-cli configuration
        authToken: process.env.SENTRY_AUTH_TOKEN,
        org: "matchii",
        project: "web-client",

        // webpack specific configuration
        include: "./src",
        ignore: ["node_modules", "webpack.config.js"]
      })
    ]
  }
};
