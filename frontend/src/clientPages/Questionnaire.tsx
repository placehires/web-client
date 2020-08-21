import React, { useState, useEffect } from "react";
import { useQuery } from "@apollo/react-hooks";
import {RouteComponentProps} from "@reach/router";
import BoxLayout from "../components/BoxLayout";
import Question from "../components/questionnaire/Question"
import {AppBar, Divider, Typography } from "@material-ui/core";

interface QuestionnaireProps extends RouteComponentProps {}

const Questionnaire: React.FC<QuestionnaireProps> = () => {
    const options = ["opt1", "opt2", "opt3", "opt4"];

    return (
        <>
            <QuestionnaireTopBar index={1}/>
            Questionnaire!
            <Question index={1} question="question description" guidingQuestion="Guiding Question" options={options}/>
        </>
    );
};


type QuestionnaireTopBarProps = {
    index: number;
    progress?: number;
    subtitle?: string;

};

const QuestionnaireTopBar: React.FC<QuestionnaireTopBarProps> = ({ index}) => {
    return (
        <BoxLayout>
            <Typography> section {index} </Typography>
        </BoxLayout>
    );
};

export default Questionnaire;