import React from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Card from "@material-ui/core/Card";
import CardActionArea from "@material-ui/core/CardActionArea";
import CardActions from "@material-ui/core/CardActions";
import CardContent from "@material-ui/core/CardContent";
import CardMedia from "@material-ui/core/CardMedia";
import Button from "@material-ui/core/Button";
import { validatedLink } from "../utils/utils";


type NewsArticleProps = {
  imageSrc: string;
  summary: string;
  title: string;
  author: string;
  date: string;
  slug: string;
}

const NewsArticle: React.FC<NewsArticleProps> = ({ imageSrc, summary, title, author, date, slug }) => {
  const classes = useStyles();
  return (
    <Card className={classes.root}>
      <CardActionArea>
        <CardContent className={classes.author}>
          <Typography className={classes.title} color="primary" gutterBottom>
            {author}
          </Typography>
          <Typography className={classes.date} color="textSecondary" gutterBottom>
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
        <Button size="small" color="primary" href={slug}>
          Read More
        </Button>
      </CardActions>
    </Card>
  );
};

const useStyles = makeStyles({
  root: {
    width: "100%",
  },
  title: {
    fontsize: 11
  },
  media: {
    height: 140
  },
  author: {
    display: "flex",
    justifyContent: "flex-start",
  },
  date:{
    marginLeft: 10,
  }
});

export default  NewsArticle;