const path = require("path");
const fmImagesToRelative = require("./fmImagesToRelative");

exports.onCreateWebpackConfig = ({ actions, stage, plugins, loaders }) => {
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
  // Fix self is not defined webpack error
  // if (stage === "develop-html" || stage === "build-html") {
  //   actions.setWebpackConfig({
  //     module: {
  //       rules: [
  //         {
  //           test: /react-notifications-component/,
  //           use: loaders.null()
  //         }
  //       ]
  //     }
  //   });
  // }
};

exports.createPages = async ({ actions, graphql, reporter }) => {
  const { createPage } = actions;
  // Get all nodes from MDX plugin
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

  // Create pages for each node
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

exports.onCreateNode = ({ node, getNodes, actions }) => {
  // Change image paths in markdown files to relative paths to cms static folder
  const transformedFm = fmImagesToRelative(node, getNodes, {
    staticFolderName: "/static",
    include: ["featuredImage"]
  });

  // Replace new line and non-breaking space characters for markdown files
  if (node.internal.type === `MarkdownRemark` || node.internal.type === `Mdx`) {
    if (transformedFm) {
      Object.keys(transformedFm).forEach((key) => {
        const value = transformedFm[key];
        if (typeof value === "string") {
          transformedFm[key] = value.replace(/&nbsp;/g, "\u00a0").replace(/\\n/g, "\n");
        }
      });
    }
  }
  actions.createNodeField({ node, name: "frontmatter", value: transformedFm });
};
