import { makeStyles } from "@matchii-dev/react-component-library";
import { CheckCircle } from "@mui/icons-material";
import { Avatar, Chip } from "@mui/material";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/system";
import { format, isSameYear } from "date-fns";
import { Link } from "gatsby";
import { GatsbyImage, IGatsbyImageData } from "gatsby-plugin-image";
import React from "react";
import { multiLineTrim } from "../../constants/styles";

type BlogPostCardProps = {
  image: IGatsbyImageData;
  summary: string;
  title: string;
  author: string;
  date: string;
  slug: string;
  content: string;
  featured?: boolean;
};

const BlogPostCard: React.FC<BlogPostCardProps> = ({
  image,
  title,
  author,
  date,
  slug,
  featured
}) => {
  const { classes } = useStyles();
  const publishedDate = new Date(date);
  const dateFormat = `MMM d${isSameYear(new Date(), publishedDate) ? "" : ", yyy'"}`;

  return (
    <Link to={`/${slug}`} className={classes.link}>
      <Card
        className={classes.card}
        sx={{
          padding: {
            md: "2rem",
            xs: "1rem"
          }
        }}
      >
        <GatsbyImage className={classes.media} image={image} alt="" />
        <Chip
          label={featured ? "FEATURED" : ""}
          sx={{
            bgcolor: featured ? "white" : "transparent",
            color: "success.main",
            fontWeight: 600,
            fontSize: "12px",
            mb: "180px"
          }}
        />
        <Typography gutterBottom variant="h5" component="h2" className={classes.title}>
          {title}
        </Typography>

        <Box display="flex" justifyContent="space-between" mt="1rem">
          <Box display="flex" color="white">
            <Avatar sx={{ height: 40, width: 40, mr: "1rem" }} />
            <div>
              <Typography color="white" fontWeight={500} lineHeight={1}>
                {author}
              </Typography>
              <Box display="flex" alignItems="center" color="white" mt="0.5rem">
                <CheckCircle fontSize="small" color="success" sx={{ mr: "0.5rem" }} />
                <Typography variant="caption" color="inherit">
                  <i>Verified writer</i>
                </Typography>
              </Box>
            </div>
          </Box>
          <Typography className={classes.date}>{format(new Date(date), dateFormat)}</Typography>
        </Box>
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
    position: "relative",
    height: "100%",
    borderRadius: "8px",
    background:
      "linear-gradient(180deg, rgba(24, 59, 86, 0.0001) 0%, rgba(22, 49, 70, 0.453847) 72.92%, #152532 100%)",
    color: "primary.contrastText",
    "&:hover": {
      boxShadow: theme.shadows[8]
    }
  },
  media: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: -1
  },
  author: {
    display: "flex",
    justifyContent: "flex-start",
    whiteSpace: "nowrap"
  },
  title: {
    color: "white",
    marginBottom: "1.75rem",
    fontSize: 36,
    fontWeight: 800,
    height: 100,
    ...multiLineTrim(2)
  },
  summary: {
    ...multiLineTrim(3)
  },
  date: {
    color: "#959EAD",
    lineHeight: 1,
    marginLeft: theme.spacing(2)
  }
}));

export default BlogPostCard;
