import { makeStyles } from "@matchii-dev/react-component-library";
import DeleteIcon from "@mui/icons-material/Delete";
import { IconButton, Typography } from "@mui/material";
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
  const { classes } = useStyles();

  // TODO: fix after upgrade
  // return <>Upgrading</>;
  return (
    <ReorderableList
      items={args.skills.map((skill) => ({
        id: skill._id,
        node: (
          <>
            <Typography variant="h6" className={classes.title}>
              {skill.name}
            </Typography>
            <IconButton onClick={() => console.log("YA")} size="large">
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
ListWithOverflow.args = {
  skills: [
    ...skills,
    { _id: "60b555c2c24b2d0ccdce552f", name: "Fast" },
    { _id: "60b555c2c24b2d0ccdce5539", name: "Sleep" },
    { _id: "60b555c2c24b2d0ccdce554b", name: "Eat" },
    { _id: "60b555c2c24b2d0ccdce555f", name: "Jump" },
    { _id: "60b555c2c24b2d0ccdce5569", name: "Hard" },
    { _id: "60b555c2c24b2d0ccdce557b", name: "Bone" }
  ]
};

const useStyles = makeStyles()((theme) => ({
  title: {
    flex: 1
  },
  skills: {
    maxHeight: 400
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
