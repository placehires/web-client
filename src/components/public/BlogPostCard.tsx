import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardActions from "@material-ui/core/CardActions";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { format, isSameYear } from "date-fns";
import { Link } from "gatsby";
import GatsbyImage, { FluidObject } from "gatsby-image";
import React from "react";
import readingTime from "reading-time";
import { MULTI_LINE_TRIM } from "../../constants/styles";

type BlogPostCardProps = {
  fluidImage: FluidObject;
  summary: string;
  title: string;
  author: string;
  date: string;
  slug: string;
  content: string;
};

const BlogPostCard: React.FC<BlogPostCardProps> = ({
  fluidImage,
  summary,
  title,
  author,
  date,
  slug,
  content
}) => {
  const classes = useStyles();
  const publishedDate = new Date(date);
  const dateFormat = `MMM d${isSameYear(new Date(), publishedDate) ? "" : ", yyy'"}`;

  return (
    <Card>
      <CardContent className={classes.author}>
        <Typography color="primary">{author}</Typography>
        <Typography className={classes.date} color="textSecondary">
          {format(new Date(date), dateFormat)} &middot; {readingTime(content).text}
        </Typography>
      </CardContent>
      <GatsbyImage fluid={fluidImage} className={classes.media} />
      <CardContent>
        <Typography gutterBottom variant="h5" component="h2" className={classes.title}>
          {title}
        </Typography>
        <Typography variant="body2" color="textSecondary" className={classes.summary}>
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
    justifyContent: "flex-start",
    whiteSpace: "nowrap"
  },
  title: {
    ...MULTI_LINE_TRIM(2)
  },
  summary: {
    ...MULTI_LINE_TRIM(3)
  },
  date: {
    marginLeft: theme.spacing(2)
  }
}));

export default BlogPostCard;
