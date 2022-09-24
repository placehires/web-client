// https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md

module.exports = {
  ci: {
    collect: {
      numberOfRuns: 5,
      psiStrategy: "desktop",
      settings: {
        preset: "desktop"
      }
    },
    assert: {
      preset: "lighthouse:no-pwa",
      assertions: {
        "categories:performance": ["error", { minScore: 0.85, aggregationMethod: "optimistic" }],

        "csp-xss": "off", // No policy yet
        "is-crawlable": "off", // Off to use with unique deploy urls
        "uses-rel-preconnect": "off", // Not sure which ones to preconnect (yet)

        // No need, let gatsby take care of it
        "uses-responsive-images": "off",
        "modern-image-formats": "off",

        // TODO: can be reduced to 3 (eliminate jss with mui-rte upgrade, and formik)
        "unused-javascript": ["error", { maxLength: 5 }],
        // TODO: maybe improve if possible (old purple color palette did not have this issue)
        "color-contrast": "off"
      }
    }
  }
};
