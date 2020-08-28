import React from "react";
import { RouteComponentProps } from "@reach/router";
import {makeStyles, styled, Theme} from "@material-ui/core/styles";
import {Button, Grid, Typography} from "@material-ui/core";
import { Link as GLink } from "gatsby";


const NotFoundComponent: React.FC<RouteComponentProps> = () => {
    const classes = useStyles();

    return (
    <Grid container className={classes.wrapper}>
        <Grid item container xs={6}>
            <Grid item>
                <Typography variant="h2"> OOPS!</Typography>
            </Grid>
            <Grid item>
                <Typography variant="h2"> Page Not Found </Typography>
            </Grid>
            <Grid item>
                <Typography variant="h5"> The page you are looking for does not exist or has been removed. </Typography>
            </Grid>
            <Grid item xs={12}>
                {/*<Button variant="contained" color="primary" className={classes.button}>*/}
                {/*    Go Home*/}
                {/*</Button>*/}
                <GLink to="/" color="primary" className={classes.button}>
                    Go Home
                </GLink>
            </Grid>
        </Grid>
        <Grid item xs={6}>
            image
        </Grid>
    </Grid>
    )};

const useStyles = makeStyles((theme: Theme) => ({
    wrapper: {
        height: "100%",
        alignItems: "center",
        position: "relative",
        top: theme.spacing(-4)
    },
    button: {
        marginTop: theme.spacing(3),
        [theme.breakpoints.down("xs")]: {
            fontSize: "0.8125rem"
        }
    }
}));

export default NotFoundComponent;
