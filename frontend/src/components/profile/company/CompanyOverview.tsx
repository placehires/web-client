import React, { useState } from "react";
import Typography from "@material-ui/core/Typography";
import { Theme, Grid } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import { COMPANY_SIZE_OPTIONS } from "../../../utils/constants";
import CompanyOverviewModal from "./CompanyOverviewModal";
import { validatedLink } from "../../../utils/utils";
import { Company } from "../../../generated/graphqlTypes";

type CompanyOverviewProps = {
  overviewInfo: Company;
  canModify?: boolean;
};

const CompanyOverview: React.FC<CompanyOverviewProps> = ({ overviewInfo, canModify }) => {
  const { overview, headquarters, industry, website, companySize } = overviewInfo;
  const [openOverview, setOpenOverview] = useState(false);
  const companySizeValue = COMPANY_SIZE_OPTIONS.find((entry) => entry.value === companySize).label;

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Overview"
          actions={canModify && ["edit"]}
          actionHandlers={[() => setOpenOverview(true)]}
          buttonType="icon"
        />
        <Typography variant="subtitle1">{overview}</Typography>
        <SmallSection title="Website" body={website} link />
        <SmallSection title="Industry" body={industry} />
        <SmallSection title="Company Size" body={companySizeValue} />
        <SmallSection title="Headquarters" body={headquarters} />
      </BoxLayout>
      <CompanyOverviewModal
        defaultValues={overviewInfo}
        open={openOverview}
        setOpen={setOpenOverview}
      />
    </>
  );
};

const SmallSection: React.FC<{
  title: string;
  body: string;
  link?: boolean;
}> = ({ title, body, link = false }) => {
  const classes = useStyles();

  return (
    <Grid container className={classes.section}>
      <Grid item xs={12} sm={4}>
        <Typography variant="subtitle1">
          <strong>{title}</strong>
        </Typography>
      </Grid>
      <Grid item xs={12} sm={8}>
        <Typography variant="subtitle1">
          {link ? <a href={validatedLink(body)}>{body}</a> : body}
        </Typography>
      </Grid>
    </Grid>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  section: {
    paddingTop: theme.spacing(3)
  }
}));

export default CompanyOverview;
