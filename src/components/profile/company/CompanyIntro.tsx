import { Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React, { useState } from "react";

import { Company } from "../../../generated/graphqlTypes";
import BoxLayout from "../../BoxLayout";
import AvatarIntro from "../AvatarIntro";
import CompanyIntroModal from "./CompanyIntroModal";

type CompanyTopInfoProps = {
  companyInfo: Company;
  canModify?: boolean;
};

const CompanyIntro: React.FC<CompanyTopInfoProps> = ({ companyInfo, canModify }) => {
  const { name, avatarURL } = companyInfo;
  const [openIntro, setOpenIntro] = useState(false);

  return (
    <BoxLayout>
      <AvatarIntro
        avatarURL={avatarURL}
        setEditModal={canModify && setOpenIntro}
        variant="rounded"
        title={name}
        location={"Toronto"}
      />
      <CompanyIntroModal open={openIntro} setOpen={setOpenIntro} defaultValues={companyInfo} />
    </BoxLayout>
  );
};

export default CompanyIntro;
