import { graphql, useStaticQuery } from "gatsby";
import React from "react";
import PublicLayout from "../layout/PublicLayout";
import Divider from '@material-ui/core/Divider';
import Grid, { GridSpacing } from '@material-ui/core/Grid';
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import Typography from "@material-ui/core/Typography";
import NewsArticle from "../components/NewsArticle";
const IMAGE_QUERY = graphql`
    query {
        headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
            ...fluidImage
        }
    }
`;
const ARTICLES = [{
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
  }];

const Articles = () => {
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;
  const classes = useStyles();

  return (
    <PublicLayout
      headerImage={headerImage}
      headerPageTitle="Articles"
    >
      <Typography variant="h4" className={classes.panelRow}>Featured </Typography>
      <Divider />
      <Grid container  className={classes.panel} spacing={3}>
        {ARTICLES.map(({ author, title, img, summary, date }) =>
          <Grid item xs={12} sm={6} md={4}>
            <NewsArticle imageSrc={img} title={title} author={author} date={date} summary={summary}/>
          </Grid>)}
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
      marginBottom: 20,
    },
    panelRow:{
      margin: theme.spacing(3, 0, 2),
    },
    panel:{
      padding: theme.spacing(3, 0)
    }
  }),
);

// export const pageQuery = graphql`
// query indexPageQuery {
//   site {
//     siteMetadata {
//       title
//       description
//     }
//   }
//   allMarkdownRemark(sort: { order: DESC, fields: [frontmatter___date] }) {
//     edges {
//       node {
//         id
//         excerpt(pruneLength: 250)
//         frontmatter {
//           date(formatString: "MMMM DD, YYYY")
//           path
//           title
//           thumbnail
//         }
//       }
//     }
//   }
// }
// `