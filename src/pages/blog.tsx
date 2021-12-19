import { ArrowRightAlt } from "@mui/icons-material";
import { Button, Container } from "@mui/material";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/system";
import { graphql, useStaticQuery } from "gatsby";
import React, { useState } from "react";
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
  const [showAll, setShowAll] = useState(false);
  const { allMdx, headerImage } = useStaticQuery(query);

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
      <Container sx={{ mb: "5rem" }}>
        <Typography variant="h4" color="primary.main" mt="5rem" mb="1rem">
          Featured
        </Typography>
        <Typography paragraph mb="1rem" maxWidth={600} sx={{ mb: "3.75rem" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget facilisis ut massa egestas.
          Pellentesque odioa urna urna.
        </Typography>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {allMdx.nodes.slice(0, 2).map(({ slug, frontmatter, body }: any) => (
            <Grid item xs={12} md={6} key={slug}>
              <BlogPostCard
                image={frontmatter.featuredImage?.childImageSharp?.gatsbyImageData}
                title={frontmatter.title}
                author={frontmatter.author}
                date={frontmatter.date}
                summary={frontmatter.summary}
                slug={slug}
                content={body}
                featured
              />
            </Grid>
          ))}
        </Grid>
        <Grid container spacing={3}>
          {allMdx.nodes
            .slice(2, showAll ? allMdx.nodes.length : 5)
            .map(({ slug, frontmatter, body }: any) => (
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
        {allMdx.nodes.length > 5 && (
          <Box display="flex" justifyContent="center" mt="3rem">
            <Button
              variant="outlined"
              color="primary"
              sx={{ mx: "auto" }}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Less" : "More"} articles{" "}
              <ArrowRightAlt fontSize="small" sx={{ ml: "0.5rem" }} />
            </Button>
          </Box>
        )}
      </Container>
    </PublicLayout>
  );
};

export default Blog;
