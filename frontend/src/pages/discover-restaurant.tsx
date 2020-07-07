import React from "react";
import { Typography, Button, Box, Hidden } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import CheckIcon from "@material-ui/icons/Check";
import ClearIcon from "@material-ui/icons/Clear";
import Rating from "@material-ui/lab/Rating";
import Grid from "@material-ui/core/Grid";
import Card from "@material-ui/core/Card";
import CardMedia from "@material-ui/core/CardMedia";
import Layout from "../layout/Layout";
import theme from "../theme";

const RESTAURANT = {
  name: "Steak House",
  website: "www.steakhouse.com",
  rating: 3,
  dineIn: true,
  takeOut: false,
  delivery: true,
  caption: "We are a restaurant with MATCHII",
  about:
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio quam \
  alias expedita quidem porro atque accusantium labore voluptate, ut consectetur non,            \
  rem architecto hic quaerat quasi perferendis!",
  history:
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio quam \
  alias expedita quidem porro atque accusantium labore voluptate, ut consectetur non,            \
  rem architecto hic quaerat quasi perferendis!",
  images: [
    require("../images/sandwich.jpg"),
    require("../images/citrus.jpg"),
    require("../images/egg.jpg"),
    require("../images/burrito.jpg")
  ]
};

const MORE = [
  {
    name: "Burrito Bros",
    type: "RESTAURANT",
    caption: "We are burrito bros!",
    image: require("../images/burrito.jpg")
  },
  {
    name: "Dimsum Door",
    type: "RESTAURANT",
    caption: "We are Dimsum dooor!",
    image: require("../images/burrito.jpg")
  },
  {
    name: "Curry Court",
    type: "RESTAURANT",
    caption: "We are Curry court!",
    image: require("../images/burrito.jpg")
  },
  {
    name: "Pizza Palace",
    type: "RESTAURANT",
    caption: "We are Pizza palace!",
    image: require("../images/burrito.jpg")
  }
];

const DiscoverRestaurant = () => {
  const classes = useStyles();
  const restaurant = RESTAURANT;
  const moreRestaurants = MORE;

  return (
    <Layout noBodyStyle>
      <Grid container component="main">
        <Grid item sm={12} lg={9} className={classes.main}>
          <div>
            <Typography variant="h4" gutterBottom>
              {restaurant.name}
              <Rating
                name="read-only"
                value={restaurant.rating}
                readOnly
                className={classes.rating}
              />
            </Typography>

            <Box mb={2} mt={1}>
              <Button variant="outlined" className={classes.button}>
                Website
              </Button>
              <Button variant="outlined" className={classes.button}>
                Directions
              </Button>
              <Button variant="outlined" className={classes.button}>
                Phone
              </Button>

              <Typography>{restaurant.caption}</Typography>
            </Box>

            <Box mb={4}>
              <Grid container direction="row" alignItems="center" justify="center" spacing={5}>
                <OptionSection text="Delivery" supported={restaurant.delivery} />
                <OptionSection text="Dine In" supported={restaurant.dineIn} />
                <OptionSection text="Take Out" supported={restaurant.takeOut} />
              </Grid>
            </Box>

            <Box mb={4}>
              <Typography variant="h5">About</Typography>
              <Typography>{restaurant.about}</Typography>
            </Box>

            <Box mb={4}>
              <Typography variant="h5">History</Typography>
              <Typography>{restaurant.history}</Typography>
            </Box>

            <Box mb={4}>
              <Typography variant="h5">We are located here</Typography>
              <Typography>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio
                quam alias expedita quidem porro atque accusantium labore voluptate, ut consectetur
                non, rem architecto hic quaerat quasi perferendis!
              </Typography>
            </Box>

            <Box mb={4}>
              <Typography variant="h5" gutterBottom>
                Get to know us more
              </Typography>
              <Grid container spacing={1}>
                {restaurant.images.map((src, i) => (
                  <Grid item key={i}>
                    <img className={classes.media} src={src} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </div>
        </Grid>

        <Hidden mdDown>
          <Grid item lg={3}>
            <div className={classes.moreRestaurant}>
              <Typography gutterBottom variant="h5" align="center">
                More Restaurants
              </Typography>
              {moreRestaurants.map((restaurant, i) => (
                <Card className={classes.card} key={i}>
                  <CardMedia className={classes.media} image={restaurant.image} />
                  <Typography color="textSecondary">{restaurant.type}</Typography>
                  <Typography variant="h6">{restaurant.name}</Typography>
                  <Typography>{restaurant.caption}</Typography>
                </Card>
              ))}
            </div>
          </Grid>
        </Hidden>
      </Grid>
    </Layout>
  );
};

const OptionSection = ({ supported, text }: any) => {
  return (
    <Grid item>
      <Box display="flex" alignItems="center">
        {supported ? (
          <CheckIcon htmlColor={theme.palette.success.main} />
        ) : (
          <ClearIcon color="error" />
        )}
        {text}
      </Box>
    </Grid>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  layout: {
    padding: 0
  },
  main: {
    marginTop: theme.spacing(5)
  },
  button: {
    marginRight: theme.spacing(1),
    marginBottom: theme.spacing(1)
  },
  rating: {
    marginLeft: theme.spacing(1)
  },
  card: {
    marginBottom: theme.spacing(3)
  },
  moreRestaurant: {
    padding: theme.spacing(5),
    borderLeft: "2px solid #EDEDED"
  },
  media: {
    height: 140,
    width: "auto",
    marginBottom: theme.spacing(2),
    marginLeft: "auto",
    marginRight: "auto"
  }
}));

export default DiscoverRestaurant;
