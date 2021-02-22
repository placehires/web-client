const path = require("path");
const { fmImagesToRelative } = require("gatsby-remark-relative-images");

exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    node: {
      fs: "empty"
    }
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
    createPage({
      path: node.slug,
      component: path.resolve(`src/templates/${String(node.frontmatter.templateKey)}.tsx`),
      context: {
        id
      }
    });
  });
};

exports.onCreateNode = ({ node, getNodes }) => {
  fmImagesToRelative(node, getNodes, {
    staticFolderName: "/static",
    exclude: ["path"]
  });
};
