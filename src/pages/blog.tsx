import Divider from "@material-ui/core/Divider";
import Grid from "@material-ui/core/Grid";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { graphql, useStaticQuery } from "gatsby";
import React from "react";
import BlogPostCard from "../components/public/BlogPostCard";
import PublicLayout from "../layout/PublicLayout";

const query = graphql`
  query {
    headerImage: file(relativePath: { eq: "blog.png" }) {
      ...fluidImage
    }

    allMdx(
      filter: { frontmatter: { templateKey: { eq: "blog-post" }, featuredPost: { eq: true } } }
      sort: { order: DESC, fields: [frontmatter___date] }
    ) {
      nodes {
        slug
        body
        frontmatter {
          author
          date
          summary
          title
          featuredImage {
            ...fluidImage
          }
        }
      }
    }
  }
`;

const Blog = () => {
  const { allMdx, headerImage } = useStaticQuery(query);
  const classes = useStyles();

  return (
    <PublicLayout headerImage={headerImage.childImageSharp.gatsbyImageData} headerPageTitle="Blog">
      <Typography variant="h4" className={classes.panelRow}>
        Featured
      </Typography>
      <Divider />
      <Grid container className={classes.panel} spacing={3}>
        {allMdx.nodes.map(({ slug, frontmatter, body }: any) => (
          <Grid item xs={12} sm={6} md={4} key={slug}>
            <BlogPostCard
              image={frontmatter.featuredImage?.childImageSharp?.gatsbyImageData}
              title={frontmatter.title}
              author={frontmatter.author}
              date={frontmatter.date}
              summary={frontmatter.summary}
              slug={slug}
              content={body}
            />
          </Grid>
        ))}
      </Grid>
    </PublicLayout>
  );
};

export default Blog;

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    flexGrow: 1,
    marginTop: 20,
    padding: 30,
    marginBottom: 20
  },
  panelRow: {
    margin: theme.spacing(3, 0, 2)
  },
  panel: {
    padding: theme.spacing(3, 0)
  }
}));
