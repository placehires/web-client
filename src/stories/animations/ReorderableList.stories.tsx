import { IconButton, Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import DeleteIcon from "@material-ui/icons/Delete";
import { Meta, Story } from "@storybook/react";
import React from "react";
import ReorderableList, { ReorderableListProps } from "../../components/animations/ReorderableList";
import { Skill } from "../../generated/graphqlTypes";

export default {
  title: "Components/Animations/ReorderableList",
  component: ReorderableList
} as Meta;

const skills = [
  { _id: "60b555c2c24b2d0ccdce55cf", name: "Control Precision" },
  { _id: "60b555c2c24b2d0ccdce55c9", name: "Arm Hand Steadiness" },
  { _id: "60b555c2c24b2d0ccdce55cb", name: "Manual Dexterity" }
];

const Template: Story<ReorderableListProps<string> & { skills: Skill[] }> = (args) => {
  const classes = useStyles();
  console.log("YO");

  return (
    <ReorderableList
      items={args.skills.map((skill, index) => ({
        id: skill._id,
        node: (
          <>
            <Typography variant="h6" className={classes.title}>
              {skill.name}
            </Typography>
            <IconButton onClick={() => console.log("YA")}>
              <DeleteIcon />
            </IconButton>
          </>
        )
      }))}
      itemClassName={classes.skill}
      className={classes.skills}
      {...args}
    />
  );
};

export const List = Template.bind({});
List.args = {
  skills
};

export const ListWithOverflow = Template.bind({});
List.args = {
  skills: [...skills, ...skills, ...skills, ...skills]
};

const useStyles = makeStyles<Theme>((theme: Theme) => ({
  title: {
    flex: 1
  },
  skills: {
    maxHeight: 550,
    padding: "0",
    margin: "0",
    listStyleType: "none"
  },
  skill: {
    position: "relative",
    backgroundColor: "#fff",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    "&:not(:first-child)": {
      borderTop: "1px solid rgba(0, 0, 0, 0.12)"
    }
  }
}));
