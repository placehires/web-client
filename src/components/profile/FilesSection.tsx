import { Link, Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React, { useState } from "react";

import { ReactComponent as PdfSvg } from "../../assets/icons/pdfFile.svg";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import BoxLayout from "../BoxLayout";
import HeaderWithActions from "../HeaderWithActions";
import UploadFilesModal from "./UploadFilesModal";

interface GeneralUserInfoProps extends AuthInjectedProps {
  resumeUrl: string;
  isCurrentUser?: boolean;
}

const FileSection: React.FC<GeneralUserInfoProps> = ({ resumeUrl, isCurrentUser }) => {
  const classes = useStyles();
  const [openUploadFile, setOpenUploadFile] = useState(false);

  return (
    <BoxLayout>
      <HeaderWithActions
        title="Supporting Documents"
        actions={isCurrentUser && ["add"]}
        actionHandlers={[() => setOpenUploadFile(true)]}
      />
      {resumeUrl && (
        <Link
          href={resumeUrl}
          target="_blank"
          className={classes.fileWrapper}
          color="inherit"
          underline="none"
        >
          <PdfSvg className={classes.pdfIcon} />
          {/*<img src={PdfSvg} alt="" className={classes.pdfIcon} />*/}
          <div>
            <Typography variant="h6">Resume.pdf</Typography>
            <Typography variant="subtitle2">Date</Typography>
          </div>
        </Link>
      )}
      <UploadFilesModal open={openUploadFile} setOpen={setOpenUploadFile} />
    </BoxLayout>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  fileWrapper: {
    display: "flex",
    alignItems: "center",
    width: "max-content"
  },
  pdfIcon: {
    width: 50,
    height: 50
  }
}));

export default withAuthentication(FileSection);
