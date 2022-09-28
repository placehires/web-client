import { Card, CardActionArea, CardMedia, Grid, Link, Typography } from "@mui/material";
import { makeStyles } from "@placehires/react-component-library";
import { Link as GLink } from "gatsby";
import React from "react";
import applicantImage from "../../assets/applicantChoose.svg";
import businessImage from "../../assets/businessChoose.svg";
import { useAuthRedirect } from "../../hooks/authHooks";
import AuthLayout, { AuthLayoutProps } from "../../layout/AuthLayout";
import { toPathWithOldQueryParams } from "../../utils/browserUtils";

interface ChooseAccountProps extends Omit<AuthLayoutProps, "children"> {
  signUp?: boolean;
}

const ChooseAccount: React.FC<ChooseAccountProps> = ({ signUp, ...authLayoutProps }) => {
  const { classes } = useStyles();
  useAuthRedirect();

  return (
    <AuthLayout {...authLayoutProps}>
      <Grid container justifyContent="center" spacing={6}>
        <Grid item>
          <Link
            underline="none"
            component={GLink}
            to={toPathWithOldQueryParams(`/${signUp ? "signup" : "login"}/business`)}
          >
            <Card>
              <CardActionArea className={classes.cardAction}>
                <CardMedia
                  component="img"
                  className={classes.media}
                  image={businessImage}
                  title="I am a business"
                />
                <Typography className={classes.text}> I am a business</Typography>
              </CardActionArea>
            </Card>
          </Link>
        </Grid>

        <Grid item>
          <Link
            underline="none"
            component={GLink}
            to={toPathWithOldQueryParams(`/${signUp ? "signup" : "login"}/applicant`)}
          >
            <Card>
              <CardActionArea className={classes.cardAction}>
                <CardMedia
                  component="img"
                  className={classes.media}
                  sx={{
                    objectFit: "unset"
                  }}
                  image={applicantImage}
                  title="I am a student"
                />
                <Typography className={classes.text}> I am an applicant</Typography>
              </CardActionArea>
            </Card>
          </Link>
        </Grid>
      </Grid>
    </AuthLayout>
  );
};

const useStyles = makeStyles()((theme) => ({
  cardAction: {
    width: 150,
    height: 150,
    padding: theme.spacing(2, 0),
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  media: {
    height: 70,
    width: 90
  },
  text: {
    fontWeight: 500,
    marginTop: theme.spacing(2)
  }
}));

export default ChooseAccount;
