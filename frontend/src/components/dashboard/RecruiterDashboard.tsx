import React from "react";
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
    RecruiterApplicationsQuery, RecruiterJobsQuery
} from "../../generated/graphqlTypes";
import { RECRUITER_APPLICATIONS } from "../../apollo/operations/applicationOperations";
import LoadingComponent from "../LoadingComponent";
import {APPLICATION_STATUS_VALUES, RECRUITER_ROLE} from "../../utils/constants";
import MatchCard from "./MatchCard";
import DashboardTop from "./DashboardTop";
import {RECRUITER_JOBS} from "../../apollo/operations/jobOperations";

interface RecruiterDashboardProps extends AuthInjectedProps {}

const RecruiterDashboard: React.FC<RecruiterDashboardProps> = ({ user }) => {
    let numUpcomingInterviews = 0;
    const { data: jobsData, loading: jobsLoading, error: jobsError } = useQuery<RecruiterJobsQuery>(RECRUITER_JOBS);
    let newMatches = [];
    for (let i = 0; i < jobsData.recruiterJobs.length; i++) {
        let jobId = jobsData.recruiterJobs[i].id;
        var {
            data: applicationsData,
            loading: applicationsLoading,
            error: applicationsError
        } = useQuery<RecruiterApplicationsQuery>(RECRUITER_APPLICATIONS, {
            variables: { jobId }
        });
        for (let j=0; j < applicationsData.recruiterApplications.length; j++) {
            let currApplication = applicationsData.recruiterApplications[j]
            if (currApplication.status === APPLICATION_STATUS_VALUES.UNDER_REVIEW) {
                newMatches.push(currApplication);
            } else if (currApplication.status === APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW) {
                numUpcomingInterviews++;
            }
        }
    }
    const classes = useStyles();




    const loading = applicationsLoading || jobsLoading;
    const error = applicationsError || jobsError;

    if (loading) return <LoadingComponent />;
    if (error) return <h1>{error.message}</h1>;

    console.log(jobsData)

    return (
        <div className={classes.main}>
            <DashboardTop numNewMatches={newMatches.length}/>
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
                                <Typography variant="h6">{newMatches.length} New Match{newMatches.length != 1 && "es"}</Typography>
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
                            {!newMatches.length ? (
                                <Typography variant="h5">
                                    You don't have any new matches today. Try again tomorrow maybe!
                                </Typography>
                            ) : (
                                newMatches.map((application) => (
                                    <MatchCard application={application} userRole={RECRUITER_ROLE} key={application.id} />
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

export default withAuthentication(RecruiterDashboard);