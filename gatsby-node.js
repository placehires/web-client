const path = require("path");
const { fmImagesToRelative } = require("gatsby-remark-relative-images");

exports.onCreateWebpackConfig = ({ actions, stage, plugins }) => {
  const additionalPlugins = [plugins.provide({ Buffer: ["buffer", "Buffer"] })];
  if (stage === "build-javascript" || stage === "develop") {
    additionalPlugins.push(plugins.provide({ process: "process/browser" }));
  }
  actions.setWebpackConfig({
    resolve: {
      alias: {
        path: require.resolve("path-browserify")
      },
      fallback: {
        fs: false,
        stream: false
      }
    },
    plugins: additionalPlugins
  });
};

exports.createPages = async ({ actions, graphql, reporter }) => {
  const { createPage } = actions;

  const result = await graphql(`
    {
      allMdx(limit: 1000) {
        edges {
          node {
            id
            slug
            frontmatter {
              templateKey
            }
          }
        }
      }
    }
  `);
  if (result.errors) {
    reporter.panicOnBuild(`Error while running GraphQL query.`);
    return;
  }

  result.data.allMdx.edges.forEach(({ node }) => {
    const id = node.id;
    let pagePath = node.slug.replace(/-$/);
    const len = pagePath.length;
    if (pagePath[len - 1] !== "/") {
      pagePath = pagePath + "/";
    }
    createPage({
      path: pagePath,
      component: path.resolve(`src/templates/${String(node.frontmatter.templateKey)}.tsx`),
      context: {
        id
      }
    });
  });
};

exports.onCreateNode = ({ node, getNodes }) => {
  // Change image paths in markdown files to relative paths to cms static folder
  fmImagesToRelative(node, getNodes, {
    staticFolderName: "/static",
    include: ["featuredImage"]
  });
  // Replace new line and non-breaking space characters for markdown files
  if (node.internal.type === `MarkdownRemark` || node.internal.type === `Mdx`) {
    const { frontmatter } = node;
    if (frontmatter) {
      Object.keys(frontmatter).forEach((key) => {
        const value = frontmatter[key];
        if (typeof value === "string") {
          frontmatter[key] = value.replace(/&nbsp;/g, "\u00a0").replace(/\\n/g, "\n");
        }
      });
    }
  }
};
