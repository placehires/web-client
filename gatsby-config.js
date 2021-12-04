const env = process.env.GATSBY_ACTIVE_ENV || process.env.NODE_ENV;
require("dotenv").config({
  path: `.env.${env}`
});

module.exports = {
  siteMetadata: {
    siteUrl: `https://matchii.io`,
    title: `Matchii`,
    description: `Matchii is a platform that helps connect applicants with business owners and companies, who are seeking new professionals. The web-app will provide a direct link between what the applicants are seeking for and what the job openings require, eliminating many facets of the preliminary screening process on the employer's side. Applicants will also enjoy a faster process in terms of being matched with the most suitable positions whose values align with theirs.`,
    author: `@hoang-nguyen`,
    lang: `en`
  },
  flags: {
    DEV_SSR: false,
    PRESERVE_WEBPACK_CACHE: true,
    PRESERVE_FILE_DOWNLOAD_CACHE: true
  },
  plugins: [
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-theme-material-ui`,
      options: {
        webFontsConfig: {
          fonts: {
            google: [
              {
                family: "Raleway",
                variants: ["300", "500", "600", "800"],
                strategy: "cdn"
              },
              {
                family: "Roboto",
                variants: ["300", "400", "500"],
                strategy: "cdn"
              }
            ]
          },
          useMinify: true,
          usePreload: true,
          usePreconnect: true
        }
      }
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Matchii`,
        short_name: `Matchii`,
        start_url: `/`,
        icon: `src/assets/logoCircle.png`,
        display: `standalone`
      }
    },
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        defaults: {
          placeholder: `blurred`,
          quality: 100
        }
      }
    },
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-plugin-typescript`,
      options: {
        isTSX: true,
        allExtensions: true
      }
    },
    {
      resolve: `gatsby-plugin-create-client-paths`,
      options: { prefixes: [`/app/*`] }
    },
    {
      resolve: `@sentry/gatsby`,
      options: {
        dsn: process.env.SENTRY_DSN,
        environment: env,
        ...(env === "production" && { release: process.env.npm_package_version })
      }
    },
    {
      resolve: `gatsby-plugin-webpack-bundle-analyser-v2`,
      options: {
        analyzerMode: "static",
        openAnalyzer: false,
        reportFilename: "../bundle-report.html",
        defaultSizes: "gzip"
      }
    },
    `gatsby-plugin-svgr`,
    // source filesystem
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/src/assets`,
        name: "assets"
      }
    },
    {
      resolve: "gatsby-source-filesystem",
      options: {
        path: `${__dirname}/static/uploads`,
        name: "uploads"
      }
    },
    {
      resolve: "gatsby-source-filesystem",
      options: {
        path: `${__dirname}/src/pages`,
        name: "pages"
      }
    },
    {
      resolve: "gatsby-source-filesystem",
      options: {
        path: `${__dirname}/src/markdown-pages`,
        name: "markdown-pages"
      }
    },
    {
      resolve: `gatsby-plugin-mdx`,
      options: {
        extensions: [`.md`, `.mdx`],
        gatsbyRemarkPlugins: [
          {
            resolve: `gatsby-remark-relative-images`,
            options: {
              staticFolderName: "static"
            }
          }
        ]
      }
    },
    `gatsby-plugin-lodash`,
    // TODO: fix netlify cms setup
    // {
    //   resolve: "gatsby-plugin-netlify-cms",
    //   options: {
    //     manualInit: true,
    //     modulePath: `${__dirname}/src/cms/cms.ts`,
    //     publicPath: "cms",
    //     htmlFavicon: "src/assets/logoCircle.png",
    //     customizeWebpackConfig: (config, { stage, plugins }) => {
    //       config.resolve = {
    //         ...config.resolve,
    //         alias: {
    //           ...config.resolve.alias,
    //           path: require.resolve("path-browserify")
    //         },
    //         fallback: {
    //           ...config.resolve.fallback,
    //           fs: false,
    //           child_process: false,
    //           module: false,
    //           stream: false
    //         }
    //       };
    //       if (stage === "build-javascript" || stage === "develop") {
    //         config.plugins.push(plugins.provide({ process: "process/browser" }));
    //       }
    //       config.plugins.push(plugins.provide({ Buffer: ["buffer", "Buffer"] }));
    //     }
    //   }
    // },
    // `gatsby-plugin-netlify`
  ]
};
