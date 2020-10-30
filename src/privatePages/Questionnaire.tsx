import { Button, Grid, LinearProgress, Typography } from "@material-ui/core";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@material-ui/icons";
import { withStyles } from "@material-ui/styles";
import { RouteComponentProps } from "@reach/router";
import React, { useEffect, useRef, useState } from "react";

import BoxLayout from "../components/BoxLayout";
import Question from "../components/questionnaire/Question";
import PrivateLayout from "../layout/PrivateLayout";

const QUESTIONS_PER_SECTION = 3;

interface QuestionData {
  description: string;
  guidingQuestion: string;
  options: string[];
}

type QuestionnaireProps = RouteComponentProps;

const Questionnaire: React.FC<QuestionnaireProps> = () => {
  //mock data TODO: Replace with Real Data
  const q1: QuestionData = {
    description:
      "On a Saturday at 3pm, you have been working on an assignment " +
      "and finished earlier than expected.",
    guidingQuestion: "What would you do",
    options: [
      "Arrange a night out with your friends(Most Extrovert)",
      "Call a friend and go to the movies",
      "Stay at home watching a movie or reading a book" + "Going on a Walk(most introvert)"
    ]
  };
  const q2: QuestionData = {
    description: "Question Description2",
    guidingQuestion: "Guiding Question2",
    options: ["opt1", "opt2", "opt3"]
  };
  const q3: QuestionData = {
    description: "Question Description3",
    guidingQuestion: "Guiding Question3",
    options: ["opt1", "opt2", "opt3"]
  };
  const q4: QuestionData = {
    description: "Question Description4",
    guidingQuestion: "Guiding Question3",
    options: ["opt1", "opt2", "opt3"]
  };
  const q5: QuestionData = {
    description: "Question Description5",
    guidingQuestion: "Guiding Question3",
    options: ["opt1", "opt2", "opt3"]
  };
  const q6: QuestionData = {
    description: "Question Description6",
    guidingQuestion: "Guiding Question3",
    options: ["opt1", "opt2", "opt3"]
  };
  const q7: QuestionData = {
    description: "Question Description7",
    guidingQuestion: "Guiding Question3",
    options: ["opt1", "opt2", "opt3"]
  };
  const questions = [q1, q2, q3, q4, q5, q6, q7];
  const [sectionNumber, setSectionNumber] = useState(1);
  const [questionsToRender, setQuestionsToRender] = useState(
    questions.slice(
      (sectionNumber - 1) * QUESTIONS_PER_SECTION,
      sectionNumber * QUESTIONS_PER_SECTION
    )
  );
  const sectionsTotal = Math.ceil(questions.length / QUESTIONS_PER_SECTION);
  const progress = (((sectionNumber - 1) * QUESTIONS_PER_SECTION) / questions.length) * 100;
  const topBarRef = useRef(null);

  const handleClickNext = () => {
    setSectionNumber(sectionNumber + 1);
    topBarRef.current.scrollIntoView();
  };

  const handleClickBack = () => {
    setSectionNumber(sectionNumber - 1);
    topBarRef.current.scrollIntoView();
  };

  useEffect(() => {
    const startQuestion = (sectionNumber - 1) * QUESTIONS_PER_SECTION;
    setQuestionsToRender(
      questions.slice(
        (sectionNumber - 1) * QUESTIONS_PER_SECTION,
        startQuestion + QUESTIONS_PER_SECTION
      )
    );
  }, [sectionNumber]);

  return (
    <PrivateLayout>
      <div ref={topBarRef}>
        <QuestionnaireTopBar sectionNumber={sectionNumber} progress={progress} />
        {questionsToRender.map((question, index) => (
          <Question
            key={index}
            questionNumber={(sectionNumber - 1) * QUESTIONS_PER_SECTION + index + 1}
            question={question.description}
            guidingQuestion={question.guidingQuestion}
            options={question.options}
          />
        ))}
        <Grid container justify="center">
          {sectionNumber > 1 && (
            <Button size="small" onClick={handleClickBack}>
              <KeyboardArrowLeft /> Back
            </Button>
          )}
          {sectionNumber < sectionsTotal ? (
            <Button size="small" onClick={handleClickNext}>
              Next <KeyboardArrowRight />
            </Button>
          ) : (
            <Button size="small">Submit</Button>
          )}
        </Grid>
      </div>
    </PrivateLayout>
  );
};

type QuestionnaireTopBarProps = {
  sectionNumber: number;
  progress: number;
  subtitle?: string;
};

const QuestionnaireTopBar: React.FC<QuestionnaireTopBarProps> = ({ sectionNumber, progress }) => {
  const roundedProgress = Math.round(progress * 10) / 10;

  return (
    <BoxLayout>
      <BorderLinearProgress color={"secondary"} variant="determinate" value={roundedProgress} />
      <Typography variant="h4" align="center">
        Section {sectionNumber}
      </Typography>
      <Typography variant="subtitle1" align="center">
        The following list of questions are for us to get to know you better.
      </Typography>
    </BoxLayout>
  );
};

const BorderLinearProgress = withStyles((theme) => ({
  root: {
    height: 10,
    borderRadius: 7,
    marginBottom: theme.spacing(2)
  },
  colorPrimary: {
    backgroundColor: theme.palette.grey[theme.palette.type === "light" ? 200 : 700]
  },
  bar: {
    borderRadius: 7,
    backgroundColor: "primary"
  }
}))(LinearProgress);

export default Questionnaire;
