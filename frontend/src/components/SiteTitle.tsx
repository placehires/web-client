import React from 'react';
import { Link as GLink } from 'gatsby';
import { makeStyles } from '@material-ui/styles';
import {Typography, Theme} from '@material-ui/core';

type SiteTitleProps = {
    siteTitle?: string;
};



const SiteTitle: React.FC<SiteTitleProps> = ({siteTitle}) => {
    const classes = useStyles();

    return (
    <>
        <Typography
            variant="h6"
            className={classes.title}
            component={GLink}
            to="/"
            color="inherit"
            noWrap
        >
            {siteTitle}
        </Typography>
    </>
    );
}


const useStyles = makeStyles((theme: Theme) => ({
    title: {
        fontSize: "1 rem",
        textDecoration: "none"
    },
}));
export default SiteTitle;