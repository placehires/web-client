import React from "react";

import { Typography, Card, CardMedia } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";

type CardProps = {
  image: string;
  type?: string;
  name?: string;
  caption?: string;
};

const RestaurantCard: React.FC<CardProps> = ({ image, type, name, caption }) => {
  const classes = useStyles();
  return (
    <Card className={classes.margin}>
      <CardMedia className={classes.media} image={image} />
      <Typography color="textSecondary">{type}</Typography>
      <Typography variant="h6">
        {name}
      </Typography>
      <Typography gutterBottom>{caption}</Typography>
    </Card>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  margin: {
    marginBottom: theme.spacing(3)
  },
  media: {
    height: theme.spacing(20),
    width: "100%",
    marginBottom: theme.spacing(2)
  }
}));

export default RestaurantCard;
