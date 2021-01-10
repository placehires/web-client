const path = require("path");

exports.createPages = async ({ actions, graphql, reporter }) => {
  const { createPage } = actions;

  const result = await graphql(`
    {
      allMdx(limit: 1000) {
        edges {
          node {
            id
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
      path: node.frontmatter.templateKey,
      component: path.resolve(`src/templates/${String(node.frontmatter.templateKey)}.tsx`),
      context: {
        id
      }
    });
  });
};
