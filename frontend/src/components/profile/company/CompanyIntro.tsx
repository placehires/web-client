import React, { useState } from "react";
import Typography from "@material-ui/core/Typography";
import { Theme } from "@material-ui/core";
import BoxLayout from "../../BoxLayout";
import { makeStyles } from "@material-ui/core/styles";
import ThemeImage from "../../ThemeImage";
import CompanyIntroModal from "./CompanyIntroModal";
import AvatarIntro from "../AvatarIntro";

type CompanyTopInfoProps = {
  companyInfo: any;
  canModify?: boolean;
};

const CompanyIntro: React.FC<CompanyTopInfoProps> = ({
  companyInfo,
  canModify
}) => {
  const classes = useStyles();
  const { name, avatarURL, backgroundURL } = companyInfo;
  const [openIntro, setOpenIntro] = useState(false);

  return (
    <>
      <BoxLayout withoutPadding>
        <ThemeImage imageLink={backgroundURL} />
        <AvatarIntro
          avatarURL={avatarURL}
          setEditModal={canModify && setOpenIntro}
          variant="rounded"
        />
        <Typography variant="h4" className={classes.title} align="center">
          {name}
        </Typography>
      </BoxLayout>
      <CompanyIntroModal
        open={openIntro}
        setOpen={setOpenIntro}
        defaultValues={companyInfo}
      />
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    paddingBottom: theme.spacing(3)
  }
}));

export default CompanyIntro;
