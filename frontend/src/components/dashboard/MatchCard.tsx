import React from "react";
import {useMutation} from "@apollo/react-hooks";
import {
    Application,
    RemoveApplicationMutation, RemoveApplicationMutationVariables,
    SendApplicationMutation,
    SendApplicationMutationVariables
} from "../../generated/graphqlTypes";
import {
    APPLICANT_APPLICATIONS,
    REMOVE_APPLICATION,
    SEND_APPLICATION
} from "../../apollo/operations/applicationOperations";
import {alertSuccess} from "../../services/notificationService";
import {updateCacheAfterDelete} from "../../utils/utils";
import {Avatar, Card, ListItemIcon, Menu, MenuItem, Typography} from "@material-ui/core";
import {AssignmentTurnedInOutlined, Block, ChatBubbleOutline, ExitToApp, ExpandMore, Help} from "@material-ui/icons";
import LoadingButton from "../LoadingButton";
import {APPLICATION_STATUS_VALUES, RECRUITER_ROLE, APPLICANT_ROLE} from "../../utils/constants";
import {Link} from "gatsby";
import {makeStyles, Theme} from "@material-ui/core/styles";
import {LAYOUT_PADDING} from "../../styles/variables";

type MatchCardProps = {
    application: Application;
    // @ts-ignore
    userRole: RECRUITER_ROLE | APPLICANT_ROLE;
};


const MatchCard: React.FC<MatchCardProps> = ({
                                             application: {
                                                 id,
                                                 status,
                                                 job: { id: jobId, position, location, company }
                                             }
                                         }, userRole) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [applyToJob, { loading }] = useMutation<
        SendApplicationMutation,
        SendApplicationMutationVariables
        >(SEND_APPLICATION);
    const [removeApplication] = useMutation<
        RemoveApplicationMutation,
        RemoveApplicationMutationVariables
        >(REMOVE_APPLICATION);

    const handleApply = async () => {
        await applyToJob({ variables: { id } });
        alertSuccess("You applied to the job!");
    };

    const handleCancel = async () => {
        await removeApplication({
            variables: { id },
            update: (cache) => {
                updateCacheAfterDelete(cache, APPLICANT_APPLICATIONS, "applicantApplications", id);
            }
        });
    };

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <Card className={classes.matchCard}>
            <div className={classes.flexCenter}>
                <Help />
                <Avatar src={company.avatarURL}/>
            </div>
            <div>
                <Typography variant='h6'>
                    {company.name}
                </Typography>
                <Typography variant='subtitle2'>
                    {location}
                </Typography>
            </div>
            <div>
                <Typography variant='h6'>
                    {position}
                </Typography>
                <Typography variant='subtitle2'>
                    Position
                </Typography>
            </div>
            <div>
                <Typography variant='h6'>
                    Internship
                </Typography>
                <Typography variant='subtitle2'>
                    Experience Type
                </Typography>
            </div>
            <LoadingButton loading={loading} variant='contained' color='primary' onClick={handleClick}>
                Action <ExpandMore />
            </LoadingButton>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                getContentAnchorEl={null}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
            >
                <MenuItem onClick={handleApply} disabled={status!=APPLICATION_STATUS_VALUES.CREATED}>
                    <ListItemIcon>
                        <AssignmentTurnedInOutlined color='primary'/>
                    </ListItemIcon>
                    Apply
                </MenuItem>
                <MenuItem onClick={handleCancel}>
                    <ListItemIcon>
                        <Block color='primary'/>
                    </ListItemIcon>
                    Cancel Match
                </MenuItem>
                <MenuItem component={Link} to={`/app/jobs/${jobId}`}>
                    <ListItemIcon>
                        <ExitToApp color='primary'/>
                    </ListItemIcon>
                    Go to Job Posting
                </MenuItem>
                <MenuItem onClick={handleClose}>
                    <ListItemIcon>
                        <ChatBubbleOutline color='primary'/>
                    </ListItemIcon>
                    Message
                </MenuItem>
            </Menu>
        </Card>
    )
}

const useStyles = makeStyles((theme: Theme) => ({
    flexCenter: {
        display: "flex",
        alignItems: "center",
    },
    matchCard: {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        padding: theme.spacing(LAYOUT_PADDING),
        alignItems: 'center',
        marginTop: theme.spacing(LAYOUT_PADDING)
    },
}));

export default MatchCard;