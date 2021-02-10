import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardActions from "@material-ui/core/CardActions";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { Link } from "gatsby";
import GatsbyImage, { FluidObject } from "gatsby-image";
import React from "react";
import { formatDistanceToNowWithoutApproximation } from "../utils/utils";

type NewsArticleProps = {
  fluidImage: FluidObject;
  summary: string;
  title: string;
  author: string;
  date: string;
  slug: string;
};

const NewsArticle: React.FC<NewsArticleProps> = ({
  fluidImage,
  summary,
  title,
  author,
  date,
  slug
}) => {
  const classes = useStyles();
  console.log(date);
  return (
    <Card>
      <CardContent className={classes.author}>
        <Typography color="primary">{author}</Typography>
        <Typography className={classes.date} color="textSecondary">
          Updated{" "}
          {formatDistanceToNowWithoutApproximation(new Date(date), {
            addSuffix: true
          })}
        </Typography>
      </CardContent>
      <GatsbyImage fluid={fluidImage} className={classes.media} />
      <CardContent>
        <Typography gutterBottom variant="h5" component="h2">
          {title}
        </Typography>
        <Typography variant="body2" color="textSecondary" component="p">
          {summary}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="primary" component={Link} to={`/${slug}`}>
          Read More
        </Button>
      </CardActions>
    </Card>
  );
};

const useStyles = makeStyles((theme) => ({
  media: {
    height: 200
  },
  author: {
    display: "flex",
    justifyContent: "flex-start"
  },
  date: {
    marginLeft: theme.spacing(2)
  }
}));

export default NewsArticle;
