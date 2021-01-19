import { graphql, useStaticQuery} from "gatsby";
import React from "react";
import PublicLayout from "../layout/PublicLayout";
import { makeStyles, Theme } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import Card from '@material-ui/core/Card';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Button from '@material-ui/core/Button';
// import NewsArticle from "../components/NewsArticle";
const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
      ...fluidImage
    }
  }
`;
const ARTICLES = [{
  img: "../assets/articleThumbnail.png",
  summary: "Hoang la mot chu be noi doi",
  title: "Sheep boy Hoang",
  author: "Hoang",
  date: "2020-12-01",
  readTime: "1min",
},
{
  img: "../assets/articleThumbnail.png",
  summary: "Hoang la mot chu be noi doi",
  title: "Sheep boy Hoang",
  author: "Hoang",
  date: "2020-1-01",
  readTime: "3min",
}];

const Articles = () => {
    const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
    const classes = useStyles();
    const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;
    const [value, setValue] = React.useState(0);
    const Posts = ARTICLES.map((post) => 
      NewsArticle((post.img, post.summary, post.title, post.author, post.date, post.readTime)));
    
    
    return( 
        <PublicLayout
        headerImage={headerImage}
        headerPageTitle="Articles"
        >
            <section className="panel">
                <div className="panelRow">
                    <h1>Featured </h1>
                      <div className="grids">
                        {ARTICLES.map((post) => <NewsArticle imageSrc={post.img} />}
                      </div>
                    <h1>Trending </h1>
                      <div className="grids">
                        {Posts}
                      </div>
                </div>
            </section>

        </PublicLayout>
    )
};

export default Articles;

const useStyles = makeStyles({
  root: {
    maxWidth: 345,
    borderWidth: 0, 
    shadowColor: 'rgba(0,0,0, 0.0)', 
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0 
  },
  title:{
    fontsize: 11,  
  },
  media: {
      height: 140,
  },
  author:{
      display: "flex",
      justifyContent: "flex-start",
      color:"primary",
  }
  });



  const NewsArticle:  React.FC<NewsArticle> = ({imageSrc, summary, title, author, date, readTime }) => {
    const classes = useStyles();
    return (
      <Card className={classes.root}>
        <CardActionArea>
        <CardContent className={classes.author} >
                <Typography className={classes.title} color="textSecondary" gutterBottom>
                {author}
                </Typography>
                <Typography className={classes.title} color="textSecondary" gutterBottom>
                {date}
                </Typography>

        </CardContent>
          <CardMedia
            className={classes.media}
            image={imageSrc}
            title="Contemplative Reptile"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="h2">
              {title}
            </Typography>
            <Typography variant="body2" color="textSecondary" component="p">
              {summary}
            </Typography>
          </CardContent>
        </CardActionArea>
        <CardActions>
          <Button size="small" color="primary">
            Read More
          </Button>
          <Typography>
            {readTime}
          </Typography>
        </CardActions>
      </Card>
    );
  }
      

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