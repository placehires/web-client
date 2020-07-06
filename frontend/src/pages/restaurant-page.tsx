import React from "react";

import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardActionArea,
  TextField,
  FormControl,
  InputAdornment,
  Hidden
} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LocationOn, Whatshot, FavoriteBorder, ExpandMore, Search } from "@material-ui/icons";

const FindRestaurants = () => {
  const classes = useStyles();
  return (
    <Container className={classes.root}>
      <Typography variant="h4" className={classes.bold}>
        Restaurants that you'll love
      </Typography>
      <Typography variant="body2">Browse the restaurants currently open for hire</Typography>

      <Grid container className={classes.linkContainer}>
        <Grid item>
          <Card className={classes.links} variant="outlined">
            <CardActionArea>
              <Typography>Date Posted</Typography>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item>
          <Card className={classes.links} variant="outlined">
            <CardActionArea>
              <Typography>Experience Level</Typography>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item>
          <Card className={classes.links} variant="outlined">
            <CardActionArea>
              <Typography>Company</Typography>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item>
          <Card className={classes.links} variant="outlined">
            <CardActionArea>
              <Typography>All Filters</Typography>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>

      <FormControl fullWidth className={classes.search}>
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
        <Grid item md={4} xs={4}>
          <Card square className={classes.filterCards} raised>
            <CardActionArea>
              <Container>
                <LocationOn className={classes.largeIcon} />
                <Hidden only="xs">
                  <Typography variant="h6" className={classes.bold}>
                    Restaurants Near You
                  </Typography>
                  <Hidden only="sm">
                    <Typography variant="body1">
                      Find restaurants close to your current location
                    </Typography>
                  </Hidden>
                </Hidden>
                <ExpandMore className={classes.medIcon} />
              </Container>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item md={4} xs={4}>
          <Card square className={classes.filterCards} raised>
            <CardActionArea>
              <Container>
                <Whatshot className={classes.largeIcon} />
                <Hidden only="xs">
                  <Typography variant="h6" className={classes.bold}>
                    Your Restaurant Matches
                  </Typography>
                  <Hidden only="sm">
                    <Typography variant="body1">
                      Know more about the restaurants mission and vibe
                    </Typography>
                  </Hidden>
                </Hidden>
                <ExpandMore className={classes.medIcon} />
              </Container>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item md={4} xs={4}>
          <Card square className={classes.filterCards} raised>
            <CardActionArea>
              <Container>
                <FavoriteBorder className={classes.largeIcon} />
                <Hidden only="xs">
                  <Typography variant="h6" className={classes.bold}>
                    Top Picks
                  </Typography>
                  <Hidden only="sm">
                    <Typography variant="body1">
                      Top best restaurants in 2020 you need to visit
                    </Typography>
                  </Hidden>
                </Hidden>
                <ExpandMore className={classes.medIcon} />
              </Container>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={4}>
        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>

        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>

        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>

        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>

        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>

        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>

        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>

        <Grid item xs={6} sm={4} md={3}>
          <Card className={classes.card}>
            <CardMedia
              className={classes.media}
              image={require("../images/burrito.jpg")}
              title="Paella dish"
            />
            <Typography className={classes.cardTitle} color="textSecondary">
              RESTAURANT
            </Typography>
            <Typography variant="h6" className={classes.bold}>
              Burrito Brothers
            </Typography>
            <Typography>Steak served with fries.</Typography>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    marginTop: theme.spacing(5)
  },
  margin: {
    marginBottom: theme.spacing(3)
  },
  links: {
    marginRight: theme.spacing(2),
    padding: theme.spacing(1)
  },
  search: {
    marginBottom: theme.spacing(3)
  },
  linkContainer: {
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3)
  },
  container: {
    marginTop: theme.spacing(14),
    backgroundColor: "#fff",
    padding: theme.spacing(3)
  },
  filterCards: {
    textAlign: "center",
    display: "block",
    alignItems: "center",
    height: theme.spacing(45),
    transitionDuration: "0.3s",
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
  card: {
    marginBottom: theme.spacing(3)
  },
  cardTitle: {
    fontSize: 14
  },
  media: {
    height: 140,
    width: "100%",
    marginBottom: theme.spacing(2),
    marginLeft: "auto",
    marginRight: "auto"
  },
  largeIcon: {
    marginTop: theme.spacing(5),
    height: 130,
    width: 130,
    fill: theme.palette.primary.main
  },
  medIcon: {
    margin: theme.spacing(5),
    height: 50,
    width: 50,
    fill: theme.palette.primary.main
  },
  bold: {
    fontWeight: "bold"
  }
}));

export default FindRestaurants;
