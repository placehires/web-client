import { Application, JobStatus } from "../../generated/graphqlTypes";

/** Applications of single applicant with different statuses */
export const ALL_STATUS_APPLICATIONS = [
  {
    __typename: "Application",
    _id: "61f811e85c265a8e0bcd772a",
    applicantId: "ZM79WVfaHoQH0L823hf6B92g4TG2",
    status: "CREATED",
    updatedAt: "2022-01-31T16:44:24.522Z",
    job: {
      __typename: "Job",
      position: {
        __typename: "Position",
        _id: "60bd7b9098a8b1001539e319",
        name: "Assistant Pastry Chef"
      },
      company: {
        __typename: "Company",
        _id: "5fa741e4f644ac24aee860b6",
        name: "Chef Company",
        avatarURL:
          "https://storage.googleapis.com/machii-dev.appspot.com/companies/5fa741e4f644ac24aee860b6/images/profile-image.png?alt=media&token=f9d1b893-f66b-4158-9378-2c812152cb7c"
      },
      _id: "61f811e853bf0c7611732192",
      status: "OPEN",
      positionId: "60bd7b9098a8b1001539e319",
      employmentType: "FULL_TIME",
      recruiterId: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
      companyId: "5fa741e4f644ac24aee860b6",
      description:
        '{"blocks":[{"key":"41a3s","text":"Responsibilities","type":"unstyled","depth":0,"inlineStyleRanges":[{"offset":0,"length":16,"style":"BOLD"}],"entityRanges":[],"data":{}},{"key":"dvecj","text":"Prepare desserts and baked goods","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"9mjam","text":"Prepare, Clean, and Organize ingredients for use","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"4f1s5","text":"Check and maintain stock of needed ingredients","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"cnah7","text":"Oversee food safety and sanitation regulations","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"5as3g","text":"Maintain up to date knowledge about pastry arts and ingredients","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"2jq9i","text":"Practise proper health and safety procedures and maintain a clean working environment","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
      language: null as string,
      languageLevel: "ELEMENTARY",
      salary: [10, 30],
      location: "Toronto",
      yearsOfExperience: [0, 10],
      filterDeadline: "2022-02-04T16:35:12.134Z",
      maxAppliedApplicants: 10,
      maxFilteredApplicants: 5,
      skills: [
        "612938334c2f8f001626db8b",
        "61295e3cd61a4b0016acc929",
        "612938294c2f8f001626db89",
        "61295e3cd61a4b0016acc949",
        "61295e3cd61a4b0016acc92c",
        "60c5108725b8380015869f05"
      ],
      certifications: ["60b2f4e3c9e2200015e86dd8"]
    }
  },
  {
    __typename: "Application",
    _id: "61808f938baed76d685e12d7",
    applicantId: "ZM79WVfaHoQH0L823hf6B92g4TG2",
    status: "MATCHED",
    updatedAt: "2021-11-02T01:12:01.796Z",
    job: {
      __typename: "Job",
      position: {
        __typename: "Position",
        _id: "60bd7ad498a8b1001539e313",
        name: "Executive Chef"
      },
      company: {
        __typename: "Company",
        _id: "61423702ef7ec86b5542bde7",
        name: "Matchii",
        avatarURL:
          "https://storage.googleapis.com/machii-dev.appspot.com/companies/61423702ef7ec86b5542bde7/images/profile-image.png?alt=media&token=3341d9ca-93f5-4d4e-bc12-e8e5985f2cf6"
      },
      _id: "61808f93734fcf6a804eeab8",
      status: "FILTERED",
      positionId: "60bd7ad498a8b1001539e313",
      employmentType: "FULL_TIME",
      recruiterId: "t9a5dG5evfWo7hwxTtPLW11utes2",
      companyId: "61423702ef7ec86b5542bde7",
      description:
        '{"blocks":[{"key":"8qcr7","text":"Plan and direct food   preparation and culinary activities   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"150g9","text":"Modify menus or create new ones that meet quality standards   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"2g7ae","text":"Estimate food requirements and food/labor costs   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"8clq","text":"Supervise kitchen staff activities  ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"bhakl","text":"Arrange for equipment purchases and repairs   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"2md9p","text":"Recruit and manage kitchen staff   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"2snsd","text":"Rectify arising problems and complaints   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"bbu2t","text":"Give prepared plates the final touch   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"a9rbc","text":"Administrative duties   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"85m11","text":"Keep time and payroll records","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
      language: null,
      languageLevel: null,
      salary: [10, 30],
      location: "Moscow",
      yearsOfExperience: [0, 10],
      filterDeadline: "2021-11-06T00:49:02.742Z",
      maxAppliedApplicants: 10,
      maxFilteredApplicants: 5,
      skills: [
        "61295e3cd61a4b0016acc944",
        "61295e3cd61a4b0016acc95e",
        "61295e3cd61a4b0016acc929",
        "61295e3cd61a4b0016acc93e",
        "61295e3cd61a4b0016acc959",
        "61295e3cd61a4b0016acc92b",
        "61295e3cd61a4b0016acc92c"
      ],
      certifications: []
    }
  },

  {
    __typename: "Application",
    _id: "615536337a369a4f2a613e8c",
    applicantId: "ZM79WVfaHoQH0L823hf6B92g4TG2",
    status: "UNDER_REVIEW",
    updatedAt: "2021-11-01T21:46:21.647Z",
    job: {
      __typename: "Job",
      position: {
        __typename: "Position",
        _id: "60bd75af98a8b1001539e2ff",
        name: "Corporate Chef"
      },
      company: {
        __typename: "Company",
        _id: "61423702ef7ec86b5542bde7",
        name: "Matchii",
        avatarURL:
          "https://storage.googleapis.com/machii-dev.appspot.com/companies/61423702ef7ec86b5542bde7/images/profile-image.png?alt=media&token=3341d9ca-93f5-4d4e-bc12-e8e5985f2cf6"
      },
      _id: "615536326506974f235655cb",
      status: "MATCHED",
      positionId: "60bd75af98a8b1001539e2ff",
      employmentType: "FULL_TIME",
      recruiterId: "t9a5dG5evfWo7hwxTtPLW11utes2",
      companyId: "61423702ef7ec86b5542bde7",
      description:
        '{"blocks":[{"key":"3lcof","text":"Hiring and train head chefs and other kitchen staff for positions","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"c2pq6","text":"Build business relationships with food suppliers","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"e7sa7","text":"Staying updated on trends in the restaurant and foodservice industry to maintain a successful business","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"8bi5r","text":"Innovating new menu that includes prices, layouts, descriptions, and food images","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"34b52","text":"Overseeing and monitoring the budget for payroll, food supplies, and kitchen amenities","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
      language: null,
      languageLevel: null,
      salary: [10, 30],
      location: "Ottawa",
      yearsOfExperience: [0, 10],
      filterDeadline: "2021-10-02T03:53:43.186Z",
      maxAppliedApplicants: 10,
      maxFilteredApplicants: 5,
      skills: [],
      certifications: []
    }
  },
  {
    __typename: "Application",
    _id: "61679f76ccd8bff6a90886ab",
    applicantId: "ZM79WVfaHoQH0L823hf6B92g4TG2",
    status: "CREATED",
    updatedAt: "2021-11-01T21:46:21.647Z",
    job: {
      __typename: "Job",
      position: {
        __typename: "Position",
        _id: "60bd7ae898a8b1001539e314",
        name: "Head Chef"
      },
      company: {
        __typename: "Company",
        _id: "61423702ef7ec86b5542bde7",
        name: "Matchii",
        avatarURL:
          "https://storage.googleapis.com/machii-dev.appspot.com/companies/61423702ef7ec86b5542bde7/images/profile-image.png?alt=media&token=3341d9ca-93f5-4d4e-bc12-e8e5985f2cf6"
      },
      _id: "61679f7666c970f6a0c03410",
      status: "FILTERED",
      positionId: "60bd7ae898a8b1001539e314",
      employmentType: "FULL_TIME",
      recruiterId: "t9a5dG5evfWo7hwxTtPLW11utes2",
      companyId: "61423702ef7ec86b5542bde7",
      description:
        '{"blocks":[{"key":"8goce","text":"Plan and direct food preparation and cooking activities on one or several restaurants in an establishment, restaurant chains, hospitals or other establishments with food   services   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"6b515","text":"Plan menus and ensure food meets quality standards   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"1m37u","text":"Estimate food requirements and estimate food and labour costs   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"2dke4","text":"Supervise activities of sous chefs, specialists chefs, chefs, cooks and other kitchen workers   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"aic4o","text":"Arrange for equipment purchases and repairs   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"avv15","text":"Recruit and hire staff   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"b4a7","text":"Prepare and cook food on a regular basis   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"6quic","text":"Train cooking staff   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"6gskq","text":"Create new recipes","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
      language: null,
      languageLevel: null,
      salary: [10, 30],
      location: "Toronto",
      yearsOfExperience: [0, 10],
      filterDeadline: "2021-10-18T02:54:28.438Z",
      maxAppliedApplicants: 10,
      maxFilteredApplicants: 5,
      skills: [
        "61295e3cd61a4b0016acc92c",
        "612938294c2f8f001626db89",
        "61295e3cd61a4b0016acc96e",
        "61298297079b9b0016c2613d",
        "61295e3cd61a4b0016acc93e",
        "61295e3cd61a4b0016acc955",
        "60c5108725b8380015869f05",
        "61295e3cd61a4b0016acc929",
        "61295e3cd61a4b0016acc958",
        "61295e3cd61a4b0016acc94e",
        "61295e3cd61a4b0016acc96b",
        "61295e3cd61a4b0016acc979",
        "61295e3cd61a4b0016acc92d",
        "61295e3cd61a4b0016acc959"
      ],
      certifications: []
    }
  }
] as unknown as Application[];

const company = {
  __typename: "Company",
  _id: "5fa741e4f644ac24aee860b6",
  name: "Chef Company",
  avatarURL:
    "https://storage.googleapis.com/machii-dev.appspot.com/companies/5fa741e4f644ac24aee860b6/images/profile-image.png?alt=media&token=f9d1b893-f66b-4158-9378-2c812152cb7c"
};
/** Jobs with different statuses from a single recruiter */
export const SINGLE_RECRUITER_JOBS = [
  {
    __typename: "Job",
    position: {
      __typename: "Position",
      _id: "60bd7b9098a8b1001539e319",
      name: "Assistant Pastry Chef"
    },
    company,
    _id: "61f811e853bf0c7611732192",
    status: "MATCHED",
    positionId: "60bd7b9098a8b1001539e319",
    employmentType: "FULL_TIME",
    recruiterId: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
    companyId: "5fa741e4f644ac24aee860b6",
    description:
      '{"blocks":[{"key":"41a3s","text":"Responsibilities","type":"unstyled","depth":0,"inlineStyleRanges":[{"offset":0,"length":16,"style":"BOLD"}],"entityRanges":[],"data":{}},{"key":"dvecj","text":"Prepare desserts and baked goods","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"9mjam","text":"Prepare, Clean, and Organize ingredients for use","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"4f1s5","text":"Check and maintain stock of needed ingredients","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"cnah7","text":"Oversee food safety and sanitation regulations","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"5as3g","text":"Maintain up to date knowledge about pastry arts and ingredients","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"2jq9i","text":"Practise proper health and safety procedures and maintain a clean working environment","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
    language: null as string,
    languageLevel: "ELEMENTARY",
    salary: [10, 30],
    location: "Toronto",
    yearsOfExperience: [0, 10],
    filterDeadline: "2022-02-04T16:35:12.134Z",
    maxFilteredApplicants: 5,
    skills: [
      "612938334c2f8f001626db8b",
      "61295e3cd61a4b0016acc929",
      "612938294c2f8f001626db89",
      "61295e3cd61a4b0016acc949",
      "61295e3cd61a4b0016acc92c",
      "60c5108725b8380015869f05"
    ],
    certifications: ["60b2f4e3c9e2200015e86dd8"]
  },
  {
    __typename: "Job",
    position: {
      __typename: "Position",
      _id: "60bd7b8298a8b1001539e318",
      name: "Chef De Partie"
    },
    company,
    _id: "614f9ea5d763801a0dd2652f",
    status: JobStatus.HIRED,
    positionId: "60bd7b8298a8b1001539e318",
    employmentType: "FULL_TIME",
    recruiterId: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
    companyId: "5fa741e4f644ac24aee860b6",
    description:
      '{"blocks":[{"key":"d7v5o","text":"Prepare, cooking and presenting high-quality dishes within the speciality section   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"3pq0q","text":"Assisting Head Chef and Sous Chef in creating menu items, recipes, and developing dishes   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"9p1ss","text":"Assisting with the management of health and safety   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"57oad","text":"Assisting with the manager of food hygiene practices   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"cr9ku","text":"Managing and training any Commis Chefs ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"en6i0","text":"Monitoring waste and portion control   ","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"f7t03","text":"Overseeing the maintenance of kitchen and food safety standards","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
    language: null,
    languageLevel: null,
    salary: [10, 30],
    location: "Hoho",
    yearsOfExperience: [0, 10],
    filterDeadline: "2021-10-09T21:55:05.697Z",
    maxFilteredApplicants: 5,
    skills: ["60c5105a25b8380015869f03", "60b55d0f533c20001594c082", "612938334c2f8f001626db8b"],
    certifications: ["60b2f358c9e2200015e86dd6"]
  },
  {
    __typename: "Job",
    position: {
      __typename: "Position",
      _id: "60bd75af98a8b1001539e2ff",
      name: "Corporate Chef"
    },
    company,
    _id: "614f9bb6d763801a0dd26514",
    status: JobStatus.FILTERED,
    positionId: "60bd75af98a8b1001539e2ff",
    employmentType: "FULL_TIME",
    recruiterId: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
    companyId: "5fa741e4f644ac24aee860b6",
    description:
      '{"blocks":[{"key":"3lcof","text":"Hiring and train head chefs and other kitchen staff for positions","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"c2pq6","text":"Build business relationships with food suppliers","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"e7sa7","text":"Staying updated on trends in the restaurant and foodservice industry to maintain a successful business","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"8bi5r","text":"Innovating new menu that includes prices, layouts, descriptions, and food images","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}},{"key":"34b52","text":"Overseeing and monitoring the budget for payroll, food supplies, and kitchen amenities","type":"unordered-list-item","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
    language: null,
    languageLevel: null,
    salary: [10, 30],
    location: "Wawa",
    yearsOfExperience: [0, 10],
    filterDeadline: "2021-10-09T21:55:05.697Z",
    maxFilteredApplicants: 5,
    skills: [],
    certifications: []
  }
];
