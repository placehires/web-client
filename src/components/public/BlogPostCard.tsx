import { makeStyles } from "@matchii-dev/react-component-library";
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
  const dateFormat = `dd MMM${isSameYear(new Date(), publishedDate) ? "" : ", yyy'"}`;

  return (
    <Link to={`/${slug}`} className={classes.link}>
      <Card
        className={classes.card}
        sx={{
          padding: {
            md: 4,
            xs: 2
          },
          minHeight: {
            md: featured ? 500 : "unset",
            sm: featured ? 300 : "unset"
          }
        }}
      >
        <GatsbyImage className={classes.media} image={image} alt="" />
        <div>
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
        </div>
        <div>
          <Typography
            component="h2"
            sx={{
              color: "white",
              mb: 3.5,
              fontWeight: 500,
              ...multiLineTrim(2),
              fontSize: {
                md: featured ? 28 : 20,
                xs: featured ? 24 : 18
              }
            }}
          >
            {title}
          </Typography>
          <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
            <Box display="flex" color="white">
              <Avatar sx={{ height: 40, width: 40, mr: 2 }} />
              <Box display="flex" flexDirection="column" justifyContent="center">
                <Typography color="white" fontWeight={500} lineHeight={1}>
                  {author}
                </Typography>
                {/* Verified writer */}
                {/*<Box display="flex" alignItems="center" color="white" mt="0.5rem">*/}
                {/*  <CheckCircle fontSize="small" color="success" sx={{ mr: "0.5rem" }} />*/}
                {/*  <Typography variant="caption" color="inherit">*/}
                {/*    <i>Verified writer</i>*/}
                {/*  </Typography>*/}
                {/*</Box>*/}
              </Box>
            </Box>
            <Typography className={classes.date}>{format(new Date(date), dateFormat)}</Typography>
          </Box>
        </div>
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
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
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
    fontWeight: 600,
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
