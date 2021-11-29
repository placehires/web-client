import { makeStyles } from "@matchii-dev/react-component-library";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { format, isSameYear } from "date-fns";
import { Link } from "gatsby";
import { GatsbyImage, IGatsbyImageData } from "gatsby-plugin-image";
import React from "react";
import readingTime from "reading-time/lib/reading-time";
import { multiLineTrim } from "../../constants/styles";

type BlogPostCardProps = {
  image: IGatsbyImageData;
  summary: string;
  title: string;
  author: string;
  date: string;
  slug: string;
  content: string;
};

const BlogPostCard: React.FC<BlogPostCardProps> = ({
  image,
  summary,
  title,
  author,
  date,
  slug,
  content
}) => {
  const { classes } = useStyles();
  const publishedDate = new Date(date);
  const dateFormat = `MMM d${isSameYear(new Date(), publishedDate) ? "" : ", yyy'"}`;

  return (
    <Link to={`/${slug}`} className={classes.link}>
      <Card className={classes.card}>
        <CardContent className={classes.author}>
          <Typography color="primary">{author}</Typography>
          <Typography className={classes.date} color="textSecondary">
            {format(new Date(date), dateFormat)} &middot; {readingTime(content).text}
          </Typography>
        </CardContent>
        <GatsbyImage image={image} className={classes.media} alt="" />
        <CardContent>
          <Typography gutterBottom variant="h5" component="h2" className={classes.title}>
            {title}
          </Typography>
          <Typography variant="body2" color="textSecondary" className={classes.summary}>
            {summary}
          </Typography>
        </CardContent>
      </Card>
    </Link>
  );
};

const useStyles = makeStyles()((theme) => ({
  link: {
    display: "block",
    textDecoration: "none",
    height: "100%"
  },
  card: {
    height: "100%",
    "&:hover": {
      boxShadow: theme.shadows[8]
    }
  },
  media: {
    height: 200
  },
  author: {
    display: "flex",
    justifyContent: "flex-start",
    whiteSpace: "nowrap"
  },
  title: {
    ...multiLineTrim(2)
  },
  summary: {
    ...multiLineTrim(3)
  },
  date: {
    marginLeft: theme.spacing(2)
  }
}));

export default BlogPostCard;
