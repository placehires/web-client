import { Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { RouteComponentProps } from "@reach/router";
import { graphql, useStaticQuery } from "gatsby";
import {ReactComponent as NotFoundSvg} from "../assets/notFound.svg"
import React from "react";
import Helmet from "react-helmet";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "notFound.png" }) {
      ...fluidImage
    }
  }
`;

const NotFoundComponent: React.FC<RouteComponentProps> = () => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return (
    <>
      <Helmet>
        <style>{`body { overflow-y: hidden; }`}</style>
      </Helmet>
      <div className={classes.wrapper}>
        <Typography variant="h1" className={classes.title}>Page not found</Typography>
        <Typography align="center">
          Oops! Something went wrong. <br/> Looks like the link is broken or the page has been removed.
        </Typography>
        <div style={{
          backgroundColor: 'lightpink',
          resize: 'horizontal',
          overflow: 'hidden',
          width: '1000px',
          height: 'auto',
        }}>
          <NotFoundSvg/>
        </div>
      </div>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: theme.spacing(4)
  },
  title: {
    fontWeight: 700
  },
  img: {
    height: 500
  },

}));

export default NotFoundComponent;
