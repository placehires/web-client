import Divider from "@material-ui/core/Divider";
import Grid from "@material-ui/core/Grid";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { graphql, useStaticQuery } from "gatsby";
import React from "react";
import NewsArticle from "../components/NewsArticle";
import PublicLayout from "../layout/PublicLayout";

const ARTICLES = [
  {
    img: require("../assets/articleThumbnail.png"),
    summary: "Hoang la mot chu be noi doi",
    title: "Sheep boy Hoang",
    author: "Hoang",
    date: "2020-12-01",
    readTime: "1min"
  },
  {
    img: require("../assets/articleThumbnail.png"),
    summary: "Hoang la mot chu be noi doi",
    title: "Sheep boy Hoang",
    author: "Hoang",
    date: "2020-1-01",
    readTime: "3min"
  },
  {
    img: require("../assets/articleThumbnail.png"),
    summary: "Hoang la mot chu be noi doi",
    title: "Sheep boy Hoang",
    author: "Hoang",
    date: "2020-12-01",
    readTime: "1min"
  }
];

const Articles = () => {
  const { allMdx, headerImage } = useStaticQuery(MyQuery);
  const classes = useStyles();

  return (
    <PublicLayout headerImage={headerImage.childImageSharp.fluidImage} headerPageTitle="Articles">
      <Typography variant="h4" className={classes.panelRow}>
        Featured{" "}
      </Typography>
      <Divider />
      <Grid container className={classes.panel} spacing={3}>
        {allMdx.nodes.map(({ slug, frontmatter }) => (
          <Grid item xs={12} sm={6} md={4}>
            <NewsArticle
              imageSrc={frontmatter.img}
              title={frontmatter.title}
              author={frontmatter.author}
              date={frontmatter.date}
              summary={frontmatter.summary}
              slug={slug}
            />
          </Grid>
        ))}
      </Grid>
    </PublicLayout>
  );
};

export default Articles;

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

const MyQuery = graphql`
  query {
    allMdx(filter: { frontmatter: { templateKey: { eq: "blog-post" } } }) {
      nodes {
        slug
        frontmatter {
          author
          date
          summary
          title
        }
      }
    }

    headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
      ...fluidImage
    }
  }
`;
