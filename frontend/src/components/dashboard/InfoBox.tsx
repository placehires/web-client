import React from "react";
import BoxLayout from "../BoxLayout";
import {Hidden, Typography} from "@material-ui/core";
import {makeStyles, Theme} from "@material-ui/core/styles";
import {LAYOUT_PADDING} from "../../styles/variables";
import {BusinessCenter, RecordVoiceOver} from "@material-ui/icons";

type InfoBoxProps = {
    type: string;
    value: number;
};

// To use the InfoBox element, provide the header and desc as props and put the icon as a child element.
const InfoBox: React.FC<InfoBoxProps> = ({type, value}) => {
    const classes = useStyles();

    return (
        <BoxLayout>
            <div className={classes.container}>
                {type == "upcomingInterviews" ?
                    <RecordVoiceOver color="primary" className={classes.icon}/>
                    :
                    <BusinessCenter color="primary" className={classes.icon}/>
                }
                <div>
                    <Typography variant="h6">
                        {value} {type == "upcomingInterviews" ?
                        `Upcoming Interview`
                        :
                        `New Match`
                    }{(value != 1) && (type == "upcomingInterviews" ? "s" : "es")}
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        <Hidden mdDown>
                            {type == "upcomingInterviews" ?
                                "Check your schedule"
                                :
                                "Jobs you have matched with."
                            }
                        </Hidden>
                    </Typography>
                </div>
            </div>
        </BoxLayout>
    )
};

const useStyles = makeStyles((theme: Theme) => ({
    container: {
        display: "flex",
        alignItems: "center"
    },
    icon: {
        fontSize: "400%",
        marginRight: theme.spacing(LAYOUT_PADDING)
    }
}));

export default InfoBox;