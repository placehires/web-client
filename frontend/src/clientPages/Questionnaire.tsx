import React, { useState, useEffect } from "react";
import { useQuery } from "@apollo/react-hooks";
import {RouteComponentProps} from "@reach/router";
import BoxLayout from "../components/BoxLayout";
import Question from "../components/questionnaire/Question"
import {AppBar, Divider, Grid, LinearProgress, Typography, Button} from "@material-ui/core";
import {withStyles} from "@material-ui/styles";
import {makeStyles, Theme} from "@material-ui/core/styles";
import {KeyboardArrowLeft, KeyboardArrowRight} from "@material-ui/icons";

interface QuestionData {
    description: string;
    guidingQuestion: string;
    options: string[];
};


interface QuestionnaireProps extends RouteComponentProps {}

const Questionnaire: React.FC<QuestionnaireProps> = () => {
    //mock data TODO: Replace with Real Data
    const q1: QuestionData = {description: "On a Saturday at 3pm, you have been working on an assignment " +
            "and finished earlier than expected.", guidingQuestion: "What would you do", options:[
                "Arrange a night out with your firends(Most Extrovert)", "Call a friend and go to the movies","Stay at home watching a movie or reading a book" +
            "Going on a Walk(most introvert)"]};
    const q2: QuestionData = {description: "Question Description2", guidingQuestion:"Guiding Question2", options:["opt1","opt2","opt3"]}
    const q3: QuestionData = {description: "Question Description3", guidingQuestion:"Guiding Question3", options:["opt1","opt2","opt3"]}
    const q4: QuestionData = {description: "Question Description4", guidingQuestion:"Guiding Question3", options:["opt1","opt2","opt3"]}
    const q5: QuestionData = {description: "Question Description5", guidingQuestion:"Guiding Question3", options:["opt1","opt2","opt3"]}
    const q6: QuestionData = {description: "Question Description6", guidingQuestion:"Guiding Question3", options:["opt1","opt2","opt3"]}
    const q7: QuestionData = {description: "Question Description7", guidingQuestion:"Guiding Question3", options:["opt1","opt2","opt3"]}
    const questions = [q1, q2, q3, q4, q5, q6, q7];
    // ----------
    const classes = useStyles();
    const [index, setIndex] = useState(0);
    const [sectionNumber, setSectionNumber] = useState(1);
    const [questionsToRender, setQuestionsToRender] = useState(questions.slice(index, index + questionsPerSection));
    const questionsPerSection = 3;
    const sectionsTotal = Math.ceil( questions.length / questionsPerSection );
    const progress = sectionNumber / sectionsTotal * 100;
    const handleClickNext = () => {
        if(index < questions.length - questionsPerSection){
            setIndex(index + questionsPerSection);
            setSectionNumber(sectionNumber + 1);
        };
    };
    const handleClickBack = () => {
        if(index > 0){
            setIndex(index - questionsPerSection);
            setSectionNumber(sectionNumber - 1);
            console.log("back clicked");
        };
    };

    useEffect(() => setQuestionsToRender(questions.slice(index, index+questionsPerSection)), [index]);

    console.log(questionsToRender);
    return (
        <>
            <QuestionnaireTopBar index={sectionNumber} progress={progress}/>
            {questionsToRender.map((question, index)=>(
                <Question index={index+1} question={question.description} guidingQuestion={question.guidingQuestion} options={question.options}/>
            ))}
            <Grid container justify="center">
                <Button size="small" onClick={handleClickBack}>
                    <KeyboardArrowLeft /> Back
                </Button>
                {index < questions.length - questionsPerSection ? <Button size="small" onClick={handleClickNext}>
                    Next <KeyboardArrowRight />
                </Button> :  <Button size="small" >
                    Submit
                    </Button>
                }
            </Grid>
        </>
    );
};


type QuestionnaireTopBarProps = {
    index: number;
    progress: number;
    subtitle?: string;
};

const QuestionnaireTopBar: React.FC<QuestionnaireTopBarProps> = ({ index, progress}) => {
    const roundedProgress = Math.round(progress * 10)/ 10;
    const classes = useStyles();
    return (
        <BoxLayout>
            <BorderLinearProgress variant="determinate" value={roundedProgress} label={roundedProgress} />
            <Typography variant="caption"> {`${roundedProgress}%`} </Typography>
            <Typography variant="h4" align="center"> Section {index} </Typography>
            <Typography variant="subtitle1" align="center"> The following list of questions are for us to get to know you better. </Typography>
        </BoxLayout>
    );
};

const BorderLinearProgress = withStyles((theme) => ({
    root: {
        height: 10,
        borderRadius: 7
    },
    colorPrimary: {
        backgroundColor: theme.palette.grey[theme.palette.type === "light" ? 200 : 700]
    },
    bar: {
        borderRadius: 7,
        backgroundColor: "primary"
    }
}))(LinearProgress);

const useStyles = makeStyles((theme: Theme) => ({
    progressWithLabel: {
        display: "flex",
        flexWrap: "nowrap",
        whiteSpace: "nowrap"
    }
}));

export default Questionnaire;