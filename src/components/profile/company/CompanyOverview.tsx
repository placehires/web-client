import { Grid, Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React, { useState } from "react";
import { COMPANY_SIZE_OPTIONS } from "../../../constants/general";
import { Company } from "../../../generated/graphqlTypes";
import { validatedLink } from "../../../utils/validate";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import CompanyOverviewModal from "./CompanyOverviewModal";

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
