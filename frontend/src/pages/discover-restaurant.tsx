import React from "react";
import { Typography, Link, Container, Button, Box, CardHeader } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import CheckIcon from "@material-ui/icons/Check";
import Rating from "@material-ui/lab/Rating";
import Grid from "@material-ui/core/Grid";
import Card from "@material-ui/core/Card";
import CardMedia from "@material-ui/core/CardMedia";
import CardActionArea from "@material-ui/core/CardActionArea";
import Image from "../images/present.jpg";
import { Link as GLink } from "gatsby";
import theme from "../theme";

const DiscoverRestaurant = () => {
  const classes = useStyles();

  return (
    <Grid container component="main" className={classes.root}>
      <Grid item sm={12} md={9} className={classes.lightBorder}>
        <div className={classes.infoContainer}>
          <Typography variant="h4" className={classes.bold} gutterBottom>
            Steak House
            <Rating name="read-only" value={4} readOnly className={classes.leftMargin} />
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

            <Typography>We are a restaurant partenered with Matchii</Typography>
          </Box>

          <Box mb={theme.spacing(0.5)}>
            <Grid container direction="row" alignItems="center" justify="center">
              <Grid item className={classes.icon}>
                <CheckIcon />
              </Grid>
              <Grid item>Delivery</Grid>

              <Grid item className={classes.icon}>
                <CheckIcon />
              </Grid>
              <Grid item> Dine In </Grid>

              <Grid item className={classes.icon}>
                <CheckIcon />
              </Grid>
              <Grid item> Take Out </Grid>
            </Grid>
          </Box>

          <Box mb={theme.spacing(0.5)}>
            <Typography variant="h5" className={classes.bold}>
              About
            </Typography>
            <Typography>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio quam
              alias expedita quidem porro atque accusantium labore voluptate, ut consectetur non,
              rem architecto hic quaerat quasi perferendis!
            </Typography>
          </Box>

          <Box mb={theme.spacing(0.5)}>
            <Typography variant="h5" className={classes.bold}>
              History
            </Typography>
            <Typography>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio quam
              alias expedita quidem porro atque accusantium labore voluptate, ut consectetur non,
              rem architecto hic quaerat quasi perferendis!
            </Typography>
          </Box>

          <Box mb={theme.spacing(0.5)}>
            <Typography variant="h5" className={classes.bold}>
              Popular Times
            </Typography>
            <Typography>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio quam
              alias expedita quidem porro atque accusantium labore voluptate, ut consectetur non,
              rem architecto hic quaerat quasi perferendis!
            </Typography>
          </Box>

          <Box mb={theme.spacing(0.5)}>
            <Typography variant="h5" className={classes.bold}>
              We are located here
            </Typography>
            <Typography>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi autem iste odio quam
              alias expedita quidem porro atque accusantium labore voluptate, ut consectetur non,
              rem architecto hic quaerat quasi perferendis!
            </Typography>
          </Box>

          <Box mb={theme.spacing(0.5)}>
            <Typography variant="h5" className={classes.bold} gutterBottom>
              Get to know us more
            </Typography>
            <Grid container spacing={1}>
              <Grid item>
                <img className={classes.media}  src={require("../images/sandwich.jpg")}/>
              </Grid>
              <Grid item>
                <img className={classes.media}  src={require("../images/citrus.jpg")}/>
              </Grid>
              <Grid item>
                <img className={classes.media} src={require("../images/egg.jpg")}/>
              </Grid>
              <Grid item>
              <img className={classes.media} src={require("../images/burrito.jpg")}/>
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
        </div>
      </Grid>
    </Grid>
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
  infoContainer: {
    marginRight: theme.spacing(5),
    marginLeft: theme.spacing(15),
    marginTop: theme.spacing(5)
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
  icon: {
    color: "#00AA00",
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
  cardTitle: {
    fontSize: 14
  },
  lightBorder: {
    borderStyle: "solid",
    borderColor: "#EDEDED"
  }
}));

export default DiscoverRestaurant;
