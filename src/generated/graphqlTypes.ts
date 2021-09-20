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

/** An applicant user on the platform */
export type Applicant = {
  __typename?: 'Applicant';
  _id: Scalars['ID'];
  firstName: Scalars['String'];
  lastName: Scalars['String'];
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  industryId?: Maybe<Scalars['ObjectID']>;
  backgroundURL?: Maybe<Scalars['URL']>;
  avatarURL?: Maybe<Scalars['URL']>;
  resumeURL?: Maybe<Scalars['URL']>;
  jobPreferences?: Maybe<JobPreferences>;
  experience?: Maybe<Array<Experience>>;
  projects?: Maybe<Array<Project>>;
  education?: Maybe<Array<Education>>;
  certifications?: Maybe<Array<ApplicantCertification>>;
  skills?: Maybe<Array<Scalars['ObjectID']>>;
};

/** Applicant Certification details */
export type ApplicantCertification = {
  __typename?: 'ApplicantCertification';
  /** This _id must match _id of one of existing Certifications */
  _id: Scalars['ObjectID'];
  name?: Maybe<Scalars['String']>;
  issuingOrganization: Scalars['String'];
  issueDate?: Maybe<Scalars['DateTime']>;
  expirationDate?: Maybe<Scalars['DateTime']>;
  credentialID?: Maybe<Scalars['String']>;
  credentialURL?: Maybe<Scalars['URL']>;
};

/** Applicant's certification details input */
export type ApplicantCertificationInput = {
  issuingOrganization: Scalars['String'];
  issueDate?: Maybe<Scalars['DateTime']>;
  expirationDate?: Maybe<Scalars['DateTime']>;
  credentialID?: Maybe<Scalars['String']>;
  credentialURL?: Maybe<Scalars['URL']>;
};

/** Intro fields of applicant and recruiters */
export type ApplicantRecruiterIntroInput = {
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  industryId?: Maybe<Scalars['ObjectID']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
};

/** A job application sent on the platform */
export type Application = {
  __typename?: 'Application';
  _id: Scalars['ObjectID'];
  status?: Maybe<ApplicationStatus>;
  applicantId?: Maybe<Scalars['ID']>;
  jobId?: Maybe<Scalars['ObjectID']>;
  applicant?: Maybe<Applicant>;
  job?: Maybe<Job>;
};

/** Status of an application */
export enum ApplicationStatus {
  CREATED = 'CREATED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  SELECTED_FOR_INTERVIEW = 'SELECTED_FOR_INTERVIEW',
  INTERVIEWED = 'INTERVIEWED',
  HIRED = 'HIRED',
  NO_LONGER_UNDER_CONSIDERATION = 'NO_LONGER_UNDER_CONSIDERATION'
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
  name?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  headquarters?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  industryId?: Maybe<Scalars['ObjectID']>;
  website?: Maybe<Scalars['URL']>;
  companySize?: Maybe<Scalars['Int']>;
  images?: Maybe<Array<Scalars['URL']>>;
  industryName?: Maybe<Scalars['String']>;
};

export type CompanyBasicInfoInput = {
  name?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  headquarters?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  industryId?: Maybe<Scalars['ObjectID']>;
  website?: Maybe<Scalars['URL']>;
  companySize?: Maybe<Scalars['Int']>;
  images?: Maybe<Array<Scalars['URL']>>;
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
  institution: Scalars['String'];
  degree: EducationDegree;
  field?: Maybe<Scalars['String']>;
  startDate: Scalars['DateTime'];
  endDate: Scalars['DateTime'];
  grade?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
};

/** Education degree */
export enum EducationDegree {
  HIGH_SCHOOL = 'HIGH_SCHOOL',
  POST_SECONDARY = 'POST_SECONDARY'
}

/** User's education details input */
export type EducationInput = {
  institution: Scalars['String'];
  degree: EducationDegree;
  field?: Maybe<Scalars['String']>;
  startDate: Scalars['DateTime'];
  endDate: Scalars['DateTime'];
  grade?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
};


/** Employment type */
export enum EmploymentType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  CONTRACTOR = 'CONTRACTOR',
  INTERN = 'INTERN'
}

/** Error codes for Apollo Errors */
export enum ErrorCode {
  UNAUTHENTICATED = 'UNAUTHENTICATED',
  BAD_USER_INPUT = 'BAD_USER_INPUT',
  GRAPHQL_VALIDATION_FAILED = 'GRAPHQL_VALIDATION_FAILED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  TOO_MANY_REQUESTS = 'TOO_MANY_REQUESTS',
  BATCH_INSERT_ERROR = 'BATCH_INSERT_ERROR'
}

/** Work experience details */
export type Experience = {
  __typename?: 'Experience';
  _id: Scalars['ObjectID'];
  position: Scalars['String'];
  employmentType?: Maybe<EmploymentType>;
  company: Scalars['String'];
  description?: Maybe<Scalars['String']>;
  startDate: Scalars['DateTime'];
  endDate?: Maybe<Scalars['DateTime']>;
  companyId?: Maybe<Scalars['String']>;
  companyName?: Maybe<Scalars['String']>;
  companyAvatarURL?: Maybe<Scalars['URL']>;
};

/** User's work experience details input */
export type ExperienceInput = {
  position: Scalars['String'];
  employmentType?: Maybe<EmploymentType>;
  company: Scalars['String'];
  description?: Maybe<Scalars['String']>;
  startDate: Scalars['DateTime'];
  endDate?: Maybe<Scalars['DateTime']>;
};

/** User feedback */
export type Feedback = {
  __typename?: 'Feedback';
  _id: Scalars['ObjectID'];
  sender?: Maybe<Scalars['String']>;
  message?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  rating?: Maybe<Scalars['PositiveInt']>;
};

/** Industry that the app supports */
export type Industry = {
  __typename?: 'Industry';
  _id: Scalars['ObjectID'];
  name?: Maybe<Scalars['String']>;
  active?: Maybe<Scalars['Boolean']>;
};

/** Interview */
export type Interview = {
  __typename?: 'Interview';
  _id: Scalars['ObjectID'];
  jobId: Scalars['ObjectID'];
  applicantId?: Maybe<Scalars['String']>;
  start?: Maybe<Scalars['DateTime']>;
  end?: Maybe<Scalars['DateTime']>;
};

/** Interview details */
export type InterviewDetails = {
  __typename?: 'InterviewDetails';
  location?: Maybe<Scalars['String']>;
  minimumNotice?: Maybe<Scalars['Int']>;
  description?: Maybe<Scalars['String']>;
};

export type InterviewDetailsFieldsInput = {
  location?: Maybe<Scalars['String']>;
  minimumNotice?: Maybe<Scalars['Int']>;
  description?: Maybe<Scalars['String']>;
};

export type InterviewFieldsInput = {
  start?: Maybe<Scalars['DateTime']>;
  end?: Maybe<Scalars['DateTime']>;
  jobId: Scalars['ObjectID'];
};

/** Issues reported by users */
export type Issue = {
  __typename?: 'Issue';
  _id: Scalars['ObjectID'];
  sender?: Maybe<Scalars['String']>;
  message?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  resolved?: Maybe<Scalars['Boolean']>;
};

/** A job posting on the platform */
export type Job = {
  __typename?: 'Job';
  _id: Scalars['ObjectID'];
  recruiterId: Scalars['ID'];
  companyId: Scalars['ObjectID'];
  company?: Maybe<Company>;
  employmentType: EmploymentType;
  active?: Maybe<Scalars['Boolean']>;
  location?: Maybe<Scalars['String']>;
  language?: Maybe<Scalars['String']>;
  languageLevel?: Maybe<Scalars['String']>;
  duration?: Maybe<Scalars['Int']>;
  salary?: Maybe<Scalars['Int']>;
  yearsOfExperience?: Maybe<Scalars['Int']>;
  positionId: Scalars['ObjectID'];
  description: Scalars['String'];
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  interviewDetails?: Maybe<InterviewDetails>;
};

export type JobFieldsInput = {
  employmentType: EmploymentType;
  active?: Maybe<Scalars['Boolean']>;
  location?: Maybe<Scalars['String']>;
  language?: Maybe<Scalars['String']>;
  languageLevel?: Maybe<Scalars['String']>;
  duration?: Maybe<Scalars['Int']>;
  salary?: Maybe<Scalars['Int']>;
  yearsOfExperience?: Maybe<Scalars['Int']>;
  positionId: Scalars['ObjectID'];
  description: Scalars['String'];
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
};

/** Applicant job preferences */
export type JobPreferences = {
  __typename?: 'JobPreferences';
  seeking?: Maybe<Scalars['Boolean']>;
  positionsIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  jobTypes?: Maybe<Array<Maybe<EmploymentType>>>;
};

/** Applicant's job preferences details input */
export type JobPreferencesInput = {
  seeking?: Maybe<Scalars['Boolean']>;
  positionsIds?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  jobTypes?: Maybe<Array<Maybe<EmploymentType>>>;
};

/** A job template on the platform */
export type JobTemplate = {
  __typename?: 'JobTemplate';
  _id: Scalars['ObjectID'];
  positionId: Scalars['ObjectID'];
  description: Scalars['String'];
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  position?: Maybe<Position>;
};

export type JobTemplateFieldsInput = {
  positionId: Scalars['ObjectID'];
  description: Scalars['String'];
  certifications?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  skills?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
};

export type Mutation = {
  __typename?: 'Mutation';
  /** Sign up an Admin user. Only another admin can do this. */
  signUpAdmin?: Maybe<Admin>;
  /** Sign up an Applicant user */
  signUpApplicant?: Maybe<Applicant>;
  /** Create applicant profile for existing firebase user (used with third party sign up) */
  createApplicantProfile?: Maybe<Applicant>;
  /** (Partially) Update a specific applicant user profile details. Only provided fields will be updated */
  updateApplicant?: Maybe<Applicant>;
  /** Update a specific applicant user job details */
  updateApplicantJobPreferences?: Maybe<Applicant>;
  /** Add a new experience record to applicant */
  addApplicantExperience?: Maybe<Experience>;
  /** Add a new education record to applicant */
  addApplicantEducation?: Maybe<Education>;
  /** Add a new certification record to applicant */
  addApplicantCertification?: Maybe<ApplicantCertification>;
  /** Update an existing experience record from an applicant */
  updateApplicantExperience?: Maybe<Experience>;
  /** Update an existing education record from an applicant */
  updateApplicantEducation?: Maybe<Education>;
  /** Update an existing certification record from an applicant */
  updateApplicantCertification?: Maybe<ApplicantCertification>;
  /** Delete an existing experience record from an applicant */
  deleteApplicantExperience?: Maybe<Experience>;
  /** Delete an existing education record from an applicant */
  deleteApplicantEducation?: Maybe<Education>;
  /** Delete an existing education record from an applicant */
  deleteApplicantCertification?: Maybe<ApplicantCertification>;
  /** Update seeking status of an applicant */
  updateSeekingStatus?: Maybe<Applicant>;
  /** Send application, change application status to under review */
  sendApplication?: Maybe<Application>;
  /** Remove application, used when applicant decides not to send the application */
  removeApplication?: Maybe<Application>;
  /** Update application status accordingly */
  updateApplicationStatus?: Maybe<Application>;
  /** Create a new certification */
  createCertification?: Maybe<Certification>;
  /** Delete a specific certification */
  deleteCertification?: Maybe<Certification>;
  /** Update a company's profile details */
  updateCompany?: Maybe<Company>;
  /** Create a new feedback. Gives a TOO_MANY_REQUESTS error when last feedback was less than 4 months ago */
  createFeedback?: Maybe<Feedback>;
  /** Create a new industry */
  createIndustry?: Maybe<Industry>;
  /** Update industry information */
  updateIndustry?: Maybe<Industry>;
  /** Delete a an industry by id */
  deleteIndustry?: Maybe<Industry>;
  /** Create a new interview slot */
  createInterview?: Maybe<Interview>;
  /** Assign an applicantId to an interview */
  selectInterview?: Maybe<Interview>;
  /** Delete an interview slot */
  deleteInterview?: Maybe<Interview>;
  /** Create (report) a new issue */
  createIssue: Issue;
  /** Mark issue as resolved */
  resolveIssue: Issue;
  /** Mark issue as unresolved */
  unresolveIssue: Issue;
  /** Create a new job */
  createJob?: Maybe<Job>;
  /** Update the details of a specific job posting */
  updateJob?: Maybe<Job>;
  /** Update the details of a specific job posting's interview */
  updateInterviewDetails?: Maybe<Job>;
  /** Create a new job template */
  createJobTemplate?: Maybe<JobTemplate>;
  /** Update the details of a specific job template */
  updateJobTemplate?: Maybe<JobTemplate>;
  /** Delete a specific job template */
  deleteJobTemplate?: Maybe<JobTemplate>;
  /** Update the read status of a notification to true */
  readNotification: Notification;
  /** Create Stripe direct payment checkout session. Returns a Stripe session id */
  createPaymentCheckoutSession: Scalars['ID'];
  /** Create Stripe subscription checkout session. Returns a Stripe session id */
  createSubscriptionCheckoutSession: Scalars['ID'];
  /**
   * Post-process successful checkout . Returns the customer stripe id of the session.
   *       Note: this may update user's custom claims, so refresh firebase token!
   */
  processSuccessfulCheckoutSession: Scalars['ID'];
  /** Create a billing portal session for a customer. Returns url of customer's billing portal. Only users with stripe id allowed */
  createBillingPortalSession: Scalars['String'];
  /** Create a new position */
  createPosition?: Maybe<Position>;
  /** Delete an existing position if unused */
  deletePosition?: Maybe<Position>;
  /** Sign up a Recruiter user */
  signUpRecruiter?: Maybe<Recruiter>;
  /** Update the profile details of a specific recruiter user */
  updateRecruiter?: Maybe<Recruiter>;
  /** Update verified status, only allowed by admins */
  verifyRecruiter?: Maybe<Recruiter>;
  /** Create a new skill */
  createSkill?: Maybe<Skill>;
  /** Create new skills */
  createSkills?: Maybe<Array<Maybe<Skill>>>;
  /** Delete a specific skill */
  deleteSkill?: Maybe<Skill>;
};


export type MutationSignUpAdminArgs = {
  userInput: UserSignUpInput;
};


export type MutationSignUpApplicantArgs = {
  signUpInput: UserSignUpInput;
};


export type MutationCreateApplicantProfileArgs = {
  uid: Scalars['String'];
};


export type MutationUpdateApplicantArgs = {
  applicantRecruiterIntroInput?: Maybe<ApplicantRecruiterIntroInput>;
  resumeFile?: Maybe<Scalars['Upload']>;
  skills?: Maybe<Array<Scalars['ObjectID']>>;
  certifications?: Maybe<Array<Scalars['ObjectID']>>;
};


export type MutationUpdateApplicantJobPreferencesArgs = {
  jobPreferences: JobPreferencesInput;
};


export type MutationAddApplicantExperienceArgs = {
  experienceFields: ExperienceInput;
};


export type MutationAddApplicantEducationArgs = {
  educationFields: EducationInput;
};


export type MutationAddApplicantCertificationArgs = {
  _id: Scalars['ObjectID'];
  certificationFields: ApplicantCertificationInput;
};


export type MutationUpdateApplicantExperienceArgs = {
  id: Scalars['ID'];
  experienceFields: ExperienceInput;
};


export type MutationUpdateApplicantEducationArgs = {
  id: Scalars['ID'];
  educationFields: EducationInput;
};


export type MutationUpdateApplicantCertificationArgs = {
  id: Scalars['ID'];
  certificationFields: ApplicantCertificationInput;
};


export type MutationDeleteApplicantExperienceArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteApplicantEducationArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteApplicantCertificationArgs = {
  id: Scalars['ID'];
};


export type MutationUpdateSeekingStatusArgs = {
  seeking: Scalars['Boolean'];
};


export type MutationSendApplicationArgs = {
  id: Scalars['ID'];
};


export type MutationRemoveApplicationArgs = {
  id: Scalars['ID'];
};


export type MutationUpdateApplicationStatusArgs = {
  id: Scalars['ID'];
  status: ApplicationStatus;
};


export type MutationCreateCertificationArgs = {
  name: Scalars['String'];
};


export type MutationDeleteCertificationArgs = {
  id: Scalars['ID'];
};


export type MutationUpdateCompanyArgs = {
  id: Scalars['ID'];
  avatarFile?: Maybe<Scalars['Upload']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
  basicInfo?: Maybe<CompanyBasicInfoInput>;
};


export type MutationCreateFeedbackArgs = {
  message: Scalars['String'];
  rating: Scalars['PositiveInt'];
};


export type MutationCreateIndustryArgs = {
  name: Scalars['String'];
};


export type MutationUpdateIndustryArgs = {
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  active?: Maybe<Scalars['Boolean']>;
};


export type MutationDeleteIndustryArgs = {
  id: Scalars['ID'];
};


export type MutationCreateInterviewArgs = {
  interviewFields: InterviewFieldsInput;
};


export type MutationSelectInterviewArgs = {
  id: Scalars['ID'];
  applicantId: Scalars['String'];
};


export type MutationDeleteInterviewArgs = {
  id: Scalars['ID'];
};


export type MutationCreateIssueArgs = {
  message: Scalars['String'];
};


export type MutationResolveIssueArgs = {
  id: Scalars['ID'];
};


export type MutationUnresolveIssueArgs = {
  id: Scalars['ID'];
};


export type MutationCreateJobArgs = {
  jobFields: JobFieldsInput;
};


export type MutationUpdateJobArgs = {
  id: Scalars['ID'];
  jobFields: JobFieldsInput;
};


export type MutationUpdateInterviewDetailsArgs = {
  id: Scalars['ID'];
  interviewDetailsFields: InterviewDetailsFieldsInput;
};


export type MutationCreateJobTemplateArgs = {
  jobTemplateFields: JobTemplateFieldsInput;
};


export type MutationUpdateJobTemplateArgs = {
  id: Scalars['ID'];
  updateFields: JobTemplateFieldsInput;
};


export type MutationDeleteJobTemplateArgs = {
  id: Scalars['ID'];
};


export type MutationReadNotificationArgs = {
  id: Scalars['ID'];
};


export type MutationCreatePaymentCheckoutSessionArgs = {
  quantity?: Maybe<Scalars['PositiveInt']>;
};


export type MutationCreateSubscriptionCheckoutSessionArgs = {
  plan: SubscriptionPlan;
};


export type MutationProcessSuccessfulCheckoutSessionArgs = {
  sessionId: Scalars['ID'];
};


export type MutationCreatePositionArgs = {
  name: Scalars['String'];
  industries?: Maybe<Array<Maybe<Scalars['ID']>>>;
};


export type MutationDeletePositionArgs = {
  id: Scalars['ID'];
};


export type MutationSignUpRecruiterArgs = {
  userInput: UserSignUpInput;
  companyInput: CompanySignUpInput;
};


export type MutationUpdateRecruiterArgs = {
  applicantRecruiterIntroInput: ApplicantRecruiterIntroInput;
};


export type MutationVerifyRecruiterArgs = {
  id: Scalars['ID'];
};


export type MutationCreateSkillArgs = {
  skillFields: SkillFieldsInput;
};


export type MutationCreateSkillsArgs = {
  skillsFields: Array<SkillFieldsInput>;
};


export type MutationDeleteSkillArgs = {
  id: Scalars['ID'];
};


/** A notification sent on the platform */
export type Notification = {
  __typename?: 'Notification';
  _id: Scalars['ObjectID'];
  receiver?: Maybe<Scalars['String']>;
  sender?: Maybe<Scalars['String']>;
  message?: Maybe<Scalars['String']>;
  redirectLink?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  read?: Maybe<Scalars['Boolean']>;
};


/** A position on job template */
export type Position = {
  __typename?: 'Position';
  _id: Scalars['ObjectID'];
  name?: Maybe<Scalars['String']>;
  industries?: Maybe<Array<Maybe<Scalars['ObjectID']>>>;
  jobTemplate?: Maybe<JobTemplate>;
};


/** Project details */
export type Project = {
  __typename?: 'Project';
  _id: Scalars['ObjectID'];
  name: Scalars['String'];
  description: Scalars['String'];
  link?: Maybe<Scalars['URL']>;
};

export type Query = {
  __typename?: 'Query';
  /** Get a specific applicant user of the platform */
  applicant?: Maybe<Applicant>;
  /** Get seeking applicants who pass "must have" requirements for a job (for admins) */
  qualifiedJobApplicants?: Maybe<Array<Applicant>>;
  /** Get a specific job application */
  application?: Maybe<Application>;
  /** Get applications of the applicant */
  applicantApplications?: Maybe<Array<Application>>;
  /** Get all job applications of a job posted by this current recruiter user */
  recruiterApplications?: Maybe<Array<Application>>;
  /** Get all job applications of all jobs of the given status posted by this current recruiter user */
  recruiterApplicationsByStatus?: Maybe<Array<Application>>;
  /** Get all certifications */
  certifications?: Maybe<Array<Certification>>;
  /** Get a specific certification */
  certification?: Maybe<Certification>;
  /** Get a specific company on the platform */
  company?: Maybe<Company>;
  /** Get all companies on the platform */
  companies?: Maybe<Array<Maybe<Company>>>;
  /** Get user feedback (paginated) */
  feedback?: Maybe<Array<Feedback>>;
  /** Get last user feedback */
  lastFeedback?: Maybe<Feedback>;
  /** Get a specific industry */
  industry?: Maybe<Industry>;
  /** Get all industries */
  industries?: Maybe<Array<Industry>>;
  /** Get a specific interview */
  interview?: Maybe<Interview>;
  /** Get all interviews for an applicant */
  interviewsForApplicant?: Maybe<Array<Interview>>;
  /** Get all interviews for a job */
  interviewsForJob?: Maybe<Array<Interview>>;
  /** Get reported issues (paginated) */
  issues?: Maybe<Array<Issue>>;
  /** Get unresolved issues on the platform. Admin users allowed only */
  unresolvedIssues?: Maybe<Array<Issue>>;
  /** Get resolved issues on the platform. Admin users allowed only */
  resolvedIssues?: Maybe<Array<Issue>>;
  /** Get a specific job posting */
  job?: Maybe<Job>;
  /** Get current recruiter's jobs */
  recruiterJobs?: Maybe<Array<Job>>;
  /** Get all active jobs. Only admin users can do this */
  activeJobs?: Maybe<Array<Job>>;
  /** Get a specific job template */
  jobTemplate?: Maybe<JobTemplate>;
  /** Get all job templates. Only admin users can do this. */
  jobTemplates?: Maybe<Array<JobTemplate>>;
  /** Get all notifications of the current user (limited at 20) */
  notifications?: Maybe<Array<Notification>>;
  /** Get a specific position */
  position?: Maybe<Position>;
  /** Get all position. Only admin users can do this. */
  positions?: Maybe<Array<Position>>;
  /** Get a specific recruiter user on the platform */
  recruiter?: Maybe<Recruiter>;
  /** Get unverified recruiters on the platform. Admin users allowed only. */
  unverifiedRecruiters?: Maybe<Array<Recruiter>>;
  /** Get all skills */
  skills?: Maybe<Array<Skill>>;
  /** Get a specific skill */
  skill?: Maybe<Skill>;
};


export type QueryApplicantArgs = {
  id: Scalars['ID'];
};


export type QueryQualifiedJobApplicantsArgs = {
  jobId: Scalars['ID'];
};


export type QueryApplicationArgs = {
  id: Scalars['ID'];
};


export type QueryRecruiterApplicationsArgs = {
  jobId: Scalars['ID'];
};


export type QueryRecruiterApplicationsByStatusArgs = {
  status: ApplicationStatus;
};


export type QueryCertificationsArgs = {
  sortNameBy?: Maybe<SortOrder>;
};


export type QueryCertificationArgs = {
  id: Scalars['ID'];
};


export type QueryCompanyArgs = {
  id: Scalars['ID'];
};


export type QueryCompaniesArgs = {
  sortNameBy?: Maybe<SortOrder>;
};


export type QueryFeedbackArgs = {
  itemsPerPage: Scalars['PositiveInt'];
  page: Scalars['PositiveInt'];
};


export type QueryIndustryArgs = {
  id: Scalars['ID'];
};


export type QueryIndustriesArgs = {
  active?: Maybe<Scalars['Boolean']>;
};


export type QueryInterviewArgs = {
  id: Scalars['ID'];
};


export type QueryInterviewsForJobArgs = {
  jobId: Scalars['ObjectID'];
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


export type QueryNotificationsArgs = {
  receiver: Scalars['ID'];
};


export type QueryPositionArgs = {
  id: Scalars['ID'];
};


export type QueryPositionsArgs = {
  industry?: Maybe<Scalars['ObjectID']>;
};


export type QueryRecruiterArgs = {
  id: Scalars['ID'];
};


export type QuerySkillsArgs = {
  sortNameBy?: Maybe<SortOrder>;
};


export type QuerySkillArgs = {
  id: Scalars['ID'];
};

/** Recruiter user of the platform */
export type Recruiter = {
  __typename?: 'Recruiter';
  _id: Scalars['ID'];
  firstName: Scalars['String'];
  lastName: Scalars['String'];
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  industryId?: Maybe<Scalars['ObjectID']>;
  backgroundURL?: Maybe<Scalars['URL']>;
  avatarURL?: Maybe<Scalars['URL']>;
  companyId: Scalars['ObjectID'];
  verified?: Maybe<Scalars['Boolean']>;
  company?: Maybe<Company>;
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



/** Sign up fields to create a User */
export type UserSignUpInput = {
  firstName: Scalars['String'];
  lastName: Scalars['String'];
  industry: Scalars['ObjectID'];
  email: Scalars['EmailAddress'];
  password: Scalars['String'];
};

export type ApplicantIntroFieldsFragment = (
  { __typename?: 'Applicant' }
  & Pick<Applicant, '_id' | 'firstName' | 'lastName' | 'summary' | 'avatarURL' | 'headline' | 'backgroundURL' | 'industryId'>
);

export type EducationFieldsFragment = (
  { __typename?: 'Education' }
  & Pick<Education, '_id' | 'institution' | 'degree' | 'startDate' | 'endDate' | 'field' | 'grade' | 'description'>
);

export type ExperienceFieldsFragment = (
  { __typename?: 'Experience' }
  & Pick<Experience, '_id' | 'position' | 'employmentType' | 'company' | 'companyId' | 'companyName' | 'companyAvatarURL' | 'description' | 'startDate' | 'endDate'>
);

export type ApplicantCertificationFieldsFragment = (
  { __typename?: 'ApplicantCertification' }
  & Pick<ApplicantCertification, '_id' | 'name' | 'issuingOrganization' | 'issueDate' | 'expirationDate' | 'credentialID' | 'credentialURL'>
);

export type JobPreferencesFieldsFragment = (
  { __typename?: 'JobPreferences' }
  & Pick<JobPreferences, 'seeking' | 'jobTypes' | 'positionsIds'>
);

export type ApplicantFieldsFragment = (
  { __typename?: 'Applicant' }
  & Pick<Applicant, 'resumeURL' | 'industryId' | 'skills'>
  & { jobPreferences?: Maybe<(
    { __typename?: 'JobPreferences' }
    & JobPreferencesFieldsFragment
  )>, experience?: Maybe<Array<(
    { __typename?: 'Experience' }
    & ExperienceFieldsFragment
  )>>, education?: Maybe<Array<(
    { __typename?: 'Education' }
    & EducationFieldsFragment
  )>>, certifications?: Maybe<Array<(
    { __typename?: 'ApplicantCertification' }
    & ApplicantCertificationFieldsFragment
  )>> }
  & ApplicantIntroFieldsFragment
);

export type CompanyFieldsFragment = (
  { __typename?: 'Company' }
  & Pick<Company, '_id' | 'avatarURL' | 'backgroundURL' | 'name' | 'overview' | 'headquarters' | 'locations' | 'website' | 'companySize' | 'industryId' | 'industryName'>
);

export type RecruiterFieldsFragment = (
  { __typename?: 'Recruiter' }
  & Pick<Recruiter, '_id' | 'avatarURL' | 'backgroundURL' | 'firstName' | 'lastName' | 'summary' | 'headline' | 'companyId' | 'industryId'>
);

export type NotificationFieldsFragment = (
  { __typename?: 'Notification' }
  & Pick<Notification, '_id' | 'message' | 'read' | 'sender' | 'createdAt' | 'redirectLink'>
);

export type JobBaseFieldsFragment = (
  { __typename?: 'Job' }
  & Pick<Job, '_id' | 'positionId' | 'employmentType' | 'recruiterId' | 'companyId' | 'description' | 'location' | 'duration' | 'yearsOfExperience'>
);

export type JobFieldsFragment = (
  { __typename?: 'Job' }
  & Pick<Job, 'skills' | 'certifications'>
  & JobBaseFieldsFragment
);

export type JobFieldsWithInterviewFragment = (
  { __typename?: 'Job' }
  & { interviewDetails?: Maybe<(
    { __typename?: 'InterviewDetails' }
    & Pick<InterviewDetails, 'location' | 'minimumNotice' | 'description'>
  )> }
  & JobFieldsFragment
);

export type FeedbackFieldsFragment = (
  { __typename?: 'Feedback' }
  & Pick<Feedback, '_id' | 'sender' | 'message' | 'rating'>
);

export type IssueFieldsFragment = (
  { __typename?: 'Issue' }
  & Pick<Issue, '_id' | 'sender' | 'message'>
);

export type IndustryFieldsFragment = (
  { __typename?: 'Industry' }
  & Pick<Industry, '_id' | 'name'>
);

export type PositionFieldsFragment = (
  { __typename?: 'Position' }
  & Pick<Position, '_id' | 'name' | 'industries'>
);

export type InterviewBaseFieldsFragment = (
  { __typename?: 'Interview' }
  & Pick<Interview, '_id' | 'jobId' | 'start' | 'end'>
);

export type InterviewFieldsFragment = (
  { __typename?: 'Interview' }
  & Pick<Interview, 'applicantId'>
  & InterviewBaseFieldsFragment
);

export type ApplicantQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type ApplicantQuery = (
  { __typename?: 'Query' }
  & { applicant?: Maybe<(
    { __typename?: 'Applicant' }
    & ApplicantFieldsFragment
  )> }
);

export type SignUpApplicantMutationVariables = Exact<{
  signUpInput: UserSignUpInput;
}>;


export type SignUpApplicantMutation = (
  { __typename?: 'Mutation' }
  & { signUpApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & ApplicantIntroFieldsFragment
  )> }
);

export type CreateApplicantProfileMutationVariables = Exact<{
  uid: Scalars['String'];
}>;


export type CreateApplicantProfileMutation = (
  { __typename?: 'Mutation' }
  & { createApplicantProfile?: Maybe<(
    { __typename?: 'Applicant' }
    & ApplicantIntroFieldsFragment
  )> }
);

export type UpdateApplicantIntroMutationVariables = Exact<{
  applicantRecruiterIntroInput: ApplicantRecruiterIntroInput;
}>;


export type UpdateApplicantIntroMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & ApplicantIntroFieldsFragment
  )> }
);

export type UpdateApplicantJobPreferencesMutationVariables = Exact<{
  jobPreferences: JobPreferencesInput;
}>;


export type UpdateApplicantJobPreferencesMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicantJobPreferences?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, '_id'>
    & { jobPreferences?: Maybe<(
      { __typename?: 'JobPreferences' }
      & JobPreferencesFieldsFragment
    )> }
  )> }
);

export type UpdateApplicantResumeMutationVariables = Exact<{
  resumeFile: Scalars['Upload'];
}>;


export type UpdateApplicantResumeMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, '_id' | 'resumeURL'>
  )> }
);

export type AddApplicantExperienceMutationVariables = Exact<{
  experienceFields: ExperienceInput;
}>;


export type AddApplicantExperienceMutation = (
  { __typename?: 'Mutation' }
  & { addApplicantExperience?: Maybe<(
    { __typename?: 'Experience' }
    & ExperienceFieldsFragment
  )> }
);

export type UpdateApplicantExperienceMutationVariables = Exact<{
  id: Scalars['ID'];
  experienceFields: ExperienceInput;
}>;


export type UpdateApplicantExperienceMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicantExperience?: Maybe<(
    { __typename?: 'Experience' }
    & ExperienceFieldsFragment
  )> }
);

export type DeleteApplicantExperienceMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteApplicantExperienceMutation = (
  { __typename?: 'Mutation' }
  & { deleteApplicantExperience?: Maybe<(
    { __typename?: 'Experience' }
    & ExperienceFieldsFragment
  )> }
);

export type AddApplicantEducationMutationVariables = Exact<{
  educationFields: EducationInput;
}>;


export type AddApplicantEducationMutation = (
  { __typename?: 'Mutation' }
  & { addApplicantEducation?: Maybe<(
    { __typename?: 'Education' }
    & EducationFieldsFragment
  )> }
);

export type UpdateApplicantEducationMutationVariables = Exact<{
  id: Scalars['ID'];
  educationFields: EducationInput;
}>;


export type UpdateApplicantEducationMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicantEducation?: Maybe<(
    { __typename?: 'Education' }
    & EducationFieldsFragment
  )> }
);

export type DeleteApplicantEducationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteApplicantEducationMutation = (
  { __typename?: 'Mutation' }
  & { deleteApplicantEducation?: Maybe<(
    { __typename?: 'Education' }
    & EducationFieldsFragment
  )> }
);

export type AddApplicantCertificationMutationVariables = Exact<{
  _id: Scalars['ObjectID'];
  certificationFields: ApplicantCertificationInput;
}>;


export type AddApplicantCertificationMutation = (
  { __typename?: 'Mutation' }
  & { addApplicantCertification?: Maybe<(
    { __typename?: 'ApplicantCertification' }
    & ApplicantCertificationFieldsFragment
  )> }
);

export type UpdateApplicantCertificationMutationVariables = Exact<{
  id: Scalars['ID'];
  certificationFields: ApplicantCertificationInput;
}>;


export type UpdateApplicantCertificationMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicantCertification?: Maybe<(
    { __typename?: 'ApplicantCertification' }
    & ApplicantCertificationFieldsFragment
  )> }
);

export type DeleteApplicantCertificationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteApplicantCertificationMutation = (
  { __typename?: 'Mutation' }
  & { deleteApplicantCertification?: Maybe<(
    { __typename?: 'ApplicantCertification' }
    & ApplicantCertificationFieldsFragment
  )> }
);

export type UpdateApplicantSkillsMutationVariables = Exact<{
  skills?: Maybe<Array<Scalars['ObjectID']> | Scalars['ObjectID']>;
}>;


export type UpdateApplicantSkillsMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, '_id' | 'skills'>
  )> }
);

export type ApplicantApplicationsQueryVariables = Exact<{ [key: string]: never; }>;


export type ApplicantApplicationsQuery = (
  { __typename?: 'Query' }
  & { applicantApplications?: Maybe<Array<(
    { __typename?: 'Application' }
    & Pick<Application, '_id' | 'status'>
    & { job?: Maybe<(
      { __typename?: 'Job' }
      & { company?: Maybe<(
        { __typename?: 'Company' }
        & Pick<Company, '_id' | 'name' | 'avatarURL'>
      )> }
      & JobBaseFieldsFragment
    )> }
  )>> }
);

export type RecruiterApplicationsQueryVariables = Exact<{
  jobId: Scalars['ID'];
}>;


export type RecruiterApplicationsQuery = (
  { __typename?: 'Query' }
  & { recruiterApplications?: Maybe<Array<(
    { __typename?: 'Application' }
    & Pick<Application, '_id' | 'status'>
    & { applicant?: Maybe<(
      { __typename?: 'Applicant' }
      & Pick<Applicant, '_id' | 'avatarURL' | 'firstName' | 'lastName'>
    )> }
  )>> }
);

export type RecruiterApplicationsByStatusQueryVariables = Exact<{
  status: ApplicationStatus;
}>;


export type RecruiterApplicationsByStatusQuery = (
  { __typename?: 'Query' }
  & { recruiterApplicationsByStatus?: Maybe<Array<(
    { __typename?: 'Application' }
    & Pick<Application, '_id' | 'status'>
    & { applicant?: Maybe<(
      { __typename?: 'Applicant' }
      & Pick<Applicant, '_id' | 'avatarURL' | 'firstName' | 'lastName'>
    )>, job?: Maybe<(
      { __typename?: 'Job' }
      & JobBaseFieldsFragment
    )> }
  )>> }
);

export type SendApplicationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type SendApplicationMutation = (
  { __typename?: 'Mutation' }
  & { sendApplication?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, '_id' | 'status'>
  )> }
);

export type RemoveApplicationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RemoveApplicationMutation = (
  { __typename?: 'Mutation' }
  & { removeApplication?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, '_id'>
  )> }
);

export type UpdateApplicationStatusMutationVariables = Exact<{
  id: Scalars['ID'];
  status: ApplicationStatus;
}>;


export type UpdateApplicationStatusMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicationStatus?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, '_id'>
  )> }
);

export type SelectForInterviewMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type SelectForInterviewMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicationStatus?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, '_id'>
  )> }
);

export type HireApplicantMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type HireApplicantMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicationStatus?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, '_id'>
  )> }
);

export type CertificationsQueryVariables = Exact<{ [key: string]: never; }>;


export type CertificationsQuery = (
  { __typename?: 'Query' }
  & { certifications?: Maybe<Array<(
    { __typename?: 'Certification' }
    & Pick<Certification, '_id' | 'name'>
  )>> }
);

export type CompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type CompanyQuery = (
  { __typename?: 'Query' }
  & { company?: Maybe<(
    { __typename?: 'Company' }
    & CompanyFieldsFragment
  )> }
);

export type AutocompleteCompaniesQueryVariables = Exact<{ [key: string]: never; }>;


export type AutocompleteCompaniesQuery = (
  { __typename?: 'Query' }
  & { companies?: Maybe<Array<Maybe<(
    { __typename?: 'Company' }
    & Pick<Company, '_id' | 'name' | 'avatarURL'>
  )>>> }
);

export type UpdateCompanyMutationVariables = Exact<{
  id: Scalars['ID'];
  avatarFile?: Maybe<Scalars['Upload']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
  basicInfo?: Maybe<CompanyBasicInfoInput>;
}>;


export type UpdateCompanyMutation = (
  { __typename?: 'Mutation' }
  & { updateCompany?: Maybe<(
    { __typename?: 'Company' }
    & CompanyFieldsFragment
  )> }
);

export type LastFeedbackQueryVariables = Exact<{ [key: string]: never; }>;


export type LastFeedbackQuery = (
  { __typename?: 'Query' }
  & { lastFeedback?: Maybe<(
    { __typename?: 'Feedback' }
    & Pick<Feedback, 'createdAt'>
  )> }
);

export type CreateFeedbackMutationVariables = Exact<{
  message: Scalars['String'];
  rating: Scalars['PositiveInt'];
}>;


export type CreateFeedbackMutation = (
  { __typename?: 'Mutation' }
  & { createFeedback?: Maybe<(
    { __typename?: 'Feedback' }
    & FeedbackFieldsFragment
  )> }
);

export type IndustriesQueryVariables = Exact<{ [key: string]: never; }>;


export type IndustriesQuery = (
  { __typename?: 'Query' }
  & { industries?: Maybe<Array<(
    { __typename?: 'Industry' }
    & IndustryFieldsFragment
  )>> }
);

export type InterviewQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type InterviewQuery = (
  { __typename?: 'Query' }
  & { interview?: Maybe<(
    { __typename?: 'Interview' }
    & InterviewFieldsFragment
  )> }
);

export type InterviewsForApplicantQueryVariables = Exact<{ [key: string]: never; }>;


export type InterviewsForApplicantQuery = (
  { __typename?: 'Query' }
  & { interviewsForApplicant?: Maybe<Array<(
    { __typename?: 'Interview' }
    & InterviewFieldsFragment
  )>> }
);

export type InterviewsForJobQueryVariables = Exact<{
  jobId: Scalars['ObjectID'];
}>;


export type InterviewsForJobQuery = (
  { __typename?: 'Query' }
  & { interviewsForJob?: Maybe<Array<(
    { __typename?: 'Interview' }
    & InterviewFieldsFragment
  )>> }
);

export type CreateInterviewMutationVariables = Exact<{
  interviewFields: InterviewFieldsInput;
}>;


export type CreateInterviewMutation = (
  { __typename?: 'Mutation' }
  & { createInterview?: Maybe<(
    { __typename?: 'Interview' }
    & InterviewFieldsFragment
  )> }
);

export type SelectInterviewMutationVariables = Exact<{
  id: Scalars['ID'];
  applicantId: Scalars['String'];
}>;


export type SelectInterviewMutation = (
  { __typename?: 'Mutation' }
  & { selectInterview?: Maybe<(
    { __typename?: 'Interview' }
    & InterviewFieldsFragment
  )> }
);

export type DeleteInterviewMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type DeleteInterviewMutation = (
  { __typename?: 'Mutation' }
  & { deleteInterview?: Maybe<(
    { __typename?: 'Interview' }
    & InterviewFieldsFragment
  )> }
);

export type CreateIssueMutationVariables = Exact<{
  message: Scalars['String'];
}>;


export type CreateIssueMutation = (
  { __typename?: 'Mutation' }
  & { createIssue: (
    { __typename?: 'Issue' }
    & IssueFieldsFragment
  ) }
);

export type JobBasicQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobBasicQuery = (
  { __typename?: 'Query' }
  & { job?: Maybe<(
    { __typename?: 'Job' }
    & Pick<Job, '_id' | 'positionId' | 'location'>
  )> }
);

export type JobWithCompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobWithCompanyQuery = (
  { __typename?: 'Query' }
  & { job?: Maybe<(
    { __typename?: 'Job' }
    & Pick<Job, 'recruiterId'>
    & { company?: Maybe<(
      { __typename?: 'Company' }
      & Pick<Company, '_id' | 'avatarURL' | 'backgroundURL' | 'name'>
    )> }
    & JobFieldsFragment
  )> }
);

export type JobWithInterviewQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobWithInterviewQuery = (
  { __typename?: 'Query' }
  & { job?: Maybe<(
    { __typename?: 'Job' }
    & { interviewDetails?: Maybe<(
      { __typename?: 'InterviewDetails' }
      & Pick<InterviewDetails, 'location' | 'minimumNotice' | 'description'>
    )> }
    & JobFieldsFragment
  )> }
);

export type CreateJobMutationVariables = Exact<{
  jobFields: JobFieldsInput;
}>;


export type CreateJobMutation = (
  { __typename?: 'Mutation' }
  & { createJob?: Maybe<(
    { __typename?: 'Job' }
    & JobFieldsFragment
  )> }
);

export type UpdateInterviewDetailsMutationVariables = Exact<{
  id: Scalars['ID'];
  interviewDetailsFields: InterviewDetailsFieldsInput;
}>;


export type UpdateInterviewDetailsMutation = (
  { __typename?: 'Mutation' }
  & { updateInterviewDetails?: Maybe<(
    { __typename?: 'Job' }
    & { interviewDetails?: Maybe<(
      { __typename?: 'InterviewDetails' }
      & Pick<InterviewDetails, 'location' | 'minimumNotice' | 'description'>
    )> }
  )> }
);

export type RecruiterJobsQueryVariables = Exact<{ [key: string]: never; }>;


export type RecruiterJobsQuery = (
  { __typename?: 'Query' }
  & { recruiterJobs?: Maybe<Array<(
    { __typename?: 'Job' }
    & JobFieldsFragment
  )>> }
);

export type NotificationsQueryVariables = Exact<{
  receiver: Scalars['ID'];
}>;


export type NotificationsQuery = (
  { __typename?: 'Query' }
  & { notifications?: Maybe<Array<(
    { __typename?: 'Notification' }
    & NotificationFieldsFragment
  )>> }
);

export type ReadNotificationsMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type ReadNotificationsMutation = (
  { __typename?: 'Mutation' }
  & { readNotification: (
    { __typename?: 'Notification' }
    & Pick<Notification, '_id' | 'read'>
  ) }
);

export type SubscribeNotificationsSubscriptionVariables = Exact<{
  receiver: Scalars['ID'];
}>;


export type SubscribeNotificationsSubscription = (
  { __typename?: 'Subscription' }
  & { notificationAdded?: Maybe<(
    { __typename?: 'Notification' }
    & NotificationFieldsFragment
  )> }
);

export type CreatePaymentCheckoutSessionMutationVariables = Exact<{
  quantity?: Maybe<Scalars['PositiveInt']>;
}>;


export type CreatePaymentCheckoutSessionMutation = (
  { __typename?: 'Mutation' }
  & Pick<Mutation, 'createPaymentCheckoutSession'>
);

export type CreateSubscriptionCheckoutSessionMutationVariables = Exact<{
  plan: SubscriptionPlan;
}>;


export type CreateSubscriptionCheckoutSessionMutation = (
  { __typename?: 'Mutation' }
  & Pick<Mutation, 'createSubscriptionCheckoutSession'>
);

export type ProcessSuccessfulCheckoutSessionMutationVariables = Exact<{
  sessionId: Scalars['ID'];
}>;


export type ProcessSuccessfulCheckoutSessionMutation = (
  { __typename?: 'Mutation' }
  & Pick<Mutation, 'processSuccessfulCheckoutSession'>
);

export type CreateBillingPortalSessionMutationVariables = Exact<{ [key: string]: never; }>;


export type CreateBillingPortalSessionMutation = (
  { __typename?: 'Mutation' }
  & Pick<Mutation, 'createBillingPortalSession'>
);

export type PositionsQueryVariables = Exact<{
  industry?: Maybe<Scalars['ObjectID']>;
}>;


export type PositionsQuery = (
  { __typename?: 'Query' }
  & { positions?: Maybe<Array<(
    { __typename?: 'Position' }
    & Pick<Position, '_id' | 'name' | 'industries'>
  )>> }
);

export type RecruiterWithCompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RecruiterWithCompanyQuery = (
  { __typename?: 'Query' }
  & { recruiter?: Maybe<(
    { __typename?: 'Recruiter' }
    & { company?: Maybe<(
      { __typename?: 'Company' }
      & CompanyFieldsFragment
    )> }
    & RecruiterFieldsFragment
  )> }
);

export type RecruiterWithoutCompanyQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RecruiterWithoutCompanyQuery = (
  { __typename?: 'Query' }
  & { recruiter?: Maybe<(
    { __typename?: 'Recruiter' }
    & RecruiterFieldsFragment
  )> }
);

export type SignUpRecruiterMutationVariables = Exact<{
  userInput: UserSignUpInput;
  companyInput: CompanySignUpInput;
}>;


export type SignUpRecruiterMutation = (
  { __typename?: 'Mutation' }
  & { signUpRecruiter?: Maybe<(
    { __typename?: 'Recruiter' }
    & RecruiterFieldsFragment
  )> }
);

export type UpdateRecruiterMutationVariables = Exact<{
  applicantRecruiterIntroInput: ApplicantRecruiterIntroInput;
}>;


export type UpdateRecruiterMutation = (
  { __typename?: 'Mutation' }
  & { updateRecruiter?: Maybe<(
    { __typename?: 'Recruiter' }
    & RecruiterFieldsFragment
  )> }
);

export type SkillsQueryVariables = Exact<{ [key: string]: never; }>;


export type SkillsQuery = (
  { __typename?: 'Query' }
  & { skills?: Maybe<Array<(
    { __typename?: 'Skill' }
    & Pick<Skill, '_id' | 'name'>
  )>> }
);

export const ApplicantIntroFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ApplicantIntroFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Applicant"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}}]}}]} as unknown as DocumentNode<ApplicantIntroFieldsFragment, unknown>;
export const JobPreferencesFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobPreferencesFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"JobPreferences"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seeking"}},{"kind":"Field","name":{"kind":"Name","value":"jobTypes"}},{"kind":"Field","name":{"kind":"Name","value":"positionsIds"}}]}}]} as unknown as DocumentNode<JobPreferencesFieldsFragment, unknown>;
export const ExperienceFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExperienceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Experience"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"employmentType"}},{"kind":"Field","name":{"kind":"Name","value":"company"}},{"kind":"Field","name":{"kind":"Name","value":"companyId"}},{"kind":"Field","name":{"kind":"Name","value":"companyName"}},{"kind":"Field","name":{"kind":"Name","value":"companyAvatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"endDate"}}]}}]} as unknown as DocumentNode<ExperienceFieldsFragment, unknown>;
export const EducationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EducationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Education"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"institution"}},{"kind":"Field","name":{"kind":"Name","value":"degree"}},{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"endDate"}},{"kind":"Field","name":{"kind":"Name","value":"field"}},{"kind":"Field","name":{"kind":"Name","value":"grade"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<EducationFieldsFragment, unknown>;
export const ApplicantCertificationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ApplicantCertificationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicantCertification"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"issuingOrganization"}},{"kind":"Field","name":{"kind":"Name","value":"issueDate"}},{"kind":"Field","name":{"kind":"Name","value":"expirationDate"}},{"kind":"Field","name":{"kind":"Name","value":"credentialID"}},{"kind":"Field","name":{"kind":"Name","value":"credentialURL"}}]}}]} as unknown as DocumentNode<ApplicantCertificationFieldsFragment, unknown>;
export const ApplicantFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ApplicantFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Applicant"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantIntroFields"}},{"kind":"Field","name":{"kind":"Name","value":"resumeURL"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}},{"kind":"Field","name":{"kind":"Name","value":"jobPreferences"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobPreferencesFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"experience"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExperienceFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"education"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"EducationFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"certifications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ApplicantCertificationFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"skills"}}]}},...ApplicantIntroFieldsFragmentDoc.definitions,...JobPreferencesFieldsFragmentDoc.definitions,...ExperienceFieldsFragmentDoc.definitions,...EducationFieldsFragmentDoc.definitions,...ApplicantCertificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<ApplicantFieldsFragment, unknown>;
export const CompanyFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CompanyFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Company"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"overview"}},{"kind":"Field","name":{"kind":"Name","value":"headquarters"}},{"kind":"Field","name":{"kind":"Name","value":"locations"}},{"kind":"Field","name":{"kind":"Name","value":"website"}},{"kind":"Field","name":{"kind":"Name","value":"companySize"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}},{"kind":"Field","name":{"kind":"Name","value":"industryName"}}]}}]} as unknown as DocumentNode<CompanyFieldsFragment, unknown>;
export const RecruiterFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RecruiterFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Recruiter"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"companyId"}},{"kind":"Field","name":{"kind":"Name","value":"industryId"}}]}}]} as unknown as DocumentNode<RecruiterFieldsFragment, unknown>;
export const NotificationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"NotificationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Notification"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"read"}},{"kind":"Field","name":{"kind":"Name","value":"sender"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"redirectLink"}}]}}]} as unknown as DocumentNode<NotificationFieldsFragment, unknown>;
export const JobBaseFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobBaseFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Job"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"positionId"}},{"kind":"Field","name":{"kind":"Name","value":"employmentType"}},{"kind":"Field","name":{"kind":"Name","value":"recruiterId"}},{"kind":"Field","name":{"kind":"Name","value":"companyId"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"location"}},{"kind":"Field","name":{"kind":"Name","value":"duration"}},{"kind":"Field","name":{"kind":"Name","value":"yearsOfExperience"}}]}}]} as unknown as DocumentNode<JobBaseFieldsFragment, unknown>;
export const JobFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Job"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobBaseFields"}},{"kind":"Field","name":{"kind":"Name","value":"skills"}},{"kind":"Field","name":{"kind":"Name","value":"certifications"}}]}},...JobBaseFieldsFragmentDoc.definitions]} as unknown as DocumentNode<JobFieldsFragment, unknown>;
export const JobFieldsWithInterviewFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"JobFieldsWithInterview"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Job"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}},{"kind":"Field","name":{"kind":"Name","value":"interviewDetails"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"location"}},{"kind":"Field","name":{"kind":"Name","value":"minimumNotice"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<JobFieldsWithInterviewFragment, unknown>;
export const FeedbackFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FeedbackFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Feedback"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"sender"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"rating"}}]}}]} as unknown as DocumentNode<FeedbackFieldsFragment, unknown>;
export const IssueFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"IssueFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Issue"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"sender"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]} as unknown as DocumentNode<IssueFieldsFragment, unknown>;
export const IndustryFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"IndustryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Industry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]} as unknown as DocumentNode<IndustryFieldsFragment, unknown>;
export const PositionFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PositionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Position"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"industries"}}]}}]} as unknown as DocumentNode<PositionFieldsFragment, unknown>;
export const InterviewBaseFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"InterviewBaseFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Interview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"jobId"}},{"kind":"Field","name":{"kind":"Name","value":"start"}},{"kind":"Field","name":{"kind":"Name","value":"end"}}]}}]} as unknown as DocumentNode<InterviewBaseFieldsFragment, unknown>;
export const InterviewFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"InterviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Interview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"InterviewBaseFields"}},{"kind":"Field","name":{"kind":"Name","value":"applicantId"}}]}},...InterviewBaseFieldsFragmentDoc.definitions]} as unknown as DocumentNode<InterviewFieldsFragment, unknown>;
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
export const InterviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Interview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"interview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"InterviewFields"}}]}}]}},...InterviewFieldsFragmentDoc.definitions]} as unknown as DocumentNode<InterviewQuery, InterviewQueryVariables>;
export const InterviewsForApplicantDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"InterviewsForApplicant"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"interviewsForApplicant"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"InterviewFields"}}]}}]}},...InterviewFieldsFragmentDoc.definitions]} as unknown as DocumentNode<InterviewsForApplicantQuery, InterviewsForApplicantQueryVariables>;
export const InterviewsForJobDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"InterviewsForJob"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"jobId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"interviewsForJob"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"jobId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"jobId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"InterviewFields"}}]}}]}},...InterviewFieldsFragmentDoc.definitions]} as unknown as DocumentNode<InterviewsForJobQuery, InterviewsForJobQueryVariables>;
export const CreateInterviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateInterview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"interviewFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"InterviewFieldsInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createInterview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"interviewFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"interviewFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"InterviewFields"}}]}}]}},...InterviewFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CreateInterviewMutation, CreateInterviewMutationVariables>;
export const SelectInterviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SelectInterview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"applicantId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"selectInterview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"applicantId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"applicantId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"InterviewFields"}}]}}]}},...InterviewFieldsFragmentDoc.definitions]} as unknown as DocumentNode<SelectInterviewMutation, SelectInterviewMutationVariables>;
export const DeleteInterviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteInterview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteInterview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"InterviewFields"}}]}}]}},...InterviewFieldsFragmentDoc.definitions]} as unknown as DocumentNode<DeleteInterviewMutation, DeleteInterviewMutationVariables>;
export const CreateIssueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateIssue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"message"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createIssue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"message"},"value":{"kind":"Variable","name":{"kind":"Name","value":"message"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"IssueFields"}}]}}]}},...IssueFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CreateIssueMutation, CreateIssueMutationVariables>;
export const JobBasicDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JobBasic"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"job"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"positionId"}},{"kind":"Field","name":{"kind":"Name","value":"location"}}]}}]}}]} as unknown as DocumentNode<JobBasicQuery, JobBasicQueryVariables>;
export const JobWithCompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JobWithCompany"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"job"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}},{"kind":"Field","name":{"kind":"Name","value":"company"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarURL"}},{"kind":"Field","name":{"kind":"Name","value":"backgroundURL"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"recruiterId"}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<JobWithCompanyQuery, JobWithCompanyQueryVariables>;
export const JobWithInterviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JobWithInterview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"job"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}},{"kind":"Field","name":{"kind":"Name","value":"interviewDetails"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"location"}},{"kind":"Field","name":{"kind":"Name","value":"minimumNotice"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<JobWithInterviewQuery, JobWithInterviewQueryVariables>;
export const CreateJobDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateJob"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"jobFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"JobFieldsInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createJob"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"jobFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"jobFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<CreateJobMutation, CreateJobMutationVariables>;
export const UpdateInterviewDetailsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateInterviewDetails"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"interviewDetailsFields"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"InterviewDetailsFieldsInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateInterviewDetails"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"interviewDetailsFields"},"value":{"kind":"Variable","name":{"kind":"Name","value":"interviewDetailsFields"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"interviewDetails"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"location"}},{"kind":"Field","name":{"kind":"Name","value":"minimumNotice"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateInterviewDetailsMutation, UpdateInterviewDetailsMutationVariables>;
export const RecruiterJobsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterJobs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiterJobs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"JobFields"}}]}}]}},...JobFieldsFragmentDoc.definitions]} as unknown as DocumentNode<RecruiterJobsQuery, RecruiterJobsQueryVariables>;
export const NotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Notifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"notifications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"receiver"},"value":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"NotificationFields"}}]}}]}},...NotificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<NotificationsQuery, NotificationsQueryVariables>;
export const ReadNotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReadNotifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"readNotification"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"read"}}]}}]}}]} as unknown as DocumentNode<ReadNotificationsMutation, ReadNotificationsMutationVariables>;
export const SubscribeNotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"SubscribeNotifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"notificationAdded"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"receiver"},"value":{"kind":"Variable","name":{"kind":"Name","value":"receiver"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"NotificationFields"}}]}}]}},...NotificationFieldsFragmentDoc.definitions]} as unknown as DocumentNode<SubscribeNotificationsSubscription, SubscribeNotificationsSubscriptionVariables>;
export const CreatePaymentCheckoutSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePaymentCheckoutSession"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"quantity"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"PositiveInt"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPaymentCheckoutSession"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"quantity"},"value":{"kind":"Variable","name":{"kind":"Name","value":"quantity"}}}]}]}}]} as unknown as DocumentNode<CreatePaymentCheckoutSessionMutation, CreatePaymentCheckoutSessionMutationVariables>;
export const CreateSubscriptionCheckoutSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateSubscriptionCheckoutSession"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"plan"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubscriptionPlan"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createSubscriptionCheckoutSession"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"plan"},"value":{"kind":"Variable","name":{"kind":"Name","value":"plan"}}}]}]}}]} as unknown as DocumentNode<CreateSubscriptionCheckoutSessionMutation, CreateSubscriptionCheckoutSessionMutationVariables>;
export const ProcessSuccessfulCheckoutSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ProcessSuccessfulCheckoutSession"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sessionId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"processSuccessfulCheckoutSession"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"sessionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sessionId"}}}]}]}}]} as unknown as DocumentNode<ProcessSuccessfulCheckoutSessionMutation, ProcessSuccessfulCheckoutSessionMutationVariables>;
export const CreateBillingPortalSessionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBillingPortalSession"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBillingPortalSession"}}]}}]} as unknown as DocumentNode<CreateBillingPortalSessionMutation, CreateBillingPortalSessionMutationVariables>;
export const PositionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Positions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"industry"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"positions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"industry"},"value":{"kind":"Variable","name":{"kind":"Name","value":"industry"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"industries"}}]}}]}}]} as unknown as DocumentNode<PositionsQuery, PositionsQueryVariables>;
export const RecruiterWithCompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterWithCompany"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}},{"kind":"Field","name":{"kind":"Name","value":"company"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CompanyFields"}}]}}]}}]}},...RecruiterFieldsFragmentDoc.definitions,...CompanyFieldsFragmentDoc.definitions]} as unknown as DocumentNode<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>;
export const RecruiterWithoutCompanyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecruiterWithoutCompany"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}}]}}]}},...RecruiterFieldsFragmentDoc.definitions]} as unknown as DocumentNode<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>;
export const SignUpRecruiterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SignUpRecruiter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UserSignUpInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"companyInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CompanySignUpInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"signUpRecruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userInput"}}},{"kind":"Argument","name":{"kind":"Name","value":"companyInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"companyInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}}]}}]}},...RecruiterFieldsFragmentDoc.definitions]} as unknown as DocumentNode<SignUpRecruiterMutation, SignUpRecruiterMutationVariables>;
export const UpdateRecruiterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateRecruiter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"applicantRecruiterIntroInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ApplicantRecruiterIntroInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateRecruiter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"applicantRecruiterIntroInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"applicantRecruiterIntroInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RecruiterFields"}}]}}]}},...RecruiterFieldsFragmentDoc.definitions]} as unknown as DocumentNode<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>;
export const SkillsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Skills"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"skills"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"sortNameBy"},"value":{"kind":"EnumValue","value":"ASC"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<SkillsQuery, SkillsQueryVariables>;