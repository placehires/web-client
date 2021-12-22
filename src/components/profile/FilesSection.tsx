import { makeStyles } from "@matchii-dev/react-component-library";
import { Close, CloudUploadOutlined } from "@mui/icons-material";
import { Box, Button, IconButton, Link, Typography } from "@mui/material";
import React, { useState } from "react";
import { ReactComponent as PdfSvg } from "../../assets/icons/pdfFile.svg";
import BoxLayout from "../BoxLayout";
import UploadFilesModal from "./UploadFilesModal";

interface GeneralUserInfoProps {
  resumeUrl: string;
  isCurrentUser?: boolean;
}

const FileSection: React.FC<GeneralUserInfoProps> = ({ resumeUrl, isCurrentUser }) => {
  const { classes } = useStyles();
  const [openUploadFile, setOpenUploadFile] = useState(false);

  return (
    <BoxLayout>
      <Typography
        variant="h4"
        color="primary"
        fontWeight={600}
        flexGrow={1}
        lineHeight={1}
        mb="1rem"
      >
        Supporting Documents
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          ".upload-box": {
            display: "flex",
            alignItems: "center",
            border: "2px dashed rgba(0, 0, 0, 0.1)",
            padding: "0.25rem 0.5rem",
            borderRadius: "7px",
            bgcolor: "rgba(196, 196, 196, 0.5)",
            minWidth: {
              sm: 260,
              xs: "100%"
            },
            mr: {
              sm: "1rem",
              xs: 0
            },
            mb: {
              xs: "1rem",
              sm: 0
            }
          }
        }}
      >
        <div className="upload-box">
          {resumeUrl && (
            <Link
              href={resumeUrl}
              target="_blank"
              className={classes.fileWrapper}
              color="inherit"
              underline="none"
              sx={{ flex: "1 1 0" }}
            >
              <PdfSvg className={classes.pdfIcon} />
              <Typography variant="h6">Resume.pdf</Typography>
            </Link>
          )}
          <IconButton size="small">
            <Close fontSize="small" color="error" />
          </IconButton>
        </div>
        {isCurrentUser && (
          <Button
            variant="contained"
            color="primary"
            disableElevation
            onClick={() => setOpenUploadFile(true)}
          >
            <CloudUploadOutlined fontSize="small" sx={{ mr: "0.5rem" }} />
            Upload
          </Button>
        )}
      </Box>
      <UploadFilesModal open={openUploadFile} setOpen={setOpenUploadFile} />
    </BoxLayout>
  );
};

export const useStyles = makeStyles()((theme) => ({
  fileWrapper: {
    display: "flex",
    alignItems: "center",
    width: "max-content"
  },
  pdfIcon: {
    width: 20,
    height: 20,
    fill: theme.palette.error.main,
    marginRight: "0.5rem"
  }
}));

export default FileSection;
