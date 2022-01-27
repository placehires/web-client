import { Meta, Story } from "@storybook/react";
import React from "react";
import ApplicantProfile, {
  ApplicantProfileProps
} from "../../../components/profile/applicant/ApplicantProfile";
import { EducationDegree, EmploymentType, PositionsDocument } from "../../../generated/graphqlTypes";
import { ALL_SKILLS } from "../../data/skills";
import AuthUserContext from "../../../contexts/AuthUserContext";
import { ALL_POSITIONS } from "../../data/positions";

export default {
  title: "Page Components/Profile/ApplicantProfile",
  component: ApplicantProfile,
  args: {
    allSkills: ALL_SKILLS
  }
} as Meta;

const Template: Story<ApplicantProfileProps> = (args) => {
  return<AuthUserContext.Provider value={args.user}>
  <ApplicantProfile {...args} />;
  </AuthUserContext.Provider>
};

export const Empty = Template.bind({});
Empty.args = {
  questionnaireProgress: 0,
  user: {
    email: "minh.hoang1297@gmail.com",
    uid: "ZM79WVfaHoQH0L823hf6B92g4TG2",
    emailVerified: true,
    displayName: "Minh Hoang Nguyen",
    photoURL:
      "https://firebasestorage.googleapis.com/v0/b/machii-dev.appspot.com/o/users%2FZM79WVfaHoQH0L823hf6B92g4TG2%2Fprofile-image.jpg?alt=media&token=cd8c0801-2994-478f-8c00-8a6972a72ec2",
    role: "applicant"
  },
  applicant: {
    email: "minh.hoang1297@gmail.com",
    _id: "ZM79WVfaHoQH0L823hf6B92g4TG2",
    firstName: "Minh Hoang",
    lastName: "Nguyen",
    industryId: "60c112a9f9afc409aeea8233",
    summary: null,
    jobPreferences: {
      seeking: false
    }
  }
};

export const Filled = Template.bind({});
Filled.args = {
  ...Empty.args,
  questionnaireProgress: 100,
  applicant: {
    ...Empty.args.applicant,
    summary: "I want to become an awesome Chef for some reason.",
    avatarURL:
      "https://firebasestorage.googleapis.com/v0/b/machii-dev.appspot.com/o/users%2FZM79WVfaHoQH0L823hf6B92g4TG2%2Fprofile-image.jpg?alt=media&token=cd8c0801-2994-478f-8c00-8a6972a72ec2",
    resumeURL:
      "https://storage.googleapis.com/machii-dev.appspot.com/users/ZM79WVfaHoQH0L823hf6B92g4TG2/files/resume.pdf?alt=media&token=0eae79ed-1800-4149-940f-8923a7a928f1",
    jobPreferences: {
      __typename: "JobPreferences",
      seeking: true,
      jobTypes: [EmploymentType.FULL_TIME],
      positionsIds: [
        "60bd7ae898a8b1001539e314",
        "60bd7ad498a8b1001539e313",
        "60bd7b8298a8b1001539e318",
        "60bd7acb98a8b1001539e312",
        "60bd75af98a8b1001539e2ff",
        "60bd79c398a8b1001539e309",
        "60bd7b9098a8b1001539e319",
        "60bd79ea98a8b1001539e30d"
      ]
    },
    experience: [
      {
        __typename: "Experience",
        _id: "60c284bdc7ed5708dd7030f0",
        position: "Software Developer",
        employmentType: EmploymentType.FULL_TIME,
        company: "FPT",
        companyId: null,
        companyName: "FPT",
        companyAvatarURL: null,
        description: "Good old days",
        startDate: new Date("2018-05-10T21:31:07.038Z"),
        endDate: new Date("2018-08-10T21:31:07.038Z")
      },
      {
        __typename: "Experience",
        _id: "60db7f3298f6970870ea16fc",
        position: "Eat Every Day",
        employmentType: EmploymentType.CONTRACTOR,
        company: "5f1f7c975b086c13aa598115",
        companyId: "5f1f7c975b086c13aa598115",
        companyName: "UofT",
        companyAvatarURL:
          "https://storage.googleapis.com/machii-dev.appspot.com/companies/5f1f7c975b086c13aa598115/profile-image.jpg?alt=media&token=a9b68f01-cc3f-4e62-9394-2c7a5d01f70e",
        description: "Just ate everyday, nothing else really",
        startDate: new Date("2016-06-29T20:14:31.351Z"),
        endDate: new Date("2020-06-29T20:14:31.351Z")
      }
    ],
    education: [
      {
        __typename: "Education",
        _id: "60d8c9a4723529073d38deb6",
        institution: "University of Toronto",
        degree: EducationDegree.POST_SECONDARY,
        startDate: new Date("2017-09-27T18:54:22.112Z"),
        endDate: new Date("2021-12-27T19:54:22.112Z"),
        field: "Computer Science",
        grade: "3.92",
        description:
          "Taught English to a class of underprivileged local children to help expand their academic backgrounds. Organized an event with fun activities for the same kids to help them bond with each other!"
      },
      {
        __typename: "Education",
        _id: "60d8cc7c723529073d38deb7",
        institution: "Chu Van An",
        degree: EducationDegree.HIGH_SCHOOL,
        startDate: new Date("2014-09-27T19:07:06.665Z"),
        endDate: new Date("2017-05-27T19:07:06.665Z"),
        field: "Physics",
        grade: "9.3",
        description: ""
      }
    ],
    certifications: [
      {
        __typename: "ApplicantCertification",
        _id: "60b2f4e3c9e2200015e86dd8",
        name: "Food Handler Certification ",
        issuingOrganization: "Online Org",
        issueDate: new Date("2021-11-10T03:50:40.006Z"),
        expirationDate: null,
        credentialID: "",
        credentialURL: "https://www.linkedin.com/in/james-mac-364152182/"
      }
    ],
    skills: [
      "612938334c2f8f001626db8b",
      "60c5108725b8380015869f05",
      "61295e3cd61a4b0016acc920",
      "61295e3cd61a4b0016acc953",
      "61295e3cd61a4b0016acc95b",
      "61295e3cd61a4b0016acc977",
      "61295e3cd61a4b0016acc92c",
      "61295e3cd61a4b0016acc95d",
      "60b55d0f533c20001594c07f",
      "60b55d0f533c20001594c078",
      "60b55d0f533c20001594c05f",
      "60c5106125b8380015869f04",
      "61295e3cd61a4b0016acc94d",
      "61295e3cd61a4b0016acc922",
      "61295e3cd61a4b0016acc921",
      "61295e3cd61a4b0016acc925",
      "61295e3cd61a4b0016acc949",
      "61295e3cd61a4b0016acc94f",
      "60b55d0f533c20001594c079",
      "61295e3cd61a4b0016acc954",
      "61295e3cd61a4b0016acc92f",
      "61295e3cd61a4b0016acc94e"
    ]
  }
};
