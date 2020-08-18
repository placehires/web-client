import React from "react";
import {RouteComponentProps} from "@reach/router";
import { Typography, Grid, Button, Hidden } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import {
    BusinessCenter,
    RecordVoiceOver,
} from "@material-ui/icons";
import { LAYOUT_PADDING } from "../../styles/variables";
import BoxLayout from "../BoxLayout";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import {useQuery} from "@apollo/react-hooks";
import {
    ApplicantApplicationsQuery
} from "../../generated/graphqlTypes";
import { APPLICANT_APPLICATIONS } from "../../apollo/operations/applicationOperations";
import LoadingComponent from "../LoadingComponent";
import {APPLICANT_ROLE, APPLICATION_STATUS_VALUES} from "../../utils/constants";
import MatchCard from "./MatchCard";
import DashboardTop from "./DashboardTop";

interface ApplicantDashboardProps extends RouteComponentProps, AuthInjectedProps {}


const ApplicantDashboard: React.FC<ApplicantDashboardProps> = ({ user }) => {
    const classes = useStyles();
    const { data, loading, error } = useQuery<ApplicantApplicationsQuery>(APPLICANT_APPLICATIONS);
    let numNewMatches = 0;
    let numUpcomingInterviews = 0;

    if (loading) return <LoadingComponent />;
    if (error) return <h1>{error.message}</h1>;

    if (data) {
        for (let i = 0; i < data.applicantApplications.length; i++) {
            if (data.applicantApplications[i].status == APPLICATION_STATUS_VALUES.CREATED) {
                numNewMatches++;
            } else if (data.applicantApplications[i].status == APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW) {
                numUpcomingInterviews++;
            }
        }
    }

    return (
        <div className={classes.main}>
            <DashboardTop numNewMatches={numNewMatches}/>
            <Grid container spacing={3} className={classes.grid} justify='flex-end'>
                <Grid item xs={12}>
                    <BoxLayout>
                        <div  className={classes.matchingApplication}>
                            <div>
                                <Typography variant="h6">Matching Application</Typography>
                                <Typography variant="body1" color="textSecondary">
                                    <Hidden mdDown>Complete the application for accurate matching. By fulfilling one <br/>
                                        application, you can get matched with others. </Hidden>
                                </Typography>
                            </div>
                            <Button variant="contained" color="primary">
                                <Typography noWrap>Resume </Typography>
                            </Button>
                        </div>
                    </BoxLayout>
                </Grid>
                <Grid item xs={6}>
                    <BoxLayout>
                        <div className={classes.flexCenter}>
                            <BusinessCenter color='primary' className={classes.icon}/>
                            <div>
                                <Typography variant="h6">{numNewMatches} New Match{numNewMatches != 1 && "es"}</Typography>
                                <Typography variant="body1" color="textSecondary">
                                    <Hidden mdDown>Jobs you have matched with.</Hidden>
                                </Typography>
                            </div>
                        </div>
                    </BoxLayout>
                </Grid>
                <Grid item xs={6}>
                    <BoxLayout>
                        <div className={classes.flexCenter}>
                            <RecordVoiceOver color='primary' className={classes.icon} />
                            <div>
                                <Typography variant="h6">{numUpcomingInterviews} Upcoming Interview
                                    {numUpcomingInterviews != 1 && "s"}
                                </Typography>

                                <Typography variant="body1" color="textSecondary">
                                    <Hidden mdDown>Check your schedule.</Hidden>
                                </Typography>
                            </div>
                        </div>
                    </BoxLayout>
                </Grid>
                <Grid item xs={12}>
                    <BoxLayout>
                        <div>
                            <Typography variant="h6">Jobs You Have Matched With</Typography>
                            <Typography variant="body1" color="textSecondary">
                                Private to you.
                            </Typography>
                            {!numNewMatches ? (
                                <Typography variant="h5">
                                    You don't have any new matches today. Try again tomorrow maybe!
                                </Typography>
                            ) : (
                                data.applicantApplications.map((application) => (
                                    application.status == APPLICATION_STATUS_VALUES.CREATED && <MatchCard application={application} userRole={APPLICANT_ROLE} key={application.id} />
                                ))
                            )}
                        </div>
                    </BoxLayout>
                </Grid>
            </Grid>
        </div>
    );
};

const useStyles = makeStyles((theme: Theme) => ({
    main: {

    },
    grid: {
        margin: `${theme.spacing(LAYOUT_PADDING)} auto`,
        maxWidth: theme.breakpoints.values.md,
    },
    matchingApplication: {
        display: "flex",
        alignItems: "center",
        justifyContent: 'space-between'
    },
    flexCenter: {
        display: "flex",
        alignItems: "center",
    },
    icon: {
        fontSize: '400%',
        marginRight: theme.spacing(LAYOUT_PADDING)
    }
}));

export default withAuthentication(ApplicantDashboard);