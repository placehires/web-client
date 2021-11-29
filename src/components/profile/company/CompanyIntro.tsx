import { makeStyles } from "@matchii-dev/react-component-library";
import { Edit } from "@mui/icons-material";
import { Avatar, Button, IconButton, Typography } from "@mui/material";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery/useMediaQuery";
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
      <div className={classes.header}>
        <Avatar src={avatarURL} className={classes.avatar} variant="square" />
        <div className={classes.infoWrapper}>
          <Typography variant="h4">{name}</Typography>
          <Typography color="textSecondary">{industryName}</Typography>
        </div>
        {canModify && (
          <div className={classes.actionArea}>
            {xsScreen ? (
              <IconButton onClick={openIntro} className={classes.editIcon} size="large">
                <Edit color="primary" />
              </IconButton>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={() => openIntro()}
                className={classes.editButton}
              >
                Edit Profile
              </Button>
            )}
          </div>
        )}
      </div>
      <CompanyIntroModal open={introOpen} handleClose={closeIntro} defaultValues={companyInfo} />
    </BoxLayout>
  );
};

const useStyles = makeStyles()((theme) => ({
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
    flex: 1,
    marginLeft: theme.spacing(1),
    marginTop: theme.spacing(2),
    [theme.breakpoints.only("sm")]: {
      marginLeft: theme.spacing(2)
    },
    [theme.breakpoints.up("md")]: {
      marginLeft: theme.spacing(3)
    }
  },
  actionArea: {
    marginTop: theme.spacing(2)
  },
  editIcon: {
    marginRight: theme.spacing(-1)
  },
  editButton: {
    height: 40,
    width: 150
  }
}));

export default CompanyIntro;
