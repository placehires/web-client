import React from "react";

import {
  Container,
  Typography,
  Grid,
  Card,
  CardActionArea,
  TextField,
  FormControl,
  InputAdornment,
  Hidden,
  Button
} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LocationOn, Whatshot, FavoriteBorder, ExpandMore, Search } from "@material-ui/icons";
import Layout from "../layout/Layout";
import RestaurantCard from "../components/RestaurantCard";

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
  },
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

const FindRestaurants = () => {
  const classes = useStyles();
  return (
    <Layout>
      <Typography variant="h4" className={classes.bold}>
        Restaurants that you'll love
      </Typography>
      <Typography variant="body2" className={classes.margin}>
        Browse the restaurants currently open for hire
      </Typography>

      <Grid container spacing={2} className={classes.margin}>
        <Grid item>
          <Button variant="outlined">Date Posted</Button>
        </Grid>

        <Grid item>
          <Button variant="outlined">Experience Level</Button>
        </Grid>

        <Grid item>
          <Button variant="outlined">Company</Button>
        </Grid>

        <Grid item>
          <Button variant="outlined">All Filters</Button>
        </Grid>
      </Grid>

      <FormControl fullWidth className={classes.margin}>
        <TextField
          label="Search Restaurants"
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            )
          }}
        />
      </FormControl>

      <Grid container spacing={6} className={classes.margin}>
        <Grid item md={4} xs={6} className={classes.flex}>
          <Card square className={classes.filterCards} raised>
            <CardActionArea>
              <Container>
                <LocationOn className={classes.largeIcon} />
                <Typography variant="h6" className={classes.bold}>
                  Restaurants Near You
                </Typography>
                <Hidden smDown>
                  <Typography variant="body1">
                    Find restaurants close to your current location
                  </Typography>
                </Hidden>
                <ExpandMore className={classes.medIcon} />
              </Container>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item md={4} xs={6} className={classes.flex}>
          <Card square className={classes.filterCards} raised>
            <CardActionArea>
              <Container>
                <Whatshot className={classes.largeIcon} />
                <Typography variant="h6" className={classes.bold}>
                  Your Restaurant Matches
                </Typography>
                <Hidden smDown>
                  <Typography variant="body1">
                    Know more about the restaurants mission and vibe
                  </Typography>
                </Hidden>
                <ExpandMore className={classes.medIcon} />
              </Container>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item md={4} xs={6} className={classes.flex}>
          <Card square className={classes.filterCards} raised>
            <CardActionArea>
              <Container>
                <FavoriteBorder className={classes.largeIcon} />
                <Typography variant="h6" className={classes.bold}>
                  Top Picks
                </Typography>
                <Hidden smDown>
                  <Typography variant="body1">
                    Top best restaurants in 2020 you need to visit
                  </Typography>
                </Hidden>
                <ExpandMore className={classes.medIcon} />
              </Container>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={4}>
        {MORE.map((restaurant, i) => (
          <Grid item xs={6} sm={4} md={3} key={i}>
            <RestaurantCard
              image={restaurant.image}
              type={restaurant.type}
              name={restaurant.name}
              caption={restaurant.caption}
              key={i}
            />
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  margin: {
    marginBottom: theme.spacing(3)
  },
  filterCards: {
    textAlign: "center",
    height: theme.spacing(45),
    "&:hover": {
      backgroundColor: theme.palette.primary.main,
      color: "#FFFFFF",
      "& $largeIcon": {
        fill: "#FFFFFF"
      },
      "& $medIcon": {
        fill: "#FFFFFF"
      }
    }
  },
  flex: {
    flexGrow: 1
  },
  largeIcon: {
    marginTop: theme.spacing(5),
    height: 130,
    width: 130,
    fill: theme.palette.primary.main
  },
  medIcon: {
    height: 50,
    width: 50,
    fill: theme.palette.primary.main
  },
  bold: {
    fontWeight: "bold"
  }
}));

export default FindRestaurants;
