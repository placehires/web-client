import { makeStyles } from "@matchii-dev/react-component-library";
import { Container } from "@mui/material";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { graphql, useStaticQuery } from "gatsby";
import React from "react";
import BlogPostCard from "../components/public/BlogPostCard";
import IntroSection from "../components/public/IntroSection";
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
  const { classes } = useStyles();

  return (
    <PublicLayout>
      <IntroSection
        image={headerImage.childImageSharp.gatsbyImageData}
        title="Blog"
        containerSx={{ height: { sm: 585, xs: 350 } }}
      >
        <Typography variant="h1" align="center" color="primary.contrastText">
          Blog
        </Typography>
      </IntroSection>
      <Container>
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
      </Container>
    </PublicLayout>
  );
};

export default Blog;

const useStyles = makeStyles()((theme) => ({
  panelRow: {
    margin: theme.spacing(3, 0, 2)
  },
  panel: {
    padding: theme.spacing(3, 0)
  }
}));
