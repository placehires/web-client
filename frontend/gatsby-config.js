module.exports = {
  siteMetadata: {
    title: `Matchii`,
    description: `Matchii is a platform that helps connect applicants with business owners and companies, who are seeking new professionals. The web-app will provide a direct link between what the applicants are seeking for and what the job openings require, eliminating many facets of the preliminary screening process on the employer's side. Applicants will also enjoy a faster process in terms of being matched with the most suitable positions whose values align with theirs.`,
    author: `@hoang-nguyen`,
    lang: `en`
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/src/images`
      }
    },
    `gatsby-transformer-remark`,
    {
      resolve: `gatsby-plugin-typescript`,
      options: {
        isTSX: true,
        allExtensions: true
      }
    },
    {
      resolve: `gatsby-plugin-material-ui`,
      options: {
        stylesProvider: {
          injectFirst: true
        }
      }
    },
    {
      resolve: `gatsby-plugin-create-client-paths`,
      options: { prefixes: [`/app/*`] }
    },
    {
      resolve: "gatsby-plugin-webpack-bundle-analyser-v2",
      options: {
        devMode: true,
        defaultSizes: "gzip"
      },
    },
  ]
};
