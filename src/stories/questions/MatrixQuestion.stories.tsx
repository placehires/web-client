import { Meta, Story } from "@storybook/react";
import React, { useState } from "react";
import MatrixQuestion, {
  MatrixQuestionProps
} from "../../components/questionnaire/questions/MatrixQuestion";

export default {
  title: "Components/Questions/MatrixQuestion",
  component: MatrixQuestion
} as Meta;

const Template: Story<Pick<MatrixQuestionProps, "answers">> = (args) => {
  const [answers, setAnswers] = useState(args.answers);

  return (
    <MatrixQuestion
      answers={answers}
      onChange={(questionId, index, newValue) => {
        const newAnswer = answers[index];
        newAnswer.optionId = newValue;
        setAnswers([...answers.slice(0, index), newAnswer, ...answers.slice(index + 1)]);
      }}
    />
  );
};

export const Question = Template.bind({});
Question.args = {
  answers: [
    {
      questionId: "611c7e3cfa59a7273083d360",
      optionId: null,
      question: {
        _id: "611c7e3cfa59a7273083d360",
        title: "I value Teamwork over Huminity",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c7e3cfa59a7273083d361",
      optionId: null,
      question: {
        _id: "611c7e3cfa59a7273083d361",
        title: "I value Leadership over Huminity",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c936e85d731280c2b2ddb",
      optionId: null,
      question: {
        _id: "611c936e85d731280c2b2ddb",
        title: "I value Leadership over Huminity",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c936e85d731280c2b2dd8",
      optionId: null,
      question: {
        _id: "611c936e85d731280c2b2dd8",
        title: "I value Huminity over Teamwork",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c7e3cfa59a7273083d35f",
      optionId: null,
      question: {
        _id: "611c7e3cfa59a7273083d35f",
        title: "I value Teamwork over Leadership",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c936e85d731280c2b2dd7",
      optionId: null,
      question: {
        _id: "611c936e85d731280c2b2dd7",
        title: "I value Teamwork over Leadership",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c936e85d731280c2b2dde",
      optionId: null,
      question: {
        _id: "611c936e85d731280c2b2dde",
        title: "I value Huminity over Boom Shakala",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c936e85d731280c2b2dd9",
      optionId: null,
      question: {
        _id: "611c936e85d731280c2b2dd9",
        title: "I value Teamwork over Boom Shakala",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    },
    {
      questionId: "611c936e85d731280c2b2ddc",
      optionId: null,
      question: {
        _id: "611c936e85d731280c2b2ddc",
        title: "I value Leadership over Boom Shakala",
        optionGroupId: "610f31c985b0155d2e8e1080",
        options: [
          {
            _id: "610f31c985b0155d2e8e1081",
            text: "Very Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1082",
            text: "Moderately Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1083",
            text: "Neither Accurate Nor Inaccurate"
          },
          {
            _id: "610f31c985b0155d2e8e1084",
            text: "Moderately Accurate"
          },
          {
            _id: "610f31c985b0155d2e8e1085",
            text: "Very Accurate"
          }
        ]
      }
    }
  ]
};
