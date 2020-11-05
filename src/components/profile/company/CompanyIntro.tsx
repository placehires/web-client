import { Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React, { useState } from "react";

import { Company } from "../../../generated/graphqlTypes";
import BoxLayout from "../../BoxLayout";
import ThemeImage from "../../ThemeImage";
import AvatarIntro from "../AvatarIntro";
import CompanyIntroModal from "./CompanyIntroModal";

type CompanyTopInfoProps = {
  companyInfo: Company;
  canModify?: boolean;
};

const CompanyIntro: React.FC<CompanyTopInfoProps> = ({ companyInfo, canModify }) => {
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
      <CompanyIntroModal open={openIntro} setOpen={setOpenIntro} defaultValues={companyInfo} />
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    paddingBottom: theme.spacing(3)
  }
}));

export default CompanyIntro;
