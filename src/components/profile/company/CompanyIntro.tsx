import { EditOutlined } from "@mui/icons-material";
import { Avatar, IconButton, Typography } from "@mui/material";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery/useMediaQuery";
import { makeStyles } from "@placehires/react-component-library";
import React from "react";
import { Company } from "../../../generated/graphqlTypes";
import { useModalState } from "../../../hooks/dialogHooks";
import BoxLayout from "../../BoxLayout";
import CompanyIntroModal from "./CompanyIntroModal";

type CompanyTopInfoProps = {
  companyInfo: Company;
  canModify?: boolean;
};

const CompanyIntro: React.FC<CompanyTopInfoProps> = ({ companyInfo, canModify }) => {
  const { name, avatarURL, industryName } = companyInfo;
  const { classes } = useStyles();
  const [introOpen, openIntro, closeIntro] = useModalState();
  const xsScreen = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm"));

  return (
    <BoxLayout>
      <div className={classes.contentWrapper}>
        <IconButton
          sx={{
            position: "absolute",
            right: "-1rem",
            top: "-1rem",
            display: canModify ? "block" : "none"
          }}
          onClick={openIntro}
        >
          <EditOutlined sx={{ color: "primary.contrastText" }} />
        </IconButton>
        <Avatar className={classes.avatar} src={avatarURL} variant="rounded" />

        <div className={classes.infoWrapper}>
          <Typography variant="h4" gutterBottom>
            {name}
          </Typography>
        </div>
      </div>
      {/*<div className={classes.header}>*/}
      {/*  <Avatar src={avatarURL} className={classes.avatar} variant="square" />*/}
      {/*  <div className={classes.infoWrapper}>*/}
      {/*    <Typography variant="h4">{name}</Typography>*/}
      {/*    <Typography color="textSecondary">{industryName}</Typography>*/}
      {/*  </div>*/}
      {/*  {canModify && (*/}
      {/*    <div className={classes.actionArea}>*/}
      {/*      {xsScreen ? (*/}
      {/*        <IconButton onClick={openIntro} className={classes.editIcon} size="large">*/}
      {/*          <Edit color="primary" />*/}
      {/*        </IconButton>*/}
      {/*      ) : (*/}
      {/*        <Button*/}
      {/*          variant="contained"*/}
      {/*          color="primary"*/}
      {/*          onClick={() => openIntro()}*/}
      {/*          className={classes.editButton}*/}
      {/*        >*/}
      {/*          Edit Profile*/}
      {/*        </Button>*/}
      {/*      )}*/}
      {/*    </div>*/}
      {/*  )}*/}
      {/*</div>*/}
      <CompanyIntroModal open={introOpen} handleClose={closeIntro} defaultValues={companyInfo} />
    </BoxLayout>
  );
};

const useStyles = makeStyles()((theme) => ({
  paper: {
    position: "relative",
    zIndex: 1,
    ":after": {
      content: "''",
      position: "absolute",
      top: 0,
      left: 0,
      height: 115,
      width: "100%",
      backgroundColor: theme.palette.secondary.main,
      zIndex: -1
    }
  },
  contentWrapper: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    width: "100%"
  },
  header: {
    position: "relative",
    display: "flex",
    width: "100%",
    justifyContent: "center"
  },
  avatar: {
    width: 150,
    height: 150
  },
  infoWrapper: {
    width: "100%",
    marginTop: theme.spacing(2)
  }
}));

export default CompanyIntro;
