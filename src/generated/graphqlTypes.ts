/* This file was generated based on "codegen.yml". Do not edit manually. */
/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  /** A date string, such as 2007-12-03, compliant with the `full-date` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  Date: Date;
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  DateTime: Date;
  /** A field whose value conforms to the standard internet email address format as specified in RFC822: https://www.w3.org/Protocols/rfc822/. */
  EmailAddress: string;
  /** Integer Range scalar */
  IntRange: any;
  /** Language scalar as specified by ISO 639-1. */
  Language: any;
  /** Integers that will have a value of 0 or more. */
  NonNegativeInt: any;
  /** A field whose value conforms with the standard mongodb object ID as described here: https://docs.mongodb.com/manual/reference/method/ObjectId/#ObjectId. Example: 5e5677d71bdc2ae76344968c */
  ObjectID: string;
  /** Integers that will have a value greater than 0. */
  PositiveInt: number;
  /** Url scalar same as https://github.com/Urigo/graphql-scalars/blob/master/src/scalars/URL.ts, but treats empty string as null */
  URL: string;
  /** The `Upload` scalar type represents a file upload. */
  Upload: File;
};

/** Admin user of the platform */
export type Admin = {
  __typename?: 'Admin';
  _id: Scalars['ID'];
  firstName: Scalars['String'];
  lastName: Scalars['String'];
};

/** Questionnaire answer for some question */
export type Answer = {
  __typename?: 'Answer';
  optionId?: Maybe<Scalars['ObjectID']>;
  question: Question;
  questionId: Scalars['ObjectID'];
};

/** An applicant user on the platform */
export type Applicant = {
  __typename?: 'Applicant';
  _id: Scalars['ID'];
  avatarURL?: Maybe<Scalars['URL']>;
  backgroundURL?: Maybe<Scalars['URL']>;
  certifications?: Maybe<Array<ApplicantCertification>>;
  education?: Maybe<Array<Education>>;
  experience?: Maybe<Array<Experience>>;
  firstName: Scalars['String'];
  headline?: Maybe<Scalars['String']>;
  industryId?: Maybe<Scalars['ObjectID']>;
  jobPreferences?: Maybe<JobPreferences>;
  lastName: Scalars['String'];
  projects?: Maybe<Array<Project>>;
  resumeURL?: Maybe<Scalars['URL']>;
  skills?: Maybe<Array<Scalars['ObjectID']>>;
  summary?: Maybe<Scalars['String']>;
};

/** Applicant Certification details */
export type ApplicantCertification = {
  __typename?: 'ApplicantCertification';
  /** This _id must match _id of one of existing Certifications */
  _id: Scalars['ObjectID'];
  credentialID?: Maybe<Scalars['String']>;
  credentialURL?: Maybe<Scalars['URL']>;
  expirationDate?: Maybe<Scalars['DateTime']>;
  issueDate?: Maybe<Scalars['DateTime']>;
  issuingOrganization: Scalars['String'];
  name?: Maybe<Scalars['String']>;
};

/** Applicant's certification details input */
export type ApplicantCertificationInput = {
  credentialID?: Maybe<Scalars['String']>;
  credentialURL?: Maybe<Scalars['URL']>;
  expirationDate?: Maybe<Scalars['DateTime']>;
  issueDate?: Maybe<Scalars['DateTime']>;
  issuingOrganization: Scalars['String'];
};

/** Intro fields of applicant and recruiters */
export type ApplicantRecruiterIntroInput = {
  backgroundFile?: Maybe<Scalars['Upload']>;
  firstName?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  industryId?: Maybe<Scalars['ObjectID']>;
  lastName?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
};

/** A job application sent on the platform */
export type Application = {
  __typename?: 'Application';
  _id: Scalars['ObjectID'];
  applicant?: Maybe<Applicant>;
  applicantId?: Maybe<Scalars['ID']>;
  job?: Maybe<Job>;
  jobId?: Maybe<Scalars['ObjectID']>;
  status?: Maybe<ApplicationStatus>;
};

/** Status of an application */
export enum ApplicationStatus {
  CREATED = 'CREATED',
  HIRED = 'HIRED',
  INTERVIEWED = 'INTERVIEWED',
  NO_LONGER_UNDER_CONSIDERATION = 'NO_LONGER_UNDER_CONSIDERATION',
  SELECTED_FOR_INTERVIEW = 'SELECTED_FOR_INTERVIEW',
  UNDER_REVIEW = 'UNDER_REVIEW'
}

/** Certifications for job template */
export type Certification = {
  __typename?: 'Certification';
  _id: Scalars['ObjectID'];
  name?: Maybe<Scalars['String']>;
};

/** A company on the platform */
export type Company = {
  __typename?: 'Company';
  _id: Scalars['ObjectID'];
  avatarURL?: Maybe<Scalars['URL']>;
  backgroundURL?: Maybe<Scalars['URL']>;
  companySize?: Maybe<Scalars['Int']>;
  headquarters?: Maybe<Scalars['String']>;
  images?: Maybe<Array<Scalars['URL']>>;
  industryId?: Maybe<Scalars['ObjectID']>;
  industryName?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  name?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['URL']>;
};

export type CompanyBasicInfoInput = {
  companySize?: Maybe<Scalars['Int']>;
  headquarters?: Maybe<Scalars['String']>;
  images?: Maybe<Array<Scalars['URL']>>;
  industryId?: Maybe<Scalars['ObjectID']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  name?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['URL']>;
};

/** Input to create a Company (when signing up a recruiter) */
export type CompanySignUpInput = {
  name: Scalars['String'];
  size: Scalars['NonNegativeInt'];
};

/** Education details */
export type Education = {
  __typename?: 'Education';
  _id: Scalars['ObjectID'];
  degree: EducationDegree;
  description?: Maybe<Scalars['String']>;
  endDate: Scalars['DateTime'];
  field?: Maybe<Scalars['String']>;
  grade?: Maybe<Scalars['String']>;
  institution: Scalars['String'];
  startDate: Scalars['DateTime'];
};

/** Education degree */
export enum EducationDegree {
  HIGH_SCHOOL = 'HIGH_SCHOOL',
  POST_SECONDARY = 'POST_SECONDARY'
}

/** User's education details input */
export type EducationInput = {
  degree: EducationDegree;
  description?: Maybe<Scalars['String']>;
  endDate: Scalars['DateTime'];
  field?: Maybe<Scalars['String']>;
  grade?: Maybe<Scalars['String']>;
  institution: Scalars['String'];
  startDate: Scalars['DateTime'];
};

/** Employment type */
export enum EmploymentType {
  CONTRACTOR = 'CONTRACTOR',
  FULL_TIME = 'FULL_TIME',
  INTERN = 'INTERN',
  PART_TIME = 'PART_TIME'
}

/** Error codes for Apollo Errors */
export enum ErrorCode {
  BAD_USER_INPUT = 'BAD_USER_INPUT',
  BATCH_INSERT_ERROR = 'BATCH_INSERT_ERROR',
  CONFLICT = 'CONFLICT',
  FORBIDDEN = 'FORBIDDEN',
  GRAPHQL_VALIDATION_FAILED = 'GRAPHQL_VALIDATION_FAILED',
  NOT_FOUND = 'NOT_FOUND',
  TOO_MANY_REQUESTS = 'TOO_MANY_REQUESTS',
  UNAUTHENTICATED = 'UNAUTHENTICATED'
}

/** Work experience details */
export type Experience = {
  __typename?: 'Experience';
  _id: Scalars['ObjectID'];
  company: Scalars['String'];
  companyAvatarURL?: Maybe<Scalars['URL']>;
  companyId?: Maybe<Scalars['String']>;
  companyName?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  employmentType?: Maybe<EmploymentType>;
  endDate?: Maybe<Scalars['DateTime']>;
  position: Scalars['String'];
  startDate: Scalars['DateTime'];
};

/** User's work experience details input */
export type ExperienceInput = {
  company: Scalars['String'];
  description?: Maybe<Scalars['String']>;
  employmentType?: Maybe<EmploymentType>;
  endDate?: Maybe<Scalars['DateTime']>;
  position: Scalars['String'];
  startDate: Scalars['DateTime'];
};

/** User feedback */
export type Feedback = {
  __typename?: 'Feedback';
  _id: Scalars['ObjectID'];
  createdAt?: Maybe<Scalars['DateTime']>;
  message?: Maybe<Scalars['String']>;
  rating?: Maybe<Scalars['PositiveInt']>;
  sender?: Maybe<Scalars['String']>;
};

/** Industry that the app supports */
export type Industry = {
  __typename?: 'Industry';
  _id: Scalars['ObjectID'];
  active?: Maybe<Scalars['Boolean']>;
  name: Scalars['String'];
};

/** Issues reported by users */
export type Issue = {
  __typename?: 'Issue';
  _id: Scalars['ObjectID'];
  createdAt?: Maybe<Scalars['DateTime']>;
  message?: Maybe<Scalars['String']>;
  resolved?: Maybe<Scalars['Boolean']>;
  sender?: Maybe<Scalars['String']>;
};

/** A job posting on the platform */
export type Job = {
  __typename?: 'Job';
  _id: Scalars['ObjectID'];
  active?: Maybe<Scalars['Boolean']>;
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  company?: Maybe<Company>;
  companyId: Scalars['ObjectID'];
  description: Scalars['String'];
  employmentType: EmploymentType;
  filterDeadline: Scalars['DateTime'];
  language?: Maybe<Scalars['Language']>;
  languageLevel?: Maybe<LanguageProficiencyType>;
  location: Scalars['String'];
  maxFilteredApplicants: Scalars['NonNegativeInt'];
  positionId: Scalars['ObjectID'];
  recruiterId: Scalars['ID'];
  salary?: Maybe<Scalars['IntRange']>;
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  yearsOfExperience?: Maybe<Scalars['IntRange']>;
};

export type JobFieldsInput = {
  active?: Maybe<Scalars['Boolean']>;
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  description: Scalars['String'];
  employmentType: EmploymentType;
  filterDeadline: Scalars['DateTime'];
  language?: Maybe<Scalars['Language']>;
  languageLevel?: Maybe<LanguageProficiencyType>;
  location: Scalars['String'];
  maxFilteredApplicants: Scalars['NonNegativeInt'];
  positionId: Scalars['ObjectID'];
  salary?: Maybe<Scalars['IntRange']>;
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  yearsOfExperience?: Maybe<Scalars['IntRange']>;
};

/** Applicant job preferences */
export type JobPreferences = {
  __typename?: 'JobPreferences';
  jobTypes?: Maybe<Array<Maybe<EmploymentType>>>;
  positionsIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  seeking?: Maybe<Scalars['Boolean']>;
};

/** Applicant's job preferences details input */
export type JobPreferencesInput = {
  jobTypes?: Maybe<Array<Maybe<EmploymentType>>>;
  positionsIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  seeking?: Maybe<Scalars['Boolean']>;
};

/** A job template on the platform */
export type JobTemplate = {
  __typename?: 'JobTemplate';
  _id: Scalars['ObjectID'];
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  description: Scalars['String'];
  position?: Maybe<Position>;
  positionId: Scalars['ObjectID'];
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
};

export type JobTemplateFieldsInput = {
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  description: Scalars['String'];
  positionId: Scalars['ObjectID'];
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
};

/** Language proficiency type */
export enum LanguageProficiencyType {
  ADVANCED = 'ADVANCED',
  BEGINNER = 'BEGINNER',
  ELEMENTARY = 'ELEMENTARY',
  INTERMEDIATE = 'INTERMEDIATE',
  PROFICIENT = 'PROFICIENT'
}

export type Mutation = {
  __typename?: 'Mutation';
  /** Add a new certification record to applicant */
  addApplicantCertification?: Maybe<ApplicantCertification>;
  /** Add a new education record to applicant */
  addApplicantEducation?: Maybe<Education>;
  /** Add a new experience record to applicant */
  addApplicantExperience?: Maybe<Experience>;
  /** Create applicant profile for existing firebase user (used with third party sign up) */
  createApplicantProfile?: Maybe<Applicant>;
  /** Create a billing portal session for a customer. Returns url of customer's billing portal. Only users with stripe id allowed */
  createBillingPortalSession: Scalars['String'];
  /** Create a new certification */
  createCertification?: Maybe<Certification>;
  /** Create a new feedback. Gives a TOO_MANY_REQUESTS error when last feedback was less than 4 months ago */
  createFeedback?: Maybe<Feedback>;
  /** Create a new industry */
  createIndustry?: Maybe<Industry>;
  /** Create (report) a new issue */
  createIssue: Issue;
  /** Create a new job */
  createJob?: Maybe<Job>;
  /** Create a new job template */
  createJobTemplate?: Maybe<JobTemplate>;
  /** Create a new option group */
  createOptionGroup?: Maybe<OptionGroup>;
  /** Create Stripe direct payment checkout session. Returns a Stripe session id */
  createPaymentCheckoutSession: Scalars['ID'];
  /** Create a new position */
  createPosition?: Maybe<Position>;
  /** Create a new question */
  createQuestion?: Maybe<Question>;
  /** Create a new questionnaire */
  createQuestionnaire?: Maybe<Questionnaire>;
  /** Create a new questionnaire variable */
  createQuestionnaireVariable?: Maybe<QuestionnaireVariable>;
  /** Create new questions */
  createQuestions?: Maybe<Array<Maybe<Question>>>;
  /** Create a new skill */
  createSkill?: Maybe<Skill>;
  /** Create new skills */
  createSkills?: Maybe<Array<Maybe<Skill>>>;
  /** Create Stripe subscription checkout session. Returns a Stripe session id */
  createSubscriptionCheckoutSession: Scalars['ID'];
  /** Delete an existing education record from an applicant */
  deleteApplicantCertification?: Maybe<ApplicantCertification>;
  /** Delete an existing education record from an applicant */
  deleteApplicantEducation?: Maybe<Education>;
  /** Delete an existing experience record from an applicant */
  deleteApplicantExperience?: Maybe<Experience>;
  /** Delete a specific certification */
  deleteCertification?: Maybe<Certification>;
  /** Delete a an industry by id */
  deleteIndustry?: Maybe<Industry>;
  /** Delete a specific job template */
  deleteJobTemplate?: Maybe<JobTemplate>;
  /** Delete a option group. This is only allowed if there aren't any questions that use this group */
  deleteOptionGroup?: Maybe<OptionGroup>;
  /** Delete an existing position if unused */
  deletePosition?: Maybe<Position>;
  /** Delete a question. This is only if question is not used by questionnaire */
  deleteQuestion?: Maybe<Question>;
  /** Delete a questionnaire variable. This is only allowed if there aren't any questions that use this variable */
  deleteQuestionnaireVariable?: Maybe<QuestionnaireVariable>;
  /** Delete a specific skill */
  deleteSkill?: Maybe<Skill>;
  /**
   * Post-process successful checkout . Returns the customer stripe id of the session.
   *       Note: this may update user's custom claims, so refresh firebase token!
   */
  processSuccessfulCheckoutSession: Scalars['ID'];
  /** Update the read status of a notification to true */
  readNotification: Notification;
  /** Remove application, used when applicant decides not to send the application */
  removeApplication?: Maybe<Application>;
  /** Mark issue as resolved */
  resolveIssue: Issue;
  /** Send application, change application status to under review */
  sendApplication?: Maybe<Application>;
  /** Sign up an Admin user. Only another admin can do this. */
  signUpAdmin?: Maybe<Admin>;
  /** Sign up an Applicant user */
  signUpApplicant?: Maybe<Applicant>;
  /** Sign up a Recruiter user */
  signUpRecruiter?: Maybe<Recruiter>;
  /** Mark issue as unresolved */
  unresolveIssue: Issue;
  /** (Partially) Update a specific applicant user profile details. Only provided fields will be updated */
  updateApplicant?: Maybe<Applicant>;
  /** Update an existing certification record from an applicant */
  updateApplicantCertification?: Maybe<ApplicantCertification>;
  /** Update an existing education record from an applicant */
  updateApplicantEducation?: Maybe<Education>;
  /** Update an existing experience record from an applicant */
  updateApplicantExperience?: Maybe<Experience>;
  /** Update a specific applicant user job details */
  updateApplicantJobPreferences?: Maybe<Applicant>;
  /** Update application status accordingly */
  updateApplicationStatus?: Maybe<Application>;
  /** Update a company's profile details */
  updateCompany?: Maybe<Company>;
  /** Update industry information */
  updateIndustry?: Maybe<Industry>;
  /** Update the details of a specific job posting */
  updateJob?: Maybe<Job>;
  /** Update the details of a specific job template */
  updateJobTemplate?: Maybe<JobTemplate>;
  /** Update questionnaire answers */
  updateQuestionnaireAnswers?: Maybe<QuestionnaireResult>;
  /** Update the profile details of a specific recruiter user */
  updateRecruiter?: Maybe<Recruiter>;
  /** Update seeking status of an applicant */
  updateSeekingStatus?: Maybe<Applicant>;
  /** Update verified status, only allowed by admins */
  verifyRecruiter?: Maybe<Recruiter>;
};


export type MutationAddApplicantCertificationArgs = {
  _id: Scalars['ObjectID'];
  certificationFields: ApplicantCertificationInput;
};


export type MutationAddApplicantEducationArgs = {
  educationFields: EducationInput;
};


export type MutationAddApplicantExperienceArgs = {
  experienceFields: ExperienceInput;
};


export type MutationCreateApplicantProfileArgs = {
  uid: Scalars['String'];
};


export type MutationCreateCertificationArgs = {
  name: Scalars['String'];
};


export type MutationCreateFeedbackArgs = {
  message: Scalars['String'];
  rating: Scalars['PositiveInt'];
};


export type MutationCreateIndustryArgs = {
  name: Scalars['String'];
};


export type MutationCreateIssueArgs = {
  message: Scalars['String'];
};


export type MutationCreateJobArgs = {
  jobFields: JobFieldsInput;
};


export type MutationCreateJobTemplateArgs = {
  jobTemplateFields: JobTemplateFieldsInput;
};


export type MutationCreateOptionGroupArgs = {
  optionGroupFields: OptionGroupInput;
};


export type MutationCreatePaymentCheckoutSessionArgs = {
  quantity?: Maybe<Scalars['PositiveInt']>;
};


export type MutationCreatePositionArgs = {
  industries?: Maybe<Array<Maybe<Scalars['ID']>>>;
  name: Scalars['String'];
};


export type MutationCreateQuestionArgs = {
  questionFields: QuestionInput;
};


export type MutationCreateQuestionnaireArgs = {
  questionnaireFields: QuestionnaireInput;
};


export type MutationCreateQuestionnaireVariableArgs = {
  name?: Maybe<Scalars['String']>;
};


export type MutationCreateQuestionsArgs = {
  questionsFields: Array<QuestionInput>;
};


export type MutationCreateSkillArgs = {
  skillFields: SkillFieldsInput;
};


export type MutationCreateSkillsArgs = {
  skillsFields: Array<SkillFieldsInput>;
};


export type MutationCreateSubscriptionCheckoutSessionArgs = {
  plan: SubscriptionPlan;
};


export type MutationDeleteApplicantCertificationArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteApplicantEducationArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteApplicantExperienceArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteCertificationArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteIndustryArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteJobTemplateArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteOptionGroupArgs = {
  id?: Maybe<Scalars['ID']>;
};


export type MutationDeletePositionArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteQuestionArgs = {
  id?: Maybe<Scalars['ID']>;
};


export type MutationDeleteQuestionnaireVariableArgs = {
  id?: Maybe<Scalars['ID']>;
};


export type MutationDeleteSkillArgs = {
  id: Scalars['ID'];
};


export type MutationProcessSuccessfulCheckoutSessionArgs = {
  sessionId: Scalars['ID'];
};


export type MutationReadNotificationArgs = {
  id: Scalars['ID'];
};


export type MutationRemoveApplicationArgs = {
  id: Scalars['ID'];
};


export type MutationResolveIssueArgs = {
  id: Scalars['ID'];
};


export type MutationSendApplicationArgs = {
  id: Scalars['ID'];
};


export type MutationSignUpAdminArgs = {
  userInput: UserSignUpInput;
};


export type MutationSignUpApplicantArgs = {
  signUpInput: UserSignUpInput;
};


export type MutationSignUpRecruiterArgs = {
  companyInput: CompanySignUpInput;
  userInput: UserSignUpInput;
};


export type MutationUnresolveIssueArgs = {
  id: Scalars['ID'];
};


export type MutationUpdateApplicantArgs = {
  applicantRecruiterIntroInput?: Maybe<ApplicantRecruiterIntroInput>;
  certifications?: Maybe<Array<Scalars['ObjectID']>>;
  resumeFile?: Maybe<Scalars['Upload']>;
  skills?: Maybe<Array<Scalars['ObjectID']>>;
};


export type MutationUpdateApplicantCertificationArgs = {
  certificationFields: ApplicantCertificationInput;
  id: Scalars['ID'];
};


export type MutationUpdateApplicantEducationArgs = {
  educationFields: EducationInput;
  id: Scalars['ID'];
};


export type MutationUpdateApplicantExperienceArgs = {
  experienceFields: ExperienceInput;
  id: Scalars['ID'];
};


export type MutationUpdateApplicantJobPreferencesArgs = {
  jobPreferences: JobPreferencesInput;
};


export type MutationUpdateApplicationStatusArgs = {
  id: Scalars['ID'];
  status: ApplicationStatus;
};


export type MutationUpdateCompanyArgs = {
  avatarFile?: Maybe<Scalars['Upload']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
  basicInfo?: Maybe<CompanyBasicInfoInput>;
  id: Scalars['ID'];
};


export type MutationUpdateIndustryArgs = {
  active?: Maybe<Scalars['Boolean']>;
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
};


export type MutationUpdateJobArgs = {
  id: Scalars['ID'];
  jobFields: JobFieldsInput;
};


export type MutationUpdateJobTemplateArgs = {
  id: Scalars['ID'];
  updateFields: JobTemplateFieldsInput;
};


export type MutationUpdateQuestionnaireAnswersArgs = {
  answers: Array<Maybe<QuestionnaireAnswerInput>>;
  id: Scalars['ID'];
};


export type MutationUpdateRecruiterArgs = {
  applicantRecruiterIntroInput: ApplicantRecruiterIntroInput;
};


export type MutationUpdateSeekingStatusArgs = {
  seeking: Scalars['Boolean'];
};


export type MutationVerifyRecruiterArgs = {
  id: Scalars['ID'];
};

/** A notification sent on the platform */
export type Notification = {
  __typename?: 'Notification';
  _id: Scalars['ObjectID'];
  createdAt?: Maybe<Scalars['DateTime']>;
  message?: Maybe<Scalars['String']>;
  read?: Maybe<Scalars['Boolean']>;
  receiver?: Maybe<Scalars['String']>;
  redirectLink?: Maybe<Scalars['String']>;
  sender?: Maybe<Scalars['String']>;
};

/** A group of reusable options */
export type OptionGroup = {
  __typename?: 'OptionGroup';
  _id: Scalars['ObjectID'];
  name: Scalars['String'];
  options: Array<Maybe<QuestionOption>>;
  withScores?: Maybe<Scalars['Boolean']>;
};

export type OptionGroupInput = {
  name: Scalars['String'];
  options: Array<QuestionOptionInput>;
};

/** A position on job template */
export type Position = {
  __typename?: 'Position';
  _id: Scalars['ObjectID'];
  industries?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  jobTemplate?: Maybe<JobTemplate>;
  name?: Maybe<Scalars['String']>;
};

/** Project details */
export type Project = {
  __typename?: 'Project';
  _id: Scalars['ObjectID'];
  description: Scalars['String'];
  link?: Maybe<Scalars['URL']>;
  name: Scalars['String'];
};

export type Query = {
  __typename?: 'Query';
  /** Get all active jobs. Only admin users can do this */
  activeJobs?: Maybe<Array<Job>>;
  /** Get a specific applicant user of the platform */
  applicant?: Maybe<Applicant>;
  /** Get applications of the applicant */
  applicantApplications?: Maybe<Array<Application>>;
  /** Get a specific job application */
  application?: Maybe<Application>;
  /** Get a specific certification */
  certification?: Maybe<Certification>;
  /** Get all certifications */
  certifications?: Maybe<Array<Certification>>;
  /** Get all companies on the platform */
  companies?: Maybe<Array<Maybe<Company>>>;
  /** Get a specific company on the platform */
  company?: Maybe<Company>;
  /** Get user feedback (paginated) */
  feedback?: Maybe<Array<Feedback>>;
  /** Get all industries */
  industries?: Maybe<Array<Industry>>;
  /** Get a specific industry */
  industry?: Maybe<Industry>;
  /** Get reported issues (paginated) */
  issues?: Maybe<Array<Issue>>;
  /** Get a specific job posting */
  job?: Maybe<Job>;
  /** Get a specific job template */
  jobTemplate?: Maybe<JobTemplate>;
  /** Get job template of a position. */
  jobTemplateByPosition?: Maybe<JobTemplate>;
  /** Get all job templates. Only admin users can do this. */
  jobTemplates?: Maybe<Array<JobTemplate>>;
  /** Get last user feedback */
  lastFeedback?: Maybe<Feedback>;
  /** Get all notifications of the current user (limited at 20) */
  notifications?: Maybe<Array<Notification>>;
  /** Get all option groups */
  optionGroups?: Maybe<Array<OptionGroup>>;
  /** Get a specific position */
  position?: Maybe<Position>;
  /** Get all position. Only admin users can do this. */
  positions?: Maybe<Array<Position>>;
  /** Get seeking applicants who pass "must have" requirements for a job (for admins) */
  qualifiedJobApplicants?: Maybe<Array<Applicant>>;
  /** Get user questionnaire result */
  questionnaireResult: QuestionnaireResult;
  /** Get user questionnaire result progress (% questions answered) */
  questionnaireResultProgress: Scalars['NonNegativeInt'];
  /** Get a specific variable */
  questionnaireVariable?: Maybe<QuestionnaireVariable>;
  /** Get all variables */
  questionnaireVariables?: Maybe<Array<QuestionnaireVariable>>;
  /** Get all questionnaires */
  questionnaires?: Maybe<Array<Questionnaire>>;
  /** Get all questions with variables */
  questionsWithVariables?: Maybe<Array<Question>>;
  /** Get a specific recruiter user on the platform */
  recruiter?: Maybe<Recruiter>;
  /** Get all job applications of a job posted by this current recruiter user */
  recruiterApplications?: Maybe<Array<Application>>;
  /** Get all job applications of all jobs of the given status posted by this current recruiter user */
  recruiterApplicationsByStatus?: Maybe<Array<Application>>;
  /** Get current recruiter's jobs */
  recruiterJobs?: Maybe<Array<Job>>;
  /** Get resolved issues on the platform. Admin users allowed only */
  resolvedIssues?: Maybe<Array<Issue>>;
  /** Get a specific skill */
  skill?: Maybe<Skill>;
  /** Get all skills */
  skills?: Maybe<Array<Skill>>;
  /** Get unresolved issues on the platform. Admin users allowed only */
  unresolvedIssues?: Maybe<Array<Issue>>;
  /** Get unverified recruiters on the platform. Admin users allowed only. */
  unverifiedRecruiters?: Maybe<Array<Recruiter>>;
};


export type QueryApplicantArgs = {
  id: Scalars['ID'];
};


export type QueryApplicationArgs = {
  id: Scalars['ID'];
};


export type QueryCertificationArgs = {
  id: Scalars['ID'];
};


export type QueryCertificationsArgs = {
  sortNameBy?: Maybe<SortOrder>;
};


export type QueryCompaniesArgs = {
  sortNameBy?: Maybe<SortOrder>;
};


export type QueryCompanyArgs = {
  id: Scalars['ID'];
};


export type QueryFeedbackArgs = {
  itemsPerPage: Scalars['PositiveInt'];
  page: Scalars['PositiveInt'];
};


export type QueryIndustriesArgs = {
  active?: Maybe<Scalars['Boolean']>;
};


export type QueryIndustryArgs = {
  id: Scalars['ID'];
};


export type QueryIssuesArgs = {
  itemsPerPage: Scalars['PositiveInt'];
  page: Scalars['PositiveInt'];
  resolved?: Maybe<Scalars['Boolean']>;
};


export type QueryJobArgs = {
  id: Scalars['ID'];
};


export type QueryJobTemplateArgs = {
  id: Scalars['ID'];
};


export type QueryJobTemplateByPositionArgs = {
  id: Scalars['ID'];
};


export type QueryNotificationsArgs = {
  receiver: Scalars['ID'];
};


export type QueryPositionArgs = {
  id: Scalars['ID'];
};


export type QueryPositionsArgs = {
  industry?: Maybe<Scalars['ObjectID']>;
};


export type QueryQualifiedJobApplicantsArgs = {
  jobId: Scalars['ID'];
};


export type QueryQuestionnaireVariableArgs = {
  id: Scalars['ID'];
};


export type QueryRecruiterArgs = {
  id: Scalars['ID'];
};


export type QueryRecruiterApplicationsArgs = {
  jobId: Scalars['ID'];
};


export type QueryRecruiterApplicationsByStatusArgs = {
  status: ApplicationStatus;
};


export type QuerySkillArgs = {
  id: Scalars['ID'];
};


export type QuerySkillsArgs = {
  sortNameBy?: Maybe<SortOrder>;
};

/** Question used in questionnaires */
export type Question = {
  __typename?: 'Question';
  _id: Scalars['ObjectID'];
  optionGroupId?: Maybe<Scalars['ObjectID']>;
  options: Array<QuestionOption>;
  singleVariableDetails?: Maybe<SingleVariableDetails>;
  title: Scalars['String'];
  twoVariablesDetails?: Maybe<TwoVariablesDetails>;
  type: QuestionType;
  userTarget: Role;
};

export type QuestionInput = {
  optionGroupId?: Maybe<Scalars['ObjectID']>;
  options?: Maybe<Array<QuestionOptionInput>>;
  singleVariableDetails?: Maybe<SingleVariableDetailsInput>;
  title: Scalars['String'];
  twoVariablesDetails?: Maybe<TwoVariablesDetailsInput>;
  type: QuestionType;
  userTarget: Role;
};

/** An option in a question */
export type QuestionOption = {
  __typename?: 'QuestionOption';
  _id: Scalars['ObjectID'];
  score?: Maybe<Scalars['Float']>;
  text: Scalars['String'];
};

export type QuestionOptionInput = {
  score?: Maybe<Scalars['Float']>;
  text: Scalars['String'];
};

/** Type of questionnaire question */
export enum QuestionType {
  CHECKBOX = 'CHECKBOX',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  SINGLE_VARIABLE = 'SINGLE_VARIABLE',
  TEXT_LONG = 'TEXT_LONG',
  TEXT_SHORT = 'TEXT_SHORT',
  TWO_VARIABLES = 'TWO_VARIABLES'
}

/** Questionnaire used to help the matching */
export type Questionnaire = {
  __typename?: 'Questionnaire';
  _id: Scalars['ObjectID'];
  industryId: Scalars['ObjectID'];
  industryName: Scalars['String'];
  nonVarQuestionsIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  singleVarConfigs?: Maybe<Array<Maybe<SingleVarConfig>>>;
  twoVarIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  twoVariables?: Maybe<Array<Maybe<QuestionnaireVariable>>>;
  userTarget: Role;
};

export type QuestionnaireAnswerInput = {
  optionId?: Maybe<Scalars['ObjectID']>;
  questionId: Scalars['ObjectID'];
};

export type QuestionnaireInput = {
  industryId: Scalars['ObjectID'];
  nonVarQuestionsIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  singleVarConfigs?: Maybe<Array<Maybe<SingleVarConfigInput>>>;
  twoVarIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  userTarget: Role;
};

/** User's questionnaire result object */
export type QuestionnaireResult = {
  __typename?: 'QuestionnaireResult';
  _id: Scalars['ObjectID'];
  answers: Array<Maybe<Answer>>;
  completed: Scalars['Boolean'];
  questionnaireId: Scalars['ObjectID'];
  uid: Scalars['String'];
};

/** A variable to be measured using questionnaire */
export type QuestionnaireVariable = {
  __typename?: 'QuestionnaireVariable';
  _id: Scalars['ObjectID'];
  name: Scalars['String'];
};

/** Recruiter user of the platform */
export type Recruiter = {
  __typename?: 'Recruiter';
  _id: Scalars['ID'];
  avatarURL?: Maybe<Scalars['URL']>;
  backgroundURL?: Maybe<Scalars['URL']>;
  company?: Maybe<Company>;
  companyId: Scalars['ObjectID'];
  firstName: Scalars['String'];
  headline?: Maybe<Scalars['String']>;
  industryId?: Maybe<Scalars['ObjectID']>;
  lastName: Scalars['String'];
  summary?: Maybe<Scalars['String']>;
  verified?: Maybe<Scalars['Boolean']>;
};

/** User role */
export enum Role {
  ADMIN = 'ADMIN',
  APPLICANT = 'APPLICANT',
  RECRUITER = 'RECRUITER'
}

/** Configuration object for single variables within questionnaire */
export type SingleVarConfig = {
  __typename?: 'SingleVarConfig';
  numQuestions?: Maybe<Scalars['PositiveInt']>;
  variable: QuestionnaireVariable;
  variableId: Scalars['ObjectID'];
};

export type SingleVarConfigInput = {
  numQuestions?: Maybe<Scalars['PositiveInt']>;
  variableId: Scalars['ObjectID'];
};

/** Details for `singleVariable` type questions */
export type SingleVariableDetails = {
  __typename?: 'SingleVariableDetails';
  variableId: Scalars['ObjectID'];
  variableName: Scalars['String'];
  variableResult: VariableResult;
};

export type SingleVariableDetailsInput = {
  variableId: Scalars['ObjectID'];
  variableResult: VariableResult;
};

/** Skills for job template */
export type Skill = {
  __typename?: 'Skill';
  _id: Scalars['ObjectID'];
  name: Scalars['String'];
};

export type SkillFieldsInput = {
  name: Scalars['String'];
};

/** Sort order for appropriate queries */
export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC'
}

export type Subscription = {
  __typename?: 'Subscription';
  /** Add a new notification for a specific user. */
  notificationAdded?: Maybe<Notification>;
};


export type SubscriptionNotificationAddedArgs = {
  receiver: Scalars['ID'];
};

/** Recruiter subscription plans */
export enum SubscriptionPlan {
  BASIC = 'BASIC',
  PREMIUM = 'PREMIUM'
}

/** Details for `twoVariables` type questions */
export type TwoVariablesDetails = {
  __typename?: 'TwoVariablesDetails';
  negativeVariableId: Scalars['ObjectID'];
  negativeVariableName: Scalars['String'];
  positiveVariableId: Scalars['ObjectID'];
  positiveVariableName: Scalars['String'];
};

export type TwoVariablesDetailsInput = {
  negativeVariableId: Scalars['ObjectID'];
  positiveVariableId: Scalars['ObjectID'];
};

/** Sign up fields to create a User */
export type UserSignUpInput = {
  email: Scalars['EmailAddress'];
  firstName: Scalars['String'];
  industry: Scalars['ObjectID'];
  lastName: Scalars['String'];
  password: Scalars['String'];
};

/** Variable result type */
export enum VariableResult {
  NEGATIVE = 'NEGATIVE',
  PLACEBO = 'PLACEBO',
  POSITIVE = 'POSITIVE'
}

export type ApplicantIntroFieldsFragment = { __typename?: 'Applicant', _id: string, firstName: string, lastName: string, summary?: Maybe<string>, avatarURL?: Maybe<string>, headline?: Maybe<string>, backgroundURL?: Maybe<string>, industryId?: Maybe<string> };

export type EducationFieldsFragment = { __typename?: 'Education', _id: string, institution: string, degree: EducationDegree, startDate: Date, endDate: Date, field?: Maybe<string>, grade?: Maybe<string>, description?: Maybe<string> };

export type ExperienceFieldsFragment = { __typename?: 'Experience', _id: string, position: string, employmentType?: Maybe<EmploymentType>, company: string, companyId?: Maybe<string>, companyName?: Maybe<string>, companyAvatarURL?: Maybe<string>, description?: Maybe<string>, startDate: Date, endDate?: Maybe<Date> };

export type ApplicantCertificationFieldsFragment = { __typename?: 'ApplicantCertification', _id: string, name?: Maybe<string>, issuingOrganization: string, issueDate?: Maybe<Date>, expirationDate?: Maybe<Date>, credentialID?: Maybe<string>, credentialURL?: Maybe<string> };

export type JobPreferencesFieldsFragment = { __typename?: 'JobPreferences', seeking?: Maybe<boolean>, jobTypes?: Maybe<Array<Maybe<EmploymentType>>>, positionsIds?: Maybe<Array<Maybe<string>>> };

export type ApplicantFieldsFragment = { __typename?: 'Applicant', resumeURL?: Maybe<string>, industryId?: Maybe<string>, skills?: Maybe<Array<string>>, _id: string, firstName: string, lastName: string, summary?: Maybe<string>, avatarURL?: Maybe<string>, headline?: Maybe<string>, backgroundURL?: Maybe<string>, jobPreferences?: Maybe<{ __typename?: 'JobPreferences', seeking?: Maybe<boolean>, jobTypes?: Maybe<Array<Maybe<EmploymentType>>>, positionsIds?: Maybe<Array<Maybe<string>>> }>, experience?: Maybe<Array<{ __typename?: 'Experience', _id: string, position: string, employmentType?: Maybe<EmploymentType>, company: string, companyId?: Maybe<string>, companyName?: Maybe<string>, companyAvatarURL?: Maybe<string>, description?: Maybe<string>, startDate: Date, endDate?: Maybe<Date> }>>, education?: Maybe<Array<{ __typename?: 'Education', _id: string, institution: string, degree: EducationDegree, startDate: Date, endDate: Date, field?: Maybe<string>, grade?: Maybe<string>, description?: Maybe<string> }>>, certifications?: Maybe<Array<{ __typename?: 'ApplicantCertification', _id: string, name?: Maybe<string>, issuingOrganization: string, issueDate?: Maybe<Date>, expirationDate?: Maybe<Date>, credentialID?: Maybe<string>, credentialURL?: Maybe<string> }>> };

export type CompanyFieldsFragment = { __typename?: 'Company', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, name?: Maybe<string>, overview?: Maybe<string>, headquarters?: Maybe<string>, locations?: Maybe<Array<Maybe<string>>>, website?: Maybe<string>, companySize?: Maybe<number>, industryId?: Maybe<string>, industryName?: Maybe<string> };

export type RecruiterFieldsFragment = { __typename?: 'Recruiter', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, firstName: string, lastName: string, summary?: Maybe<string>, headline?: Maybe<string>, companyId: string, industryId?: Maybe<string> };

export type NotificationFieldsFragment = { __typename?: 'Notification', _id: string, message?: Maybe<string>, read?: Maybe<boolean>, sender?: Maybe<string>, createdAt?: Maybe<Date>, redirectLink?: Maybe<string> };

export type JobBaseFieldsFragment = { __typename?: 'Job', _id: string, positionId: string, employmentType: EmploymentType, recruiterId: string, companyId: string, description: string, location: string, yearsOfExperience?: Maybe<any>, filterDeadline: Date, maxFilteredApplicants: any };

export type JobFieldsFragment = { __typename?: 'Job', skills?: Maybe<Array<Maybe<string>>>, certifications?: Maybe<Array<Maybe<string>>>, _id: string, positionId: string, employmentType: EmploymentType, recruiterId: string, companyId: string, description: string, location: string, yearsOfExperience?: Maybe<any>, filterDeadline: Date, maxFilteredApplicants: any };

export type FeedbackFieldsFragment = { __typename?: 'Feedback', _id: string, sender?: Maybe<string>, message?: Maybe<string>, rating?: Maybe<number> };

export type IssueFieldsFragment = { __typename?: 'Issue', _id: string, sender?: Maybe<string>, message?: Maybe<string> };

export type IndustryFieldsFragment = { __typename?: 'Industry', _id: string, name: string };

export type PositionFieldsFragment = { __typename?: 'Position', _id: string, name?: Maybe<string>, industries?: Maybe<Array<Maybe<string>>> };

export type SkillFieldsFragment = { __typename?: 'Skill', _id: string, name: string };

export type CertificationFieldsFragment = { __typename?: 'Certification', _id: string, name?: Maybe<string> };

export type JobTemplateFieldsFragment = { __typename?: 'JobTemplate', _id: string, positionId: string, description: string, certifications?: Maybe<Array<Maybe<string>>>, skills?: Maybe<Array<Maybe<string>>> };

export type QuestionOptionFieldsFragment = { __typename?: 'QuestionOption', _id: string, text: string };

export type QuestionnaireBaseAnswerFieldsFragment = { __typename?: 'Answer', optionId?: Maybe<string>, questionId: string };

export type QuestionnaireAnswerFieldsFragment = { __typename?: 'Answer', optionId?: Maybe<string>, questionId: string, question: { __typename?: 'Question', _id: string, title: string, type: QuestionType, optionGroupId?: Maybe<string>, options: Array<{ __typename?: 'QuestionOption', _id: string, text: string }> } };

export type QuestionnaireResultFieldsFragment = { __typename?: 'QuestionnaireResult', _id: string, questionnaireId: string, completed: boolean, answers: Array<Maybe<{ __typename?: 'Answer', optionId?: Maybe<string>, questionId: string, question: { __typename?: 'Question', _id: string, title: string, type: QuestionType, optionGroupId?: Maybe<string>, options: Array<{ __typename?: 'QuestionOption', _id: string, text: string }> } }>> };

export type ApplicantQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type ApplicantQuery = { __typename?: 'Query', applicant?: Maybe<{ __typename?: 'Applicant', resumeURL?: Maybe<string>, industryId?: Maybe<string>, skills?: Maybe<Array<string>>, _id: string, firstName: string, lastName: string, summary?: Maybe<string>, avatarURL?: Maybe<string>, headline?: Maybe<string>, backgroundURL?: Maybe<string>, jobPreferences?: Maybe<{ __typename?: 'JobPreferences', seeking?: Maybe<boolean>, jobTypes?: Maybe<Array<Maybe<EmploymentType>>>, positionsIds?: Maybe<Array<Maybe<string>>> }>, experience?: Maybe<Array<{ __typename?: 'Experience', _id: string, position: string, employmentType?: Maybe<EmploymentType>, company: string, companyId?: Maybe<string>, companyName?: Maybe<string>, companyAvatarURL?: Maybe<string>, description?: Maybe<string>, startDate: Date, endDate?: Maybe<Date> }>>, education?: Maybe<Array<{ __typename?: 'Education', _id: string, institution: string, degree: EducationDegree, startDate: Date, endDate: Date, field?: Maybe<string>, grade?: Maybe<string>, description?: Maybe<string> }>>, certifications?: Maybe<Array<{ __typename?: 'ApplicantCertification', _id: string, name?: Maybe<string>, issuingOrganization: string, issueDate?: Maybe<Date>, expirationDate?: Maybe<Date>, credentialID?: Maybe<string>, credentialURL?: Maybe<string> }>> }> };

export type SignUpApplicantMutationVariables = Exact<{
  signUpInput: UserSignUpInput;
}>;


export type SignUpApplicantMutation = { __typename?: 'Mutation', signUpApplicant?: Maybe<{ __typename?: 'Applicant', _id: string, firstName: string, lastName: string, summary?: Maybe<string>, avatarURL?: Maybe<string>, headline?: Maybe<string>, backgroundURL?: Maybe<string>, industryId?: Maybe<string> }> };

export type CreateApplicantProfileMutationVariables = Exact<{
  uid: Scalars['String'];
}>;


export type CreateApplicantProfileMutation = { __typename?: 'Mutation', createApplicantProfile?: Maybe<{ __typename?: 'Applicant', _id: string, firstName: string, lastName: string, summary?: Maybe<string>, avatarURL?: Maybe<string>, headline?: Maybe<string>, backgroundURL?: Maybe<string>, industryId?: Maybe<string> }> };

export type UpdateApplicantIntroMutationVariables = Exact<{
  applicantRecruiterIntroInput: ApplicantRecruiterIntroInput;
}>;


export type UpdateApplicantIntroMutation = { __typename?: 'Mutation', updateApplicant?: Maybe<{ __typename?: 'Applicant', _id: string, firstName: string, lastName: string, summary?: Maybe<string>, avatarURL?: Maybe<string>, headline?: Maybe<string>, backgroundURL?: Maybe<string>, industryId?: Maybe<string> }> };

export type UpdateApplicantJobPreferencesMutationVariables = Exact<{
  jobPreferences: JobPreferencesInput;
}>;


export type UpdateApplicantJobPreferencesMutation = { __typename?: 'Mutation', updateApplicantJobPreferences?: Maybe<{ __typename?: 'Applicant', _id: string, jobPreferences?: Maybe<{ __typename?: 'JobPreferences', seeking?: Maybe<boolean>, jobTypes?: Maybe<Array<Maybe<EmploymentType>>>, positionsIds?: Maybe<Array<Maybe<string>>> }> }> };

export type UpdateApplicantResumeMutationVariables = Exact<{
  resumeFile: Scalars['Upload'];
}>;


export type UpdateApplicantResumeMutation = { __typename?: 'Mutation', updateApplicant?: Maybe<{ __typename?: 'Applicant', _id: string, resumeURL?: Maybe<string> }> };

export type AddApplicantExperienceMutationVariables = Exact<{
  experienceFields: ExperienceInput;
}>;


export type AddApplicantExperienceMutation = { __typename?: 'Mutation', addApplicantExperience?: Maybe<{ __typename?: 'Experience', _id: string, position: string, employmentType?: Maybe<EmploymentType>, company: string, companyId?: Maybe<string>, companyName?: Maybe<string>, companyAvatarURL?: Maybe<string>, description?: Maybe<string>, startDate: Date, endDate?: Maybe<Date> }> };

export type UpdateApplicantExperienceMutationVariables = Exact<{
  id: Scalars['ID'];
  experienceFields: ExperienceInput;
}>;


export type UpdateApplicantExperienceMutation = { __typename?: 'Mutation', updateApplicantExperience?: Maybe<{ __typename?: 'Experience', _id: string, position: string, employmentType?: Maybe<EmploymentType>, company: string, companyId?: Maybe<string>, companyName?: Maybe<string>, companyAvatarURL?: Maybe<string>, description?: Maybe<string>, startDate: Date, endDate?: Maybe<Date> }> };

export type DeleteApplicantExperienceMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteApplicantExperienceMutation = { __typename?: 'Mutation', deleteApplicantExperience?: Maybe<{ __typename?: 'Experience', _id: string, position: string, employmentType?: Maybe<EmploymentType>, company: string, companyId?: Maybe<string>, companyName?: Maybe<string>, companyAvatarURL?: Maybe<string>, description?: Maybe<string>, startDate: Date, endDate?: Maybe<Date> }> };

export type AddApplicantEducationMutationVariables = Exact<{
  educationFields: EducationInput;
}>;


export type AddApplicantEducationMutation = { __typename?: 'Mutation', addApplicantEducation?: Maybe<{ __typename?: 'Education', _id: string, institution: string, degree: EducationDegree, startDate: Date, endDate: Date, field?: Maybe<string>, grade?: Maybe<string>, description?: Maybe<string> }> };

export type UpdateApplicantEducationMutationVariables = Exact<{
  id: Scalars['ID'];
  educationFields: EducationInput;
}>;


export type UpdateApplicantEducationMutation = { __typename?: 'Mutation', updateApplicantEducation?: Maybe<{ __typename?: 'Education', _id: string, institution: string, degree: EducationDegree, startDate: Date, endDate: Date, field?: Maybe<string>, grade?: Maybe<string>, description?: Maybe<string> }> };

export type DeleteApplicantEducationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteApplicantEducationMutation = { __typename?: 'Mutation', deleteApplicantEducation?: Maybe<{ __typename?: 'Education', _id: string, institution: string, degree: EducationDegree, startDate: Date, endDate: Date, field?: Maybe<string>, grade?: Maybe<string>, description?: Maybe<string> }> };

export type AddApplicantCertificationMutationVariables = Exact<{
  _id: Scalars['ObjectID'];
  certificationFields: ApplicantCertificationInput;
}>;


export type AddApplicantCertificationMutation = { __typename?: 'Mutation', addApplicantCertification?: Maybe<{ __typename?: 'ApplicantCertification', _id: string, name?: Maybe<string>, issuingOrganization: string, issueDate?: Maybe<Date>, expirationDate?: Maybe<Date>, credentialID?: Maybe<string>, credentialURL?: Maybe<string> }> };

export type UpdateApplicantCertificationMutationVariables = Exact<{
  id: Scalars['ID'];
  certificationFields: ApplicantCertificationInput;
}>;


export type UpdateApplicantCertificationMutation = { __typename?: 'Mutation', updateApplicantCertification?: Maybe<{ __typename?: 'ApplicantCertification', _id: string, name?: Maybe<string>, issuingOrganization: string, issueDate?: Maybe<Date>, expirationDate?: Maybe<Date>, credentialID?: Maybe<string>, credentialURL?: Maybe<string> }> };

export type DeleteApplicantCertificationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteApplicantCertificationMutation = { __typename?: 'Mutation', deleteApplicantCertification?: Maybe<{ __typename?: 'ApplicantCertification', _id: string, name?: Maybe<string>, issuingOrganization: string, issueDate?: Maybe<Date>, expirationDate?: Maybe<Date>, credentialID?: Maybe<string>, credentialURL?: Maybe<string> }> };

export type UpdateApplicantSkillsMutationVariables = Exact<{
  skills?: Maybe<Array<Scalars['ObjectID']> | Scalars['ObjectID']>;
}>;


export type UpdateApplicantSkillsMutation = { __typename?: 'Mutation', updateApplicant?: Maybe<{ __typename?: 'Applicant', _id: string, skills?: Maybe<Array<string>> }> };

export type ApplicantApplicationsQueryVariables = Exact<{ [key: string]: never; }>;


export type ApplicantApplicationsQuery = { __typename?: 'Query', applicantApplications?: Maybe<Array<{ __typename?: 'Application', _id: string, status?: Maybe<ApplicationStatus>, job?: Maybe<{ __typename?: 'Job', _id: string, positionId: string, employmentType: EmploymentType, recruiterId: string, companyId: string, description: string, location: string, yearsOfExperience?: Maybe<any>, filterDeadline: Date, maxFilteredApplicants: any, company?: Maybe<{ __typename?: 'Company', _id: string, name?: Maybe<string>, avatarURL?: Maybe<string> }> }> }>> };

export type RecruiterApplicationsQueryVariables = Exact<{
  jobId: Scalars['ID'];
}>;


export type RecruiterApplicationsQuery = { __typename?: 'Query', recruiterApplications?: Maybe<Array<{ __typename?: 'Application', _id: string, status?: Maybe<ApplicationStatus>, applicant?: Maybe<{ __typename?: 'Applicant', _id: string, avatarURL?: Maybe<string>, firstName: string, lastName: string }> }>> };

export type RecruiterApplicationsByStatusQueryVariables = Exact<{
  status: ApplicationStatus;
}>;


export type RecruiterApplicationsByStatusQuery = { __typename?: 'Query', recruiterApplicationsByStatus?: Maybe<Array<{ __typename?: 'Application', _id: string, status?: Maybe<ApplicationStatus>, applicant?: Maybe<{ __typename?: 'Applicant', _id: string, avatarURL?: Maybe<string>, firstName: string, lastName: string }>, job?: Maybe<{ __typename?: 'Job', _id: string, positionId: string, employmentType: EmploymentType, recruiterId: string, companyId: string, description: string, location: string, yearsOfExperience?: Maybe<any>, filterDeadline: Date, maxFilteredApplicants: any }> }>> };

export type SendApplicationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type SendApplicationMutation = { __typename?: 'Mutation', sendApplication?: Maybe<{ __typename?: 'Application', _id: string, status?: Maybe<ApplicationStatus> }> };

export type RemoveApplicationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RemoveApplicationMutation = { __typename?: 'Mutation', removeApplication?: Maybe<{ __typename?: 'Application', _id: string }> };

export type UpdateApplicationStatusMutationVariables = Exact<{
  id: Scalars['ID'];
  status: ApplicationStatus;
}>;


export type UpdateApplicationStatusMutation = { __typename?: 'Mutation', updateApplicationStatus?: Maybe<{ __typename?: 'Application', _id: string }> };

export type SelectForInterviewMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type SelectForInterviewMutation = { __typename?: 'Mutation', updateApplicationStatus?: Maybe<{ __typename?: 'Application', _id: string }> };

export type HireApplicantMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type HireApplicantMutation = { __typename?: 'Mutation', updateApplicationStatus?: Maybe<{ __typename?: 'Application', _id: string }> };

export type CertificationsQueryVariables = Exact<{ [key: string]: never; }>;


export type CertificationsQuery = { __typename?: 'Query', certifications?: Maybe<Array<{ __typename?: 'Certification', _id: string, name?: Maybe<string> }>> };

export type CompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type CompanyQuery = { __typename?: 'Query', company?: Maybe<{ __typename?: 'Company', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, name?: Maybe<string>, overview?: Maybe<string>, headquarters?: Maybe<string>, locations?: Maybe<Array<Maybe<string>>>, website?: Maybe<string>, companySize?: Maybe<number>, industryId?: Maybe<string>, industryName?: Maybe<string> }> };

export type AutocompleteCompaniesQueryVariables = Exact<{ [key: string]: never; }>;


export type AutocompleteCompaniesQuery = { __typename?: 'Query', companies?: Maybe<Array<Maybe<{ __typename?: 'Company', _id: string, name?: Maybe<string>, avatarURL?: Maybe<string> }>>> };

export type UpdateCompanyMutationVariables = Exact<{
  id: Scalars['ID'];
  avatarFile?: Maybe<Scalars['Upload']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
  basicInfo?: Maybe<CompanyBasicInfoInput>;
}>;


export type UpdateCompanyMutation = { __typename?: 'Mutation', updateCompany?: Maybe<{ __typename?: 'Company', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, name?: Maybe<string>, overview?: Maybe<string>, headquarters?: Maybe<string>, locations?: Maybe<Array<Maybe<string>>>, website?: Maybe<string>, companySize?: Maybe<number>, industryId?: Maybe<string>, industryName?: Maybe<string> }> };

export type LastFeedbackQueryVariables = Exact<{ [key: string]: never; }>;


export type LastFeedbackQuery = { __typename?: 'Query', lastFeedback?: Maybe<{ __typename?: 'Feedback', createdAt?: Maybe<Date> }> };

export type CreateFeedbackMutationVariables = Exact<{
  message: Scalars['String'];
  rating: Scalars['PositiveInt'];
}>;


export type CreateFeedbackMutation = { __typename?: 'Mutation', createFeedback?: Maybe<{ __typename?: 'Feedback', _id: string, sender?: Maybe<string>, message?: Maybe<string>, rating?: Maybe<number> }> };

export type IndustriesQueryVariables = Exact<{ [key: string]: never; }>;


export type IndustriesQuery = { __typename?: 'Query', industries?: Maybe<Array<{ __typename?: 'Industry', _id: string, name: string }>> };

export type CreateIssueMutationVariables = Exact<{
  message: Scalars['String'];
}>;


export type CreateIssueMutation = { __typename?: 'Mutation', createIssue: { __typename?: 'Issue', _id: string, sender?: Maybe<string>, message?: Maybe<string> } };

export type JobBasicQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobBasicQuery = { __typename?: 'Query', job?: Maybe<{ __typename?: 'Job', _id: string, positionId: string, location: string }> };

export type JobWithCompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobWithCompanyQuery = { __typename?: 'Query', job?: Maybe<{ __typename?: 'Job', recruiterId: string, skills?: Maybe<Array<Maybe<string>>>, certifications?: Maybe<Array<Maybe<string>>>, _id: string, positionId: string, employmentType: EmploymentType, companyId: string, description: string, location: string, yearsOfExperience?: Maybe<any>, filterDeadline: Date, maxFilteredApplicants: any, company?: Maybe<{ __typename?: 'Company', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, name?: Maybe<string> }> }> };

export type CreateJobMutationVariables = Exact<{
  jobFields: JobFieldsInput;
}>;


export type CreateJobMutation = { __typename?: 'Mutation', createJob?: Maybe<{ __typename?: 'Job', skills?: Maybe<Array<Maybe<string>>>, certifications?: Maybe<Array<Maybe<string>>>, _id: string, positionId: string, employmentType: EmploymentType, recruiterId: string, companyId: string, description: string, location: string, yearsOfExperience?: Maybe<any>, filterDeadline: Date, maxFilteredApplicants: any }> };

export type RecruiterJobsQueryVariables = Exact<{ [key: string]: never; }>;


export type RecruiterJobsQuery = { __typename?: 'Query', recruiterJobs?: Maybe<Array<{ __typename?: 'Job', skills?: Maybe<Array<Maybe<string>>>, certifications?: Maybe<Array<Maybe<string>>>, _id: string, positionId: string, employmentType: EmploymentType, recruiterId: string, companyId: string, description: string, location: string, yearsOfExperience?: Maybe<any>, filterDeadline: Date, maxFilteredApplicants: any }>> };

export type JobTemplateByPositionQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobTemplateByPositionQuery = { __typename?: 'Query', jobTemplateByPosition?: Maybe<{ __typename?: 'JobTemplate', _id: string, positionId: string, description: string, certifications?: Maybe<Array<Maybe<string>>>, skills?: Maybe<Array<Maybe<string>>> }> };

export type NotificationsQueryVariables = Exact<{
  receiver: Scalars['ID'];
}>;


export type NotificationsQuery = { __typename?: 'Query', notifications?: Maybe<Array<{ __typename?: 'Notification', _id: string, message?: Maybe<string>, read?: Maybe<boolean>, sender?: Maybe<string>, createdAt?: Maybe<Date>, redirectLink?: Maybe<string> }>> };

export type ReadNotificationsMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type ReadNotificationsMutation = { __typename?: 'Mutation', readNotification: { __typename?: 'Notification', _id: string, read?: Maybe<boolean> } };

export type SubscribeNotificationsSubscriptionVariables = Exact<{
  receiver: Scalars['ID'];
}>;


export type SubscribeNotificationsSubscription = { __typename?: 'Subscription', notificationAdded?: Maybe<{ __typename?: 'Notification', _id: string, message?: Maybe<string>, read?: Maybe<boolean>, sender?: Maybe<string>, createdAt?: Maybe<Date>, redirectLink?: Maybe<string> }> };

export type CreatePaymentCheckoutSessionMutationVariables = Exact<{
  quantity?: Maybe<Scalars['PositiveInt']>;
}>;


export type CreatePaymentCheckoutSessionMutation = { __typename?: 'Mutation', createPaymentCheckoutSession: string };

export type CreateSubscriptionCheckoutSessionMutationVariables = Exact<{
  plan: SubscriptionPlan;
}>;


export type CreateSubscriptionCheckoutSessionMutation = { __typename?: 'Mutation', createSubscriptionCheckoutSession: string };

export type ProcessSuccessfulCheckoutSessionMutationVariables = Exact<{
  sessionId: Scalars['ID'];
}>;


export type ProcessSuccessfulCheckoutSessionMutation = { __typename?: 'Mutation', processSuccessfulCheckoutSession: string };

export type CreateBillingPortalSessionMutationVariables = Exact<{ [key: string]: never; }>;


export type CreateBillingPortalSessionMutation = { __typename?: 'Mutation', createBillingPortalSession: string };

export type PositionsQueryVariables = Exact<{
  industry?: Maybe<Scalars['ObjectID']>;
}>;


export type PositionsQuery = { __typename?: 'Query', positions?: Maybe<Array<{ __typename?: 'Position', _id: string, name?: Maybe<string>, industries?: Maybe<Array<Maybe<string>>> }>> };

export type QuestionnaireResultQueryVariables = Exact<{ [key: string]: never; }>;


export type QuestionnaireResultQuery = { __typename?: 'Query', questionnaireResult: { __typename?: 'QuestionnaireResult', _id: string, questionnaireId: string, completed: boolean, answers: Array<Maybe<{ __typename?: 'Answer', optionId?: Maybe<string>, questionId: string, question: { __typename?: 'Question', _id: string, title: string, type: QuestionType, optionGroupId?: Maybe<string>, options: Array<{ __typename?: 'QuestionOption', _id: string, text: string }> } }>> } };

export type QuestionnaireResultProgressQueryVariables = Exact<{ [key: string]: never; }>;


export type QuestionnaireResultProgressQuery = { __typename?: 'Query', questionnaireResultProgress: any };

export type UpdateQuestionnaireAnswersMutationVariables = Exact<{
  id: Scalars['ID'];
  answers: Array<Maybe<QuestionnaireAnswerInput>> | Maybe<QuestionnaireAnswerInput>;
}>;


export type UpdateQuestionnaireAnswersMutation = { __typename?: 'Mutation', updateQuestionnaireAnswers?: Maybe<{ __typename?: 'QuestionnaireResult', _id: string, answers: Array<Maybe<{ __typename?: 'Answer', optionId?: Maybe<string>, questionId: string }>> }> };

export type RecruiterWithCompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RecruiterWithCompanyQuery = { __typename?: 'Query', recruiter?: Maybe<{ __typename?: 'Recruiter', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, firstName: string, lastName: string, summary?: Maybe<string>, headline?: Maybe<string>, companyId: string, industryId?: Maybe<string>, company?: Maybe<{ __typename?: 'Company', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, name?: Maybe<string>, overview?: Maybe<string>, headquarters?: Maybe<string>, locations?: Maybe<Array<Maybe<string>>>, website?: Maybe<string>, companySize?: Maybe<number>, industryId?: Maybe<string>, industryName?: Maybe<string> }> }> };

export type RecruiterWithoutCompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RecruiterWithoutCompanyQuery = { __typename?: 'Query', recruiter?: Maybe<{ __typename?: 'Recruiter', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, firstName: string, lastName: string, summary?: Maybe<string>, headline?: Maybe<string>, companyId: string, industryId?: Maybe<string> }> };

export type SignUpRecruiterMutationVariables = Exact<{
  userInput: UserSignUpInput;
  companyInput: CompanySignUpInput;
}>;


export type SignUpRecruiterMutation = { __typename?: 'Mutation', signUpRecruiter?: Maybe<{ __typename?: 'Recruiter', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, firstName: string, lastName: string, summary?: Maybe<string>, headline?: Maybe<string>, companyId: string, industryId?: Maybe<string> }> };

export type UpdateRecruiterMutationVariables = Exact<{
  applicantRecruiterIntroInput: ApplicantRecruiterIntroInput;
}>;


export type UpdateRecruiterMutation = { __typename?: 'Mutation', updateRecruiter?: Maybe<{ __typename?: 'Recruiter', _id: string, avatarURL?: Maybe<string>, backgroundURL?: Maybe<string>, firstName: string, lastName: string, summary?: Maybe<string>, headline?: Maybe<string>, companyId: string, industryId?: Maybe<string> }> };

export type SkillsQueryVariables = Exact<{ [key: string]: never; }>;


export type SkillsQuery = { __typename?: 'Query', skills?: Maybe<Array<{ __typename?: 'Skill', _id: string, name: string }>> };

export const ApplicantIntroFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ApplicantIntroFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Applicant"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}}]}}]} as unknown as DocumentNode<ApplicantIntroFieldsFragment, unknown>;
export const JobPreferencesFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobPreferencesFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"JobPreferences"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seeking"}},{"kind":"Field","name":{"kind":"Name","value":"jobTypes"}},{"kind":"Field","name":{"kind":"Name","value":"positionsIds"}}]}}]} as unknown as DocumentNode<JobPreferencesFieldsFragment, unknown>;
export const ExperienceFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExperienceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Experience"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"employmentType"}},{"kind":"Field","name":{"kind":"Name","value":"company"}},{"kind":"Field","name":{"kind":"Name","value":"companyId"}},{"kind":"Field","name":{"kind":"Name","value":"companyName"}},{"kind":"Field","name":{"kind":"Name","value":"companyAvatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"endDate"}}]}}]} as unknown as DocumentNode<ExperienceFieldsFragment, unknown>;
export const EducationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EducationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Education"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"institution"}},{"kind":"Field","name":{"kind":"Name","value":"degree"}},{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"endDate"}},{"kind":"Field","name":{"kind":"Name","value":"field"}},{"kind":"Field","name":{"kind":"Name","value":"grade"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<EducationFieldsFragment, unknown>;
export const ApplicantCertificationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ApplicantCertificationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicantCertification"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"issuingOrganization"}},{"kind":"Field","name":{"kind":"Name","value":"issueDate"}},{"kind":"Field","name":{"kind":"Name","value":"expirationDate"}},{"kind":"Field","name":{"kind":"Name","value":"credentialID"}},{"kind":"Field","name":{"kind":"Name","value":"credentialURL"}}]}}]} as unknown as DocumentNode<ApplicantCertificationFieldsFragment, unknown>;
export const ApplicantFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ApplicantFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Applicant"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantIntroFields"}},{"kind":"Field","name":{"kind":"Name","value":"resumeURL"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}},{"kind":"Field","name":{"kind":"Name","value":"jobPreferences"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobPreferencesFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"experience"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExperienceFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"education"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"EducationFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"certifications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantCertificationFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"skills"}}]}},...ApplicantIntroFieldsFragmentDoc.definitions,...JobPreferencesFieldsFragmentDoc.definitions,...ExperienceFieldsFragmentDoc.definitions,...EducationFieldsFragmentDoc.definitions,...ApplicantCertificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<ApplicantFieldsFragment, unknown>;
export const CompanyFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CompanyFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Company"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"overview"}},{"kind":"Field","name":{"kind":"Name","value":"headquarters"}},{"kind":"Field","name":{"kind":"Name","value":"locations"}},{"kind":"Field","name":{"kind":"Name","value":"website"}},{"kind":"Field","name":{"kind":"Name","value":"companySize"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}},{"kind":"Field","name":{"kind":"Name","value":"industryName"}}]}}]} as unknown as DocumentNode<CompanyFieldsFragment, unknown>;
export const RecruiterFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RecruiterFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Recruiter"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"companyId"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}}]}}]} as unknown as DocumentNode<RecruiterFieldsFragment, unknown>;
export const NotificationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"NotificationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Notification"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"read"}},{"kind":"Field","name":{"kind":"Name","value":"sender"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"redirectLink"}}]}}]} as unknown as DocumentNode<NotificationFieldsFragment, unknown>;
export const JobBaseFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobBaseFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Job"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"positionId"}},{"kind":"Field","name":{"kind":"Name","value":"employmentType"}},{"kind":"Field","name":{"kind":"Name","value":"recruiterId"}},{"kind":"Field","name":{"kind":"Name","value":"companyId"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"location"}},{"kind":"Field","name":{"kind":"Name","value":"yearsOfExperience"}},{"kind":"Field","name":{"kind":"Name","value":"filterDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"maxFilteredApplicants"}}]}}]} as unknown as DocumentNode<JobBaseFieldsFragment, unknown>;
export const JobFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Job"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobBaseFields"}},{"kind":"Field","name":{"kind":"Name","value":"skills"}},{"kind":"Field","name":{"kind":"Name","value":"certifications"}}]}},...JobBaseFieldsFragmentDoc.definitions]} as unknown as DocumentNode<JobFieldsFragment, unknown>;
export const FeedbackFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FeedbackFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Feedback"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"sender"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"rating"}}]}}]} as unknown as DocumentNode<FeedbackFieldsFragment, unknown>;
export const IssueFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"IssueFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Issue"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"sender"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]} as unknown as DocumentNode<IssueFieldsFragment, unknown>;
export const IndustryFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"IndustryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Industry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]} as unknown as DocumentNode<IndustryFieldsFragment, unknown>;
export const PositionFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PositionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Position"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"industries"}}]}}]} as unknown as DocumentNode<PositionFieldsFragment, unknown>;
export const SkillFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SkillFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Skill"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]} as unknown as DocumentNode<SkillFieldsFragment, unknown>;
export const CertificationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CertificationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Certification"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]} as unknown as DocumentNode<CertificationFieldsFragment, unknown>;
export const JobTemplateFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobTemplateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"JobTemplate"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"positionId"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"certifications"}},{"kind":"Field","name":{"kind":"Name","value":"skills"}}]}}]} as unknown as DocumentNode<JobTemplateFieldsFragment, unknown>;
export const QuestionnaireBaseAnswerFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuestionnaireBaseAnswerFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Answer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"optionId"}},{"kind":"Field","name":{"kind":"Name","value":"questionId"}}]}}]} as unknown as DocumentNode<QuestionnaireBaseAnswerFieldsFragment, unknown>;
export const QuestionOptionFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuestionOptionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuestionOption"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"text"}}]}}]} as unknown as DocumentNode<QuestionOptionFieldsFragment, unknown>;
export const QuestionnaireAnswerFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuestionnaireAnswerFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Answer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuestionnaireBaseAnswerFields"}},{"kind":"Field","name":{"kind":"Name","value":"question"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"optionGroupId"}},{"kind":"Field","name":{"kind":"Name","value":"options"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuestionOptionFields"}}]}}]}}]}},...QuestionnaireBaseAnswerFieldsFragmentDoc.definitions,...QuestionOptionFieldsFragmentDoc.definitions]} as unknown as DocumentNode<QuestionnaireAnswerFieldsFragment, unknown>;
export const QuestionnaireResultFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuestionnaireResultFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuestionnaireResult"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"questionnaireId"}},{"kind":"Field","name":{"kind":"Name","value":"completed"}},{"kind":"Field","name":{"kind":"Name","value":"answers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuestionnaireAnswerFields"}}]}}]}},...QuestionnaireAnswerFieldsFragmentDoc.definitions]} as unknown as DocumentNode<QuestionnaireResultFieldsFragment, unknown>;
export const ApplicantDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Applicant"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"applicant"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantFields"}}]}}]}},...ApplicantFieldsFragmentDoc.definitions]} as unknown as DocumentNode<ApplicantQuery, ApplicantQueryVariables>;
export const SignUpApplicantDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SignUpApplicant"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"signUpInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UserSignUpInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"signUpApplicant"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"signUpInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"signUpInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantIntroFields"}}]}}]}},...ApplicantIntroFieldsFragmentDoc.definitions]} as unknown as DocumentNode<SignUpApplicantMutation, SignUpApplicantMutationVariables>;
export const CreateApplicantProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateApplicantProfile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uid"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createApplicantProfile"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"uid"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uid"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantIntroFields"}}]}}]}},...ApplicantIntroFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CreateApplicantProfileMutation, CreateApplicantProfileMutationVariables>;
export const UpdateApplicantIntroDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicantIntro"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"applicantRecruiterIntroInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicantRecruiterIntroInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicant"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"applicantRecruiterIntroInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"applicantRecruiterIntroInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantIntroFields"}}]}}]}},...ApplicantIntroFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateApplicantIntroMutation, UpdateApplicantIntroMutationVariables>;
export const UpdateApplicantJobPreferencesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicantJobPreferences"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"jobPreferences"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"JobPreferencesInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicantJobPreferences"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"jobPreferences"},"value":{"kind":"Variable","name":{"kind":"Name","value":"jobPreferences"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"jobPreferences"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobPreferencesFields"}}]}}]}}]}},...JobPreferencesFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateApplicantJobPreferencesMutation, UpdateApplicantJobPreferencesMutationVariables>;
export const UpdateApplicantResumeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicantResume"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"resumeFile"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicant"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"resumeFile"},"value":{"kind":"Variable","name":{"kind":"Name","value":"resumeFile"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"resumeURL"}}]}}]}}]} as unknown as DocumentNode<UpdateApplicantResumeMutation, UpdateApplicantResumeMutationVariables>;
export const AddApplicantExperienceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddApplicantExperience"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"experienceFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ExperienceInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addApplicantExperience"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"experienceFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"experienceFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExperienceFields"}}]}}]}},...ExperienceFieldsFragmentDoc.definitions]} as unknown as DocumentNode<AddApplicantExperienceMutation, AddApplicantExperienceMutationVariables>;
export const UpdateApplicantExperienceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicantExperience"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"experienceFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ExperienceInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicantExperience"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"experienceFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"experienceFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExperienceFields"}}]}}]}},...ExperienceFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateApplicantExperienceMutation, UpdateApplicantExperienceMutationVariables>;
export const DeleteApplicantExperienceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteApplicantExperience"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteApplicantExperience"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExperienceFields"}}]}}]}},...ExperienceFieldsFragmentDoc.definitions]} as unknown as DocumentNode<DeleteApplicantExperienceMutation, DeleteApplicantExperienceMutationVariables>;
export const AddApplicantEducationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddApplicantEducation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"educationFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"EducationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addApplicantEducation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"educationFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"educationFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"EducationFields"}}]}}]}},...EducationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<AddApplicantEducationMutation, AddApplicantEducationMutationVariables>;
export const UpdateApplicantEducationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicantEducation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"educationFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"EducationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicantEducation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"educationFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"educationFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"EducationFields"}}]}}]}},...EducationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateApplicantEducationMutation, UpdateApplicantEducationMutationVariables>;
export const DeleteApplicantEducationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteApplicantEducation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteApplicantEducation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"EducationFields"}}]}}]}},...EducationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<DeleteApplicantEducationMutation, DeleteApplicantEducationMutationVariables>;
export const AddApplicantCertificationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddApplicantCertification"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"_id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"certificationFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicantCertificationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addApplicantCertification"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"_id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"_id"}}},{"kind":"Argument","name":{"kind":"Name","value":"certificationFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"certificationFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantCertificationFields"}}]}}]}},...ApplicantCertificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<AddApplicantCertificationMutation, AddApplicantCertificationMutationVariables>;
export const UpdateApplicantCertificationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicantCertification"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"certificationFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicantCertificationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicantCertification"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"certificationFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"certificationFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantCertificationFields"}}]}}]}},...ApplicantCertificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateApplicantCertificationMutation, UpdateApplicantCertificationMutationVariables>;
export const DeleteApplicantCertificationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteApplicantCertification"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteApplicantCertification"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantCertificationFields"}}]}}]}},...ApplicantCertificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<DeleteApplicantCertificationMutation, DeleteApplicantCertificationMutationVariables>;
export const UpdateApplicantSkillsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicantSkills"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"skills"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicant"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"skills"},"value":{"kind":"Variable","name":{"kind":"Name","value":"skills"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"skills"}}]}}]}}]} as unknown as DocumentNode<UpdateApplicantSkillsMutation, UpdateApplicantSkillsMutationVariables>;
export const ApplicantApplicationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ApplicantApplications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"applicantApplications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"job"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobBaseFields"}},{"kind":"Field","name":{"kind":"Name","value":"company"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}}]}}]}}]}}]}},...JobBaseFieldsFragmentDoc.definitions]} as unknown as DocumentNode<ApplicantApplicationsQuery, ApplicantApplicationsQueryVariables>;
export const RecruiterApplicationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterApplications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"jobId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiterApplications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"jobId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"jobId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"applicant"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}}]}}]}}]} as unknown as DocumentNode<RecruiterApplicationsQuery, RecruiterApplicationsQueryVariables>;
export const RecruiterApplicationsByStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterApplicationsByStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicationStatus"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiterApplicationsByStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"applicant"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"job"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobBaseFields"}}]}}]}}]}},...JobBaseFieldsFragmentDoc.definitions]} as unknown as DocumentNode<RecruiterApplicationsByStatusQuery, RecruiterApplicationsByStatusQueryVariables>;
export const SendApplicationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendApplication"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendApplication"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}}]}}]} as unknown as DocumentNode<SendApplicationMutation, SendApplicationMutationVariables>;
export const RemoveApplicationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveApplication"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeApplication"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<RemoveApplicationMutation, RemoveApplicationMutationVariables>;
export const UpdateApplicationStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateApplicationStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicationStatus"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicationStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<UpdateApplicationStatusMutation, UpdateApplicationStatusMutationVariables>;
export const SelectForInterviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SelectForInterview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicationStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"EnumValue","value":"SELECTED_FOR_INTERVIEW"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<SelectForInterviewMutation, SelectForInterviewMutationVariables>;
export const HireApplicantDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"HireApplicant"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateApplicationStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"EnumValue","value":"HIRED"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<HireApplicantMutation, HireApplicantMutationVariables>;
export const CertificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Certifications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"certifications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"sortNameBy"},"value":{"kind":"EnumValue","value":"ASC"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<CertificationsQuery, CertificationsQueryVariables>;
export const CompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Company"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"company"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CompanyFields"}}]}}]}},...CompanyFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CompanyQuery, CompanyQueryVariables>;
export const AutocompleteCompaniesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AutocompleteCompanies"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"companies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"sortNameBy"},"value":{"kind":"EnumValue","value":"ASC"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}}]}}]}}]} as unknown as DocumentNode<AutocompleteCompaniesQuery, AutocompleteCompaniesQueryVariables>;
export const UpdateCompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateCompany"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"avatarFile"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"backgroundFile"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"basicInfo"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"CompanyBasicInfoInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateCompany"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"avatarFile"},"value":{"kind":"Variable","name":{"kind":"Name","value":"avatarFile"}}},{"kind":"Argument","name":{"kind":"Name","value":"backgroundFile"},"value":{"kind":"Variable","name":{"kind":"Name","value":"backgroundFile"}}},{"kind":"Argument","name":{"kind":"Name","value":"basicInfo"},"value":{"kind":"Variable","name":{"kind":"Name","value":"basicInfo"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CompanyFields"}}]}}]}},...CompanyFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateCompanyMutation, UpdateCompanyMutationVariables>;
export const LastFeedbackDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LastFeedback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"lastFeedback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<LastFeedbackQuery, LastFeedbackQueryVariables>;
export const CreateFeedbackDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateFeedback"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"message"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"rating"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PositiveInt"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createFeedback"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"message"},"value":{"kind":"Variable","name":{"kind":"Name","value":"message"}}},{"kind":"Argument","name":{"kind":"Name","value":"rating"},"value":{"kind":"Variable","name":{"kind":"Name","value":"rating"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FeedbackFields"}}]}}]}},...FeedbackFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CreateFeedbackMutation, CreateFeedbackMutationVariables>;
export const IndustriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Industries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"industries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"active"},"value":{"kind":"BooleanValue","value":true}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"IndustryFields"}}]}}]}},...IndustryFieldsFragmentDoc.definitions]} as unknown as DocumentNode<IndustriesQuery, IndustriesQueryVariables>;
export const CreateIssueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateIssue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"message"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createIssue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"message"},"value":{"kind":"Variable","name":{"kind":"Name","value":"message"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"IssueFields"}}]}}]}},...IssueFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CreateIssueMutation, CreateIssueMutationVariables>;
export const JobBasicDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JobBasic"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"job"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"positionId"}},{"kind":"Field","name":{"kind":"Name","value":"location"}}]}}]}}]} as unknown as DocumentNode<JobBasicQuery, JobBasicQueryVariables>;
export const JobWithCompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JobWithCompany"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"job"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}},{"kind":"Field","name":{"kind":"Name","value":"company"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"recruiterId"}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<JobWithCompanyQuery, JobWithCompanyQueryVariables>;
export const CreateJobDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateJob"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"jobFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"JobFieldsInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createJob"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"jobFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"jobFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CreateJobMutation, CreateJobMutationVariables>;
export const RecruiterJobsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterJobs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiterJobs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<RecruiterJobsQuery, RecruiterJobsQueryVariables>;
export const JobTemplateByPositionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JobTemplateByPosition"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"jobTemplateByPosition"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobTemplateFields"}}]}}]}},...JobTemplateFieldsFragmentDoc.definitions]} as unknown as DocumentNode<JobTemplateByPositionQuery, JobTemplateByPositionQueryVariables>;
export const NotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Notifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"notifications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"receiver"},"value":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"NotificationFields"}}]}}]}},...NotificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<NotificationsQuery, NotificationsQueryVariables>;
export const ReadNotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReadNotifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"readNotification"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"read"}}]}}]}}]} as unknown as DocumentNode<ReadNotificationsMutation, ReadNotificationsMutationVariables>;
export const SubscribeNotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"SubscribeNotifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"notificationAdded"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"receiver"},"value":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"NotificationFields"}}]}}]}},...NotificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<SubscribeNotificationsSubscription, SubscribeNotificationsSubscriptionVariables>;
export const CreatePaymentCheckoutSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePaymentCheckoutSession"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"quantity"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"PositiveInt"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPaymentCheckoutSession"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"quantity"},"value":{"kind":"Variable","name":{"kind":"Name","value":"quantity"}}}]}]}}]} as unknown as DocumentNode<CreatePaymentCheckoutSessionMutation, CreatePaymentCheckoutSessionMutationVariables>;
export const CreateSubscriptionCheckoutSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateSubscriptionCheckoutSession"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"plan"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubscriptionPlan"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createSubscriptionCheckoutSession"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"plan"},"value":{"kind":"Variable","name":{"kind":"Name","value":"plan"}}}]}]}}]} as unknown as DocumentNode<CreateSubscriptionCheckoutSessionMutation, CreateSubscriptionCheckoutSessionMutationVariables>;
export const ProcessSuccessfulCheckoutSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ProcessSuccessfulCheckoutSession"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sessionId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"processSuccessfulCheckoutSession"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"sessionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sessionId"}}}]}]}}]} as unknown as DocumentNode<ProcessSuccessfulCheckoutSessionMutation, ProcessSuccessfulCheckoutSessionMutationVariables>;
export const CreateBillingPortalSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBillingPortalSession"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBillingPortalSession"}}]}}]} as unknown as DocumentNode<CreateBillingPortalSessionMutation, CreateBillingPortalSessionMutationVariables>;
export const PositionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Positions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"industry"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"positions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"industry"},"value":{"kind":"Variable","name":{"kind":"Name","value":"industry"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"industries"}}]}}]}}]} as unknown as DocumentNode<PositionsQuery, PositionsQueryVariables>;
export const QuestionnaireResultDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"QuestionnaireResult"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionnaireResult"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuestionnaireResultFields"}}]}}]}},...QuestionnaireResultFieldsFragmentDoc.definitions]} as unknown as DocumentNode<QuestionnaireResultQuery, QuestionnaireResultQueryVariables>;
export const QuestionnaireResultProgressDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"QuestionnaireResultProgress"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionnaireResultProgress"}}]}}]} as unknown as DocumentNode<QuestionnaireResultProgressQuery, QuestionnaireResultProgressQueryVariables>;
export const UpdateQuestionnaireAnswersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateQuestionnaireAnswers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"answers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NamedType","name":{"kind":"Name","value":"QuestionnaireAnswerInput"}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateQuestionnaireAnswers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"answers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"answers"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"answers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuestionnaireBaseAnswerFields"}}]}}]}}]}},...QuestionnaireBaseAnswerFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateQuestionnaireAnswersMutation, UpdateQuestionnaireAnswersMutationVariables>;
export const RecruiterWithCompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterWithCompany"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}},{"kind":"Field","name":{"kind":"Name","value":"company"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CompanyFields"}}]}}]}}]}},...RecruiterFieldsFragmentDoc.definitions,...CompanyFieldsFragmentDoc.definitions]} as unknown as DocumentNode<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>;
export const RecruiterWithoutCompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterWithoutCompany"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}}]}}]}},...RecruiterFieldsFragmentDoc.definitions]} as unknown as DocumentNode<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>;
export const SignUpRecruiterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SignUpRecruiter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UserSignUpInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"companyInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CompanySignUpInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"signUpRecruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userInput"}}},{"kind":"Argument","name":{"kind":"Name","value":"companyInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"companyInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}}]}}]}},...RecruiterFieldsFragmentDoc.definitions]} as unknown as DocumentNode<SignUpRecruiterMutation, SignUpRecruiterMutationVariables>;
export const UpdateRecruiterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateRecruiter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"applicantRecruiterIntroInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicantRecruiterIntroInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateRecruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"applicantRecruiterIntroInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"applicantRecruiterIntroInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}}]}}]}},...RecruiterFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>;
export const SkillsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Skills"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"skills"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"sortNameBy"},"value":{"kind":"EnumValue","value":"ASC"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<SkillsQuery, SkillsQueryVariables>;