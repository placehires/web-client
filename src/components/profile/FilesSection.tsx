import { Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React, { useState } from "react";

import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import BoxLayout from "../BoxLayout";
import HeaderWithActions from "../HeaderWithActions";
import UploadFilesModal from "./UploadFilesModal";

interface GeneralUserInfoProps extends AuthInjectedProps {
  resumeUrl: string;
  isCurrentUser?: boolean;
}

const FileSection: React.FC<GeneralUserInfoProps> = ({ resumeUrl, isCurrentUser }) => {
  const [openUploadFile, setOpenUploadFile] = useState(false);

  return (
    <BoxLayout>
      <HeaderWithActions
        title="Supporting Documents"
        actions={isCurrentUser && ["add"]}
        actionHandlers={[() => setOpenUploadFile(true)]}
      />
      <a href={resumeUrl}>Resume.pdf</a>
      <UploadFilesModal open={openUploadFile} setOpen={setOpenUploadFile} />
    </BoxLayout>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  container: {
    display: "flex"
  },
  title: {
    // padding: theme.spacing(3)
  },
  editProfile: {
    height: 100,
    position: "relative",
    top: theme.spacing(3),
    right: theme.spacing(5)
  },
  summary: {
    padding: theme.spacing(3)
  },
  infoWrapper: {
    marginLeft: theme.spacing(3),
    marginTop: theme.spacing(3)
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    }
  },
  headline: {
    paddingTop: theme.spacing(3)
  }
}));

export default withAuthentication(FileSection);
