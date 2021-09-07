import { makeStyles } from "@material-ui/core/styles";
import { RouteComponentProps } from "@reach/router";
import { chunk, inRange, pick } from "lodash";
import React, { useEffect, useState } from "react";
import LoadingComponent from "../components/LoadingComponent";
import QuestionnaireCompletedCover from "../components/questionnaire/QuestionnaireCompletedCover";
import QuestionnaireCover from "../components/questionnaire/QuestionnaireStartCover";
import MatrixQuestion, { MatrixAnswer } from "../components/questionnaire/questions/MatrixQuestion";
import {
  useQuestionnaireResultQuery,
  useUpdateQuestionnaireAnswersMutation
} from "../generated/graphqlHooks";
import PrivateLayout from "../layout/PrivateLayout";

type QuestionnaireProps = RouteComponentProps;

const Questionnaire: React.FC<QuestionnaireProps> = () => {
  const classes = useStyles();
  const [showCover, setShowCover] = useState(true);
  const { data, loading } = useQuestionnaireResultQuery();
  const [updateAnswers] = useUpdateQuestionnaireAnswersMutation();

  const [chunkedAnswers, setChunkedAnswers] = useState<MatrixAnswer[][]>([]);
  const [curChunkIndex, setCurChunkIndex] = useState(0);
  const [curChunk, setCurChunk] = useState<MatrixAnswer[]>();
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (data && !curChunk) {
      const ans = data.questionnaireResult.answers;
      const finished = data.questionnaireResult.completed;
      setCompleted(finished);
      if (finished || !ans.length) return;
      // Split answers into groups
      const numQuestionsPerMatrix = inRange(ans.length % 10, 1, 3) ? 9 : 10;
      const chunkedAns = chunk(ans, numQuestionsPerMatrix);
      // If last group includes a single question, merge it into second last group
      if (chunkedAns.length >= 2 && chunkedAns[chunkedAns.length - 1].length == 1) {
        const lastChunk = chunkedAns.pop();
        chunkedAns[chunkedAns.length - 1].push(...lastChunk);
      }
      setChunkedAnswers(chunkedAns);
      // Calculate what chunk to start from
      chunkedAns.some((answers, chunkIndex) => {
        const needsAnswer = answers.some((answer) => !answer.optionId);
        if (needsAnswer) {
          setCurChunkIndex(chunkIndex);
          setCurChunk(answers);
        }
        return needsAnswer;
      });
    }
  }, [data]); // eslint-disable-line

  if (loading)
    return (
      <PrivateLayout>
        <LoadingComponent />
      </PrivateLayout>
    );

  return (
    <PrivateLayout fullHeight className={classes.wrapper}>
      {completed ? (
        <QuestionnaireCompletedCover onContinue={() => console.log("YAY!")} />
      ) : showCover ? (
        <QuestionnaireCover onContinue={() => setShowCover(false)} />
      ) : (
        <MatrixQuestion
          answers={curChunk}
          onChange={(questionId, index, newValue) => {
            const newAnswer = { ...curChunk[index], optionId: newValue };
            const newAnswers = [...curChunk];
            newAnswers[index] = newAnswer;
            setCurChunk(newAnswers);
          }}
          onNext={() => {
            // Save
            updateAnswers({
              variables: {
                id: data.questionnaireResult._id,
                answers: curChunk.map((answer) => pick(answer, ["questionId", "optionId"]))
              },
              update: (cache) => {
                cache.evict({ fieldName: "questionnaireResultProgress" });
              }
            });
            // Move to next chunk
            if (curChunkIndex == chunkedAnswers.length - 1) {
              setCompleted(true);
            } else {
              setCurChunk(chunkedAnswers[curChunkIndex + 1]);
              setCurChunkIndex(curChunkIndex + 1);
            }
          }}
        />
      )}
    </PrivateLayout>
  );
};

const useStyles = makeStyles(() => ({
  wrapper: {
    justifyContent: "center",
    alignItems: "center"
  }
}));

export default Questionnaire;
