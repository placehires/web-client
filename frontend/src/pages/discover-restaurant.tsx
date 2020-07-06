import React from "react";
import { Typography, Button, Box } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import CheckIcon from "@material-ui/icons/Check";
import ClearIcon from "@material-ui/icons/Clear";
import Rating from "@material-ui/lab/Rating";
import Grid from "@material-ui/core/Grid";
import Card from "@material-ui/core/Card";
import CardMedia from "@material-ui/core/CardMedia";
import theme from "../theme";
import Layout from "../layout/Layout";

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
  rem architecto hic quaerat quasi perferendis!"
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
  let deliveryIcon: React.ReactNode, dineInIcon: React.ReactNode, takeOutIcon: React.ReactNode;

  deliveryIcon = (
    <Grid item className={classes.redIcon}>
      <ClearIcon />
    </Grid>
  );
  dineInIcon = (
    <Grid item className={`${classes.redIcon} ${classes.leftMarginBig}`}>
      <ClearIcon />
    </Grid>
  );
  takeOutIcon = (
    <Grid item className={`${classes.redIcon} ${classes.leftMarginBig}`}>
      <ClearIcon />
    </Grid>
  );

  if (RESTAURANT.delivery) {
    deliveryIcon = (
      <Grid item className={classes.greenIcon}>
        <CheckIcon />
      </Grid>
    );
  }
  if (RESTAURANT.dineIn) {
    dineInIcon = (
      <Grid item className={`${classes.greenIcon} ${classes.leftMarginBig}`}>
        <CheckIcon />
      </Grid>
    );
  }
  if (RESTAURANT.takeOut) {
    takeOutIcon = (
      <Grid item className={`${classes.greenIcon} ${classes.leftMarginBig}`}>
        <CheckIcon />
      </Grid>
    );
  }

  return (
    <Layout>
      <Grid container component="main" className={classes.root}>
        <Grid item sm={12} md={9}>
          <div>
            <Typography variant="h4" className={classes.bold} gutterBottom>
              {RESTAURANT.name}
              <Rating
                name="read-only"
                value={RESTAURANT.rating}
                readOnly
                className={classes.leftMargin}
              />
            </Typography>

            <Box className={classes.topMargin} mb={2}>
              <Button variant="outlined" className={classes.button}>
                Website
              </Button>
              <Button variant="outlined" className={classes.button}>
                Directions
              </Button>
              <Button variant="outlined" className={classes.button}>
                Phone
              </Button>

              <Typography>{RESTAURANT.caption}</Typography>
            </Box>

            <Box mb={theme.spacing(0.5)}>
              <Grid container direction="row" alignItems="center" justify="center">
                {deliveryIcon}
                <Grid item>Delivery</Grid>

                {dineInIcon}
                <Grid item> Dine In </Grid>

                {takeOutIcon}
                <Grid item> Take Out </Grid>
              </Grid>
            </Box>

            <Box mb={theme.spacing(0.5)}>
              <Typography variant="h5" className={classes.bold}>
                About
              </Typography>
              <Typography>{RESTAURANT.about}</Typography>
            </Box>

            <Box mb={theme.spacing(0.5)}>
              <Typography variant="h5" className={classes.bold}>
                History
              </Typography>
              <Typography>{RESTAURANT.history}</Typography>
            </Box>

            <Box mb={theme.spacing(0.5)}>
              <Typography variant="h5" className={classes.bold}>
                We are located here
              </Typography>
              <Typography>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio
                quam alias expedita quidem porro atque accusantium labore voluptate, ut consectetur
                non, rem architecto hic quaerat quasi perferendis!
              </Typography>
            </Box>

            <Box mb={theme.spacing(0.5)}>
              <Typography variant="h5" className={classes.bold} gutterBottom>
                Get to know us more
              </Typography>
              <Grid container spacing={1}>
                <Grid item>
                  <img className={classes.media} src={require("../images/sandwich.jpg")} />
                </Grid>
                <Grid item>
                  <img className={classes.media} src={require("../images/citrus.jpg")} />
                </Grid>
                <Grid item>
                  <img className={classes.media} src={require("../images/egg.jpg")} />
                </Grid>
                <Grid item>
                  <img className={classes.media} src={require("../images/burrito.jpg")} />
                </Grid>
              </Grid>
            </Box>
          </div>
        </Grid>

        <Grid item sm={false} md={3} className={classes.lightBorder}>
          <div className={classes.moreRestaurant}>
            <Typography gutterBottom variant="h6" className={classes.bold + " " + classes.center}>
              More Restaurants
            </Typography>

            {MORE.map((restaurant, i) => (
              <Card className={classes.card} key={i}>
                <CardMedia className={classes.media} image={restaurant.image} />
                <Typography color="textSecondary">{restaurant.type}</Typography>
                <Typography variant="h6" className={classes.bold}>
                  {restaurant.name}
                </Typography>
                <Typography>{restaurant.caption}</Typography>
              </Card>
            ))}
          </div>
        </Grid>
      </Grid>
    </Layout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    marginTop: theme.spacing(5)
  },
  bold: {
    fontWeight: "bolder"
  },
  center: {
    textAlign: "center"
  },
  button: {
    marginRight: theme.spacing(1),
    marginBottom: theme.spacing(1)
  },
  topMargin: {
    marginTop: theme.spacing(1)
  },
  leftMargin: {
    marginLeft: theme.spacing(1)
  },
  card: {
    marginBottom: theme.spacing(3)
  },
  deliveryInfo: {
    display: "flex",
    flexDirection: "row"
  },
  moreRestaurant: {
    margin: theme.spacing(5)
  },
  greenIcon: {
    color: "#00AA00"
  },
  redIcon: {
    color: "#AA0000"
  },
  leftMarginBig: {
    marginLeft: theme.spacing(5)
  },
  image: {
    backgroundImage: `url(${Image})`,
    backgroundRepeat: "no-repeat",
    backgroundColor:
      theme.palette.type === "dark" ? theme.palette.grey[900] : theme.palette.grey[50],
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  media: {
    height: 140,
    width: "auto",
    marginBottom: theme.spacing(2),
    marginLeft: "auto",
    marginRight: "auto"
  },
  lightBorder: {
    borderStyle: "solid",
    borderColor: "#EDEDED"
  }
}));

export default DiscoverRestaurant;
