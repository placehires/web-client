/* This file was generated based on "codegen.yml". Do not edit manually. */
/* eslint-disable */
import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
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
  /** A field whose value conforms with the standard mongodb object ID as described here: https://docs.mongodb.com/manual/reference/method/ObjectId/#ObjectId. Example: 5e5677d71bdc2ae76344968c */
  ObjectID: any;
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  DateTime: string;
  /** A field whose value conforms to the standard URL format as specified in RFC3986: https://www.ietf.org/rfc/rfc3986.txt. */
  URL: string;
  /** Integers that will have a value greater than 0. */
  PositiveInt: number;
  /** A field whose value conforms to the standard internet email address format as specified in RFC822: https://www.w3.org/Protocols/rfc822/. */
  EmailAddress: string;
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
  backgroundURL?: Maybe<Scalars['String']>;
  avatarURL?: Maybe<Scalars['String']>;
  seeking?: Maybe<Scalars['Boolean']>;
  resumeURL?: Maybe<Scalars['String']>;
  experience?: Maybe<Array<Experience>>;
  projects?: Maybe<Array<Project>>;
  education?: Maybe<Array<Education>>;
  skills?: Maybe<Array<Scalars['String']>>;
  jobCategories?: Maybe<Array<Scalars['String']>>;
};

/** Intro fields of applicant and recruiters */
export type ApplicantRecruiterIntroInput = {
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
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

/** A company on the platform */
export type Company = {
  __typename?: 'Company';
  _id: Scalars['ObjectID'];
  avatarURL?: Maybe<Scalars['String']>;
  backgroundURL?: Maybe<Scalars['String']>;
  name?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  headquarters?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  industry?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['URL']>;
  companySize?: Maybe<Scalars['Int']>;
  images?: Maybe<Array<Scalars['URL']>>;
};

export type CompanyBasicInfoInput = {
  name?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  headquarters?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  industry?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['URL']>;
  companySize?: Maybe<Scalars['Int']>;
  images?: Maybe<Array<Scalars['URL']>>;
};

/** Input to create a Company (when signing up a recruiter) */
export type CompanySignUpInput = {
  name: Scalars['String'];
  size: Scalars['PositiveInt'];
};


/** Education details */
export type Education = {
  __typename?: 'Education';
  _id: Scalars['ObjectID'];
  institution: Scalars['String'];
  degree: Scalars['String'];
  startYear: Scalars['Int'];
  endYear: Scalars['Int'];
  field: Scalars['String'];
  grade?: Maybe<Scalars['String']>;
};

/** User's education details */
export type EducationInput = {
  institution: Scalars['String'];
  degree: Scalars['String'];
  startYear: Scalars['Int'];
  endYear: Scalars['Int'];
  field: Scalars['String'];
  grade?: Maybe<Scalars['String']>;
};


/** Error codes for Apollo Errors */
export enum ErrorCode {
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  TOO_MANY_REQUESTS = 'TOO_MANY_REQUESTS'
}

/** Work experience details */
export type Experience = {
  __typename?: 'Experience';
  _id: Scalars['ObjectID'];
  companyName: Scalars['String'];
  description: Scalars['String'];
  startDate: Scalars['DateTime'];
  endDate?: Maybe<Scalars['DateTime']>;
};

/** User's work experience details */
export type ExperienceInput = {
  companyName: Scalars['String'];
  description: Scalars['String'];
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
  description?: Maybe<Scalars['String']>;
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
  active?: Maybe<Scalars['Boolean']>;
  position?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  location?: Maybe<Scalars['String']>;
  qualifications?: Maybe<Array<Maybe<Scalars['String']>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
  positionType?: Maybe<Scalars['String']>;
  duration?: Maybe<Scalars['Int']>;
  yearsOfExperience?: Maybe<Scalars['Int']>;
};

export type JobFieldsInput = {
  active?: Maybe<Scalars['Boolean']>;
  position?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  location?: Maybe<Scalars['String']>;
  qualifications?: Maybe<Array<Maybe<Scalars['String']>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
  positionType?: Maybe<Scalars['String']>;
  duration?: Maybe<Scalars['Int']>;
  yearsOfExperience?: Maybe<Scalars['Int']>;
};

/** A job template on the platform */
export type JobTemplate = {
  __typename?: 'JobTemplate';
  _id: Scalars['ObjectID'];
  position?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  responsibilities?: Maybe<Array<Maybe<Scalars['String']>>>;
  qualifications?: Maybe<Array<Maybe<Scalars['String']>>>;
  certifications?: Maybe<Array<Maybe<Scalars['String']>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type JobTemplateFieldsInput = {
  position?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  responsibilities?: Maybe<Array<Maybe<Scalars['String']>>>;
  qualifications?: Maybe<Array<Maybe<Scalars['String']>>>;
  certifications?: Maybe<Array<Maybe<Scalars['String']>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type Mutation = {
  __typename?: 'Mutation';
  /** Sign up an Admin user. Only another admin can do this. */
  signUpAdmin?: Maybe<Admin>;
  /** Sign up an Applicant user */
  signUpApplicant?: Maybe<Applicant>;
  /** Create applicant profile for existing firebase user (used with third party sign up) */
  createApplicantProfile?: Maybe<Applicant>;
  /** Update a specific applicant user profile details. Only provided fields will be updated */
  updateApplicant?: Maybe<Applicant>;
  /** Add a new experience record to applicant */
  addApplicantExperience?: Maybe<Experience>;
  /** Add a new education record to applicant */
  addApplicantEducation?: Maybe<Education>;
  /** Update an existing experience record from an applicant */
  updateApplicantExperience?: Maybe<Experience>;
  /** Update an existing education record from an applicant */
  updateApplicantEducation?: Maybe<Education>;
  /** Delete an existing experience record from an applicant */
  deleteApplicantExperience?: Maybe<Experience>;
  /** Delete an existing education record from an applicant */
  deleteApplicantEducation?: Maybe<Education>;
  /** Update seeking status of an applicant */
  updateSeekingStatus?: Maybe<Applicant>;
  /** Send application, change application status to under review */
  sendApplication?: Maybe<Application>;
  /** Remove application, used when applicant decides not to send the application */
  removeApplication?: Maybe<Application>;
  /** Update application status accordingly */
  updateApplicationStatus?: Maybe<Application>;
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
  /**
   * Create a billing portal session for a customer. Returns url of customer's
   * billing portal. Only users with stripe id allowed
   */
  createBillingPortalSession: Scalars['String'];
  /** Sign up a Recruiter user */
  signUpRecruiter?: Maybe<Recruiter>;
  /** Update the profile details of a specific recruiter user */
  updateRecruiter?: Maybe<Recruiter>;
  /** Update verified status, only allowed by admins */
  verifyRecruiter?: Maybe<Recruiter>;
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
  skills?: Maybe<Array<Scalars['String']>>;
};


export type MutationAddApplicantExperienceArgs = {
  experienceFields: ExperienceInput;
};


export type MutationAddApplicantEducationArgs = {
  educationFields: EducationInput;
};


export type MutationUpdateApplicantExperienceArgs = {
  id: Scalars['ID'];
  experienceFields: ExperienceInput;
};


export type MutationUpdateApplicantEducationArgs = {
  id: Scalars['ID'];
  educationFields: EducationInput;
};


export type MutationDeleteApplicantExperienceArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteApplicantEducationArgs = {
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
  description: Scalars['String'];
};


export type MutationUpdateIndustryArgs = {
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
};


export type MutationDeleteIndustryArgs = {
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
  /** Get a specific company on the platform */
  company?: Maybe<Company>;
  /** Get user feedback (paginated) */
  feedback?: Maybe<Array<Feedback>>;
  /** Get last user feedback */
  lastFeedback?: Maybe<Feedback>;
  /** Get a specific industry */
  industry?: Maybe<Industry>;
  /** Get all industries */
  industries?: Maybe<Array<Industry>>;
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
  /** Get a specific recruiter user on the platform */
  recruiter?: Maybe<Recruiter>;
  /** Get unverified recruiters on the platform. Admin users allowed only. */
  unverifiedRecruiters?: Maybe<Array<Recruiter>>;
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


export type QueryCompanyArgs = {
  id: Scalars['ID'];
};


export type QueryFeedbackArgs = {
  itemsPerPage: Scalars['PositiveInt'];
  page: Scalars['PositiveInt'];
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


export type QueryNotificationsArgs = {
  receiver: Scalars['ID'];
};


export type QueryRecruiterArgs = {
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
  backgroundURL?: Maybe<Scalars['String']>;
  avatarURL?: Maybe<Scalars['String']>;
  companyId: Scalars['ObjectID'];
  verified?: Maybe<Scalars['Boolean']>;
  company?: Maybe<Company>;
};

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
  email: Scalars['EmailAddress'];
  password: Scalars['String'];
  firstName: Scalars['String'];
  lastName: Scalars['String'];
};

export type ApplicantIntroFieldsFragment = (
  { __typename?: 'Applicant' }
  & Pick<Applicant, '_id' | 'firstName' | 'lastName' | 'summary' | 'avatarURL' | 'headline' | 'backgroundURL'>
);

export type EducationFieldsFragment = (
  { __typename?: 'Education' }
  & Pick<Education, '_id' | 'institution' | 'degree' | 'startYear' | 'endYear' | 'field' | 'grade'>
);

export type ExperienceFieldsFragment = (
  { __typename?: 'Experience' }
  & Pick<Experience, '_id' | 'companyName' | 'description' | 'startDate' | 'endDate'>
);

export type ApplicantFieldsFragment = (
  { __typename?: 'Applicant' }
  & Pick<Applicant, 'resumeURL' | 'seeking' | 'skills' | 'jobCategories'>
  & { education?: Maybe<Array<(
    { __typename?: 'Education' }
    & EducationFieldsFragment
  )>>, experience?: Maybe<Array<(
    { __typename?: 'Experience' }
    & ExperienceFieldsFragment
  )>> }
  & ApplicantIntroFieldsFragment
);

export type CompanyFieldsFragment = (
  { __typename?: 'Company' }
  & Pick<Company, '_id' | 'avatarURL' | 'backgroundURL' | 'name' | 'overview' | 'headquarters' | 'locations' | 'industry' | 'website' | 'companySize'>
);

export type RecruiterFieldsFragment = (
  { __typename?: 'Recruiter' }
  & Pick<Recruiter, '_id' | 'avatarURL' | 'backgroundURL' | 'firstName' | 'lastName' | 'summary' | 'headline' | 'companyId'>
);

export type NotificationFieldsFragment = (
  { __typename?: 'Notification' }
  & Pick<Notification, '_id' | 'message' | 'read' | 'sender' | 'createdAt' | 'redirectLink'>
);

export type JobFieldsFragment = (
  { __typename?: 'Job' }
  & Pick<Job, '_id' | 'position' | 'description' | 'location' | 'qualifications' | 'skills' | 'positionType' | 'duration' | 'yearsOfExperience' | 'companyId'>
);

export type FeedbackFieldsFragment = (
  { __typename?: 'Feedback' }
  & Pick<Feedback, '_id' | 'sender' | 'message' | 'rating'>
);

export type IssueFiledsFragment = (
  { __typename?: 'Issue' }
  & Pick<Issue, '_id' | 'sender' | 'message'>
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

export type UpdateApplicantSkillsMutationVariables = Exact<{
  skills?: Maybe<Array<Scalars['String']> | Scalars['String']>;
}>;


export type UpdateApplicantSkillsMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, '_id' | 'skills'>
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

export type UpdateSeekingStatusMutationVariables = Exact<{
  seeking: Scalars['Boolean'];
}>;


export type UpdateSeekingStatusMutation = (
  { __typename?: 'Mutation' }
  & { updateSeekingStatus?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, '_id' | 'seeking'>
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
      & Pick<Job, '_id' | 'recruiterId' | 'position' | 'companyId'>
      & { company?: Maybe<(
        { __typename?: 'Company' }
        & Pick<Company, '_id' | 'name' | 'avatarURL'>
      )> }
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
      & Pick<Job, '_id' | 'position' | 'location' | 'recruiterId' | 'companyId'>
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

export type CreateIssueMutationVariables = Exact<{
  message: Scalars['String'];
}>;


export type CreateIssueMutation = (
  { __typename?: 'Mutation' }
  & { createIssue: (
    { __typename?: 'Issue' }
    & IssueFiledsFragment
  ) }
);

export type JobBasicQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobBasicQuery = (
  { __typename?: 'Query' }
  & { job?: Maybe<(
    { __typename?: 'Job' }
    & Pick<Job, '_id' | 'position' | 'location'>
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

export const ApplicantIntroFieldsFragmentDoc = gql`
    fragment ApplicantIntroFields on Applicant {
  _id
  firstName
  lastName
  summary
  avatarURL
  headline
  backgroundURL
}
    `;
export const EducationFieldsFragmentDoc = gql`
    fragment EducationFields on Education {
  _id
  institution
  degree
  startYear
  endYear
  field
  grade
}
    `;
export const ExperienceFieldsFragmentDoc = gql`
    fragment ExperienceFields on Experience {
  _id
  companyName
  description
  startDate
  endDate
}
    `;
export const ApplicantFieldsFragmentDoc = gql`
    fragment ApplicantFields on Applicant {
  ...ApplicantIntroFields
  resumeURL
  seeking
  skills
  jobCategories
  education {
    ...EducationFields
  }
  experience {
    ...ExperienceFields
  }
}
    ${ApplicantIntroFieldsFragmentDoc}
${EducationFieldsFragmentDoc}
${ExperienceFieldsFragmentDoc}`;
export const CompanyFieldsFragmentDoc = gql`
    fragment CompanyFields on Company {
  _id
  avatarURL
  backgroundURL
  name
  overview
  headquarters
  locations
  industry
  website
  companySize
}
    `;
export const RecruiterFieldsFragmentDoc = gql`
    fragment RecruiterFields on Recruiter {
  _id
  avatarURL
  backgroundURL
  firstName
  lastName
  summary
  headline
  companyId
}
    `;
export const NotificationFieldsFragmentDoc = gql`
    fragment NotificationFields on Notification {
  _id
  message
  read
  sender
  createdAt
  redirectLink
}
    `;
export const JobFieldsFragmentDoc = gql`
    fragment JobFields on Job {
  _id
  position
  description
  location
  qualifications
  skills
  positionType
  duration
  yearsOfExperience
  companyId
}
    `;
export const FeedbackFieldsFragmentDoc = gql`
    fragment FeedbackFields on Feedback {
  _id
  sender
  message
  rating
}
    `;
export const IssueFiledsFragmentDoc = gql`
    fragment IssueFileds on Issue {
  _id
  sender
  message
}
    `;
export const ApplicantDocument = gql`
    query Applicant($id: ID!) {
  applicant(id: $id) {
    ...ApplicantFields
  }
}
    ${ApplicantFieldsFragmentDoc}`;

/**
 * __useApplicantQuery__
 *
 * To run a query within a React component, call `useApplicantQuery` and pass it any options that fit your needs.
 * When your component renders, `useApplicantQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useApplicantQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useApplicantQuery(baseOptions: Apollo.QueryHookOptions<ApplicantQuery, ApplicantQueryVariables>) {
        return Apollo.useQuery<ApplicantQuery, ApplicantQueryVariables>(ApplicantDocument, baseOptions);
      }
export function useApplicantLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ApplicantQuery, ApplicantQueryVariables>) {
          return Apollo.useLazyQuery<ApplicantQuery, ApplicantQueryVariables>(ApplicantDocument, baseOptions);
        }
export type ApplicantQueryHookResult = ReturnType<typeof useApplicantQuery>;
export type ApplicantLazyQueryHookResult = ReturnType<typeof useApplicantLazyQuery>;
export type ApplicantQueryResult = Apollo.QueryResult<ApplicantQuery, ApplicantQueryVariables>;
export const SignUpApplicantDocument = gql`
    mutation SignUpApplicant($signUpInput: UserSignUpInput!) {
  signUpApplicant(signUpInput: $signUpInput) {
    ...ApplicantIntroFields
  }
}
    ${ApplicantIntroFieldsFragmentDoc}`;
export type SignUpApplicantMutationFn = Apollo.MutationFunction<SignUpApplicantMutation, SignUpApplicantMutationVariables>;

/**
 * __useSignUpApplicantMutation__
 *
 * To run a mutation, you first call `useSignUpApplicantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignUpApplicantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signUpApplicantMutation, { data, loading, error }] = useSignUpApplicantMutation({
 *   variables: {
 *      signUpInput: // value for 'signUpInput'
 *   },
 * });
 */
export function useSignUpApplicantMutation(baseOptions?: Apollo.MutationHookOptions<SignUpApplicantMutation, SignUpApplicantMutationVariables>) {
        return Apollo.useMutation<SignUpApplicantMutation, SignUpApplicantMutationVariables>(SignUpApplicantDocument, baseOptions);
      }
export type SignUpApplicantMutationHookResult = ReturnType<typeof useSignUpApplicantMutation>;
export type SignUpApplicantMutationResult = Apollo.MutationResult<SignUpApplicantMutation>;
export type SignUpApplicantMutationOptions = Apollo.BaseMutationOptions<SignUpApplicantMutation, SignUpApplicantMutationVariables>;
export const CreateApplicantProfileDocument = gql`
    mutation CreateApplicantProfile($uid: String!) {
  createApplicantProfile(uid: $uid) {
    ...ApplicantIntroFields
  }
}
    ${ApplicantIntroFieldsFragmentDoc}`;
export type CreateApplicantProfileMutationFn = Apollo.MutationFunction<CreateApplicantProfileMutation, CreateApplicantProfileMutationVariables>;

/**
 * __useCreateApplicantProfileMutation__
 *
 * To run a mutation, you first call `useCreateApplicantProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateApplicantProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createApplicantProfileMutation, { data, loading, error }] = useCreateApplicantProfileMutation({
 *   variables: {
 *      uid: // value for 'uid'
 *   },
 * });
 */
export function useCreateApplicantProfileMutation(baseOptions?: Apollo.MutationHookOptions<CreateApplicantProfileMutation, CreateApplicantProfileMutationVariables>) {
        return Apollo.useMutation<CreateApplicantProfileMutation, CreateApplicantProfileMutationVariables>(CreateApplicantProfileDocument, baseOptions);
      }
export type CreateApplicantProfileMutationHookResult = ReturnType<typeof useCreateApplicantProfileMutation>;
export type CreateApplicantProfileMutationResult = Apollo.MutationResult<CreateApplicantProfileMutation>;
export type CreateApplicantProfileMutationOptions = Apollo.BaseMutationOptions<CreateApplicantProfileMutation, CreateApplicantProfileMutationVariables>;
export const UpdateApplicantIntroDocument = gql`
    mutation UpdateApplicantIntro($applicantRecruiterIntroInput: ApplicantRecruiterIntroInput!) {
  updateApplicant(applicantRecruiterIntroInput: $applicantRecruiterIntroInput) {
    ...ApplicantIntroFields
  }
}
    ${ApplicantIntroFieldsFragmentDoc}`;
export type UpdateApplicantIntroMutationFn = Apollo.MutationFunction<UpdateApplicantIntroMutation, UpdateApplicantIntroMutationVariables>;

/**
 * __useUpdateApplicantIntroMutation__
 *
 * To run a mutation, you first call `useUpdateApplicantIntroMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateApplicantIntroMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateApplicantIntroMutation, { data, loading, error }] = useUpdateApplicantIntroMutation({
 *   variables: {
 *      applicantRecruiterIntroInput: // value for 'applicantRecruiterIntroInput'
 *   },
 * });
 */
export function useUpdateApplicantIntroMutation(baseOptions?: Apollo.MutationHookOptions<UpdateApplicantIntroMutation, UpdateApplicantIntroMutationVariables>) {
        return Apollo.useMutation<UpdateApplicantIntroMutation, UpdateApplicantIntroMutationVariables>(UpdateApplicantIntroDocument, baseOptions);
      }
export type UpdateApplicantIntroMutationHookResult = ReturnType<typeof useUpdateApplicantIntroMutation>;
export type UpdateApplicantIntroMutationResult = Apollo.MutationResult<UpdateApplicantIntroMutation>;
export type UpdateApplicantIntroMutationOptions = Apollo.BaseMutationOptions<UpdateApplicantIntroMutation, UpdateApplicantIntroMutationVariables>;
export const UpdateApplicantResumeDocument = gql`
    mutation UpdateApplicantResume($resumeFile: Upload!) {
  updateApplicant(resumeFile: $resumeFile) {
    _id
    resumeURL
  }
}
    `;
export type UpdateApplicantResumeMutationFn = Apollo.MutationFunction<UpdateApplicantResumeMutation, UpdateApplicantResumeMutationVariables>;

/**
 * __useUpdateApplicantResumeMutation__
 *
 * To run a mutation, you first call `useUpdateApplicantResumeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateApplicantResumeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateApplicantResumeMutation, { data, loading, error }] = useUpdateApplicantResumeMutation({
 *   variables: {
 *      resumeFile: // value for 'resumeFile'
 *   },
 * });
 */
export function useUpdateApplicantResumeMutation(baseOptions?: Apollo.MutationHookOptions<UpdateApplicantResumeMutation, UpdateApplicantResumeMutationVariables>) {
        return Apollo.useMutation<UpdateApplicantResumeMutation, UpdateApplicantResumeMutationVariables>(UpdateApplicantResumeDocument, baseOptions);
      }
export type UpdateApplicantResumeMutationHookResult = ReturnType<typeof useUpdateApplicantResumeMutation>;
export type UpdateApplicantResumeMutationResult = Apollo.MutationResult<UpdateApplicantResumeMutation>;
export type UpdateApplicantResumeMutationOptions = Apollo.BaseMutationOptions<UpdateApplicantResumeMutation, UpdateApplicantResumeMutationVariables>;
export const UpdateApplicantSkillsDocument = gql`
    mutation UpdateApplicantSkills($skills: [String!]) {
  updateApplicant(skills: $skills) {
    _id
    skills
  }
}
    `;
export type UpdateApplicantSkillsMutationFn = Apollo.MutationFunction<UpdateApplicantSkillsMutation, UpdateApplicantSkillsMutationVariables>;

/**
 * __useUpdateApplicantSkillsMutation__
 *
 * To run a mutation, you first call `useUpdateApplicantSkillsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateApplicantSkillsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateApplicantSkillsMutation, { data, loading, error }] = useUpdateApplicantSkillsMutation({
 *   variables: {
 *      skills: // value for 'skills'
 *   },
 * });
 */
export function useUpdateApplicantSkillsMutation(baseOptions?: Apollo.MutationHookOptions<UpdateApplicantSkillsMutation, UpdateApplicantSkillsMutationVariables>) {
        return Apollo.useMutation<UpdateApplicantSkillsMutation, UpdateApplicantSkillsMutationVariables>(UpdateApplicantSkillsDocument, baseOptions);
      }
export type UpdateApplicantSkillsMutationHookResult = ReturnType<typeof useUpdateApplicantSkillsMutation>;
export type UpdateApplicantSkillsMutationResult = Apollo.MutationResult<UpdateApplicantSkillsMutation>;
export type UpdateApplicantSkillsMutationOptions = Apollo.BaseMutationOptions<UpdateApplicantSkillsMutation, UpdateApplicantSkillsMutationVariables>;
export const UpdateApplicantExperienceDocument = gql`
    mutation UpdateApplicantExperience($id: ID!, $experienceFields: ExperienceInput!) {
  updateApplicantExperience(id: $id, experienceFields: $experienceFields) {
    ...ExperienceFields
  }
}
    ${ExperienceFieldsFragmentDoc}`;
export type UpdateApplicantExperienceMutationFn = Apollo.MutationFunction<UpdateApplicantExperienceMutation, UpdateApplicantExperienceMutationVariables>;

/**
 * __useUpdateApplicantExperienceMutation__
 *
 * To run a mutation, you first call `useUpdateApplicantExperienceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateApplicantExperienceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateApplicantExperienceMutation, { data, loading, error }] = useUpdateApplicantExperienceMutation({
 *   variables: {
 *      id: // value for 'id'
 *      experienceFields: // value for 'experienceFields'
 *   },
 * });
 */
export function useUpdateApplicantExperienceMutation(baseOptions?: Apollo.MutationHookOptions<UpdateApplicantExperienceMutation, UpdateApplicantExperienceMutationVariables>) {
        return Apollo.useMutation<UpdateApplicantExperienceMutation, UpdateApplicantExperienceMutationVariables>(UpdateApplicantExperienceDocument, baseOptions);
      }
export type UpdateApplicantExperienceMutationHookResult = ReturnType<typeof useUpdateApplicantExperienceMutation>;
export type UpdateApplicantExperienceMutationResult = Apollo.MutationResult<UpdateApplicantExperienceMutation>;
export type UpdateApplicantExperienceMutationOptions = Apollo.BaseMutationOptions<UpdateApplicantExperienceMutation, UpdateApplicantExperienceMutationVariables>;
export const DeleteApplicantExperienceDocument = gql`
    mutation DeleteApplicantExperience($id: ID!) {
  deleteApplicantExperience(id: $id) {
    ...ExperienceFields
  }
}
    ${ExperienceFieldsFragmentDoc}`;
export type DeleteApplicantExperienceMutationFn = Apollo.MutationFunction<DeleteApplicantExperienceMutation, DeleteApplicantExperienceMutationVariables>;

/**
 * __useDeleteApplicantExperienceMutation__
 *
 * To run a mutation, you first call `useDeleteApplicantExperienceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteApplicantExperienceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteApplicantExperienceMutation, { data, loading, error }] = useDeleteApplicantExperienceMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteApplicantExperienceMutation(baseOptions?: Apollo.MutationHookOptions<DeleteApplicantExperienceMutation, DeleteApplicantExperienceMutationVariables>) {
        return Apollo.useMutation<DeleteApplicantExperienceMutation, DeleteApplicantExperienceMutationVariables>(DeleteApplicantExperienceDocument, baseOptions);
      }
export type DeleteApplicantExperienceMutationHookResult = ReturnType<typeof useDeleteApplicantExperienceMutation>;
export type DeleteApplicantExperienceMutationResult = Apollo.MutationResult<DeleteApplicantExperienceMutation>;
export type DeleteApplicantExperienceMutationOptions = Apollo.BaseMutationOptions<DeleteApplicantExperienceMutation, DeleteApplicantExperienceMutationVariables>;
export const AddApplicantEducationDocument = gql`
    mutation AddApplicantEducation($educationFields: EducationInput!) {
  addApplicantEducation(educationFields: $educationFields) {
    ...EducationFields
  }
}
    ${EducationFieldsFragmentDoc}`;
export type AddApplicantEducationMutationFn = Apollo.MutationFunction<AddApplicantEducationMutation, AddApplicantEducationMutationVariables>;

/**
 * __useAddApplicantEducationMutation__
 *
 * To run a mutation, you first call `useAddApplicantEducationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddApplicantEducationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addApplicantEducationMutation, { data, loading, error }] = useAddApplicantEducationMutation({
 *   variables: {
 *      educationFields: // value for 'educationFields'
 *   },
 * });
 */
export function useAddApplicantEducationMutation(baseOptions?: Apollo.MutationHookOptions<AddApplicantEducationMutation, AddApplicantEducationMutationVariables>) {
        return Apollo.useMutation<AddApplicantEducationMutation, AddApplicantEducationMutationVariables>(AddApplicantEducationDocument, baseOptions);
      }
export type AddApplicantEducationMutationHookResult = ReturnType<typeof useAddApplicantEducationMutation>;
export type AddApplicantEducationMutationResult = Apollo.MutationResult<AddApplicantEducationMutation>;
export type AddApplicantEducationMutationOptions = Apollo.BaseMutationOptions<AddApplicantEducationMutation, AddApplicantEducationMutationVariables>;
export const UpdateApplicantEducationDocument = gql`
    mutation UpdateApplicantEducation($id: ID!, $educationFields: EducationInput!) {
  updateApplicantEducation(id: $id, educationFields: $educationFields) {
    ...EducationFields
  }
}
    ${EducationFieldsFragmentDoc}`;
export type UpdateApplicantEducationMutationFn = Apollo.MutationFunction<UpdateApplicantEducationMutation, UpdateApplicantEducationMutationVariables>;

/**
 * __useUpdateApplicantEducationMutation__
 *
 * To run a mutation, you first call `useUpdateApplicantEducationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateApplicantEducationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateApplicantEducationMutation, { data, loading, error }] = useUpdateApplicantEducationMutation({
 *   variables: {
 *      id: // value for 'id'
 *      educationFields: // value for 'educationFields'
 *   },
 * });
 */
export function useUpdateApplicantEducationMutation(baseOptions?: Apollo.MutationHookOptions<UpdateApplicantEducationMutation, UpdateApplicantEducationMutationVariables>) {
        return Apollo.useMutation<UpdateApplicantEducationMutation, UpdateApplicantEducationMutationVariables>(UpdateApplicantEducationDocument, baseOptions);
      }
export type UpdateApplicantEducationMutationHookResult = ReturnType<typeof useUpdateApplicantEducationMutation>;
export type UpdateApplicantEducationMutationResult = Apollo.MutationResult<UpdateApplicantEducationMutation>;
export type UpdateApplicantEducationMutationOptions = Apollo.BaseMutationOptions<UpdateApplicantEducationMutation, UpdateApplicantEducationMutationVariables>;
export const DeleteApplicantEducationDocument = gql`
    mutation DeleteApplicantEducation($id: ID!) {
  deleteApplicantEducation(id: $id) {
    ...EducationFields
  }
}
    ${EducationFieldsFragmentDoc}`;
export type DeleteApplicantEducationMutationFn = Apollo.MutationFunction<DeleteApplicantEducationMutation, DeleteApplicantEducationMutationVariables>;

/**
 * __useDeleteApplicantEducationMutation__
 *
 * To run a mutation, you first call `useDeleteApplicantEducationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteApplicantEducationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteApplicantEducationMutation, { data, loading, error }] = useDeleteApplicantEducationMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteApplicantEducationMutation(baseOptions?: Apollo.MutationHookOptions<DeleteApplicantEducationMutation, DeleteApplicantEducationMutationVariables>) {
        return Apollo.useMutation<DeleteApplicantEducationMutation, DeleteApplicantEducationMutationVariables>(DeleteApplicantEducationDocument, baseOptions);
      }
export type DeleteApplicantEducationMutationHookResult = ReturnType<typeof useDeleteApplicantEducationMutation>;
export type DeleteApplicantEducationMutationResult = Apollo.MutationResult<DeleteApplicantEducationMutation>;
export type DeleteApplicantEducationMutationOptions = Apollo.BaseMutationOptions<DeleteApplicantEducationMutation, DeleteApplicantEducationMutationVariables>;
export const AddApplicantExperienceDocument = gql`
    mutation AddApplicantExperience($experienceFields: ExperienceInput!) {
  addApplicantExperience(experienceFields: $experienceFields) {
    ...ExperienceFields
  }
}
    ${ExperienceFieldsFragmentDoc}`;
export type AddApplicantExperienceMutationFn = Apollo.MutationFunction<AddApplicantExperienceMutation, AddApplicantExperienceMutationVariables>;

/**
 * __useAddApplicantExperienceMutation__
 *
 * To run a mutation, you first call `useAddApplicantExperienceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddApplicantExperienceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addApplicantExperienceMutation, { data, loading, error }] = useAddApplicantExperienceMutation({
 *   variables: {
 *      experienceFields: // value for 'experienceFields'
 *   },
 * });
 */
export function useAddApplicantExperienceMutation(baseOptions?: Apollo.MutationHookOptions<AddApplicantExperienceMutation, AddApplicantExperienceMutationVariables>) {
        return Apollo.useMutation<AddApplicantExperienceMutation, AddApplicantExperienceMutationVariables>(AddApplicantExperienceDocument, baseOptions);
      }
export type AddApplicantExperienceMutationHookResult = ReturnType<typeof useAddApplicantExperienceMutation>;
export type AddApplicantExperienceMutationResult = Apollo.MutationResult<AddApplicantExperienceMutation>;
export type AddApplicantExperienceMutationOptions = Apollo.BaseMutationOptions<AddApplicantExperienceMutation, AddApplicantExperienceMutationVariables>;
export const UpdateSeekingStatusDocument = gql`
    mutation UpdateSeekingStatus($seeking: Boolean!) {
  updateSeekingStatus(seeking: $seeking) {
    _id
    seeking
  }
}
    `;
export type UpdateSeekingStatusMutationFn = Apollo.MutationFunction<UpdateSeekingStatusMutation, UpdateSeekingStatusMutationVariables>;

/**
 * __useUpdateSeekingStatusMutation__
 *
 * To run a mutation, you first call `useUpdateSeekingStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSeekingStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSeekingStatusMutation, { data, loading, error }] = useUpdateSeekingStatusMutation({
 *   variables: {
 *      seeking: // value for 'seeking'
 *   },
 * });
 */
export function useUpdateSeekingStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateSeekingStatusMutation, UpdateSeekingStatusMutationVariables>) {
        return Apollo.useMutation<UpdateSeekingStatusMutation, UpdateSeekingStatusMutationVariables>(UpdateSeekingStatusDocument, baseOptions);
      }
export type UpdateSeekingStatusMutationHookResult = ReturnType<typeof useUpdateSeekingStatusMutation>;
export type UpdateSeekingStatusMutationResult = Apollo.MutationResult<UpdateSeekingStatusMutation>;
export type UpdateSeekingStatusMutationOptions = Apollo.BaseMutationOptions<UpdateSeekingStatusMutation, UpdateSeekingStatusMutationVariables>;
export const ApplicantApplicationsDocument = gql`
    query ApplicantApplications {
  applicantApplications {
    _id
    status
    job {
      _id
      recruiterId
      position
      companyId
      company {
        _id
        name
        avatarURL
      }
    }
  }
}
    `;

/**
 * __useApplicantApplicationsQuery__
 *
 * To run a query within a React component, call `useApplicantApplicationsQuery` and pass it any options that fit your needs.
 * When your component renders, `useApplicantApplicationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useApplicantApplicationsQuery({
 *   variables: {
 *   },
 * });
 */
export function useApplicantApplicationsQuery(baseOptions?: Apollo.QueryHookOptions<ApplicantApplicationsQuery, ApplicantApplicationsQueryVariables>) {
        return Apollo.useQuery<ApplicantApplicationsQuery, ApplicantApplicationsQueryVariables>(ApplicantApplicationsDocument, baseOptions);
      }
export function useApplicantApplicationsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ApplicantApplicationsQuery, ApplicantApplicationsQueryVariables>) {
          return Apollo.useLazyQuery<ApplicantApplicationsQuery, ApplicantApplicationsQueryVariables>(ApplicantApplicationsDocument, baseOptions);
        }
export type ApplicantApplicationsQueryHookResult = ReturnType<typeof useApplicantApplicationsQuery>;
export type ApplicantApplicationsLazyQueryHookResult = ReturnType<typeof useApplicantApplicationsLazyQuery>;
export type ApplicantApplicationsQueryResult = Apollo.QueryResult<ApplicantApplicationsQuery, ApplicantApplicationsQueryVariables>;
export const RecruiterApplicationsDocument = gql`
    query RecruiterApplications($jobId: ID!) {
  recruiterApplications(jobId: $jobId) {
    _id
    status
    applicant {
      _id
      avatarURL
      firstName
      lastName
    }
  }
}
    `;

/**
 * __useRecruiterApplicationsQuery__
 *
 * To run a query within a React component, call `useRecruiterApplicationsQuery` and pass it any options that fit your needs.
 * When your component renders, `useRecruiterApplicationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRecruiterApplicationsQuery({
 *   variables: {
 *      jobId: // value for 'jobId'
 *   },
 * });
 */
export function useRecruiterApplicationsQuery(baseOptions: Apollo.QueryHookOptions<RecruiterApplicationsQuery, RecruiterApplicationsQueryVariables>) {
        return Apollo.useQuery<RecruiterApplicationsQuery, RecruiterApplicationsQueryVariables>(RecruiterApplicationsDocument, baseOptions);
      }
export function useRecruiterApplicationsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RecruiterApplicationsQuery, RecruiterApplicationsQueryVariables>) {
          return Apollo.useLazyQuery<RecruiterApplicationsQuery, RecruiterApplicationsQueryVariables>(RecruiterApplicationsDocument, baseOptions);
        }
export type RecruiterApplicationsQueryHookResult = ReturnType<typeof useRecruiterApplicationsQuery>;
export type RecruiterApplicationsLazyQueryHookResult = ReturnType<typeof useRecruiterApplicationsLazyQuery>;
export type RecruiterApplicationsQueryResult = Apollo.QueryResult<RecruiterApplicationsQuery, RecruiterApplicationsQueryVariables>;
export const RecruiterApplicationsByStatusDocument = gql`
    query RecruiterApplicationsByStatus($status: ApplicationStatus!) {
  recruiterApplicationsByStatus(status: $status) {
    _id
    status
    applicant {
      _id
      avatarURL
      firstName
      lastName
    }
    job {
      _id
      position
      location
      recruiterId
      companyId
    }
  }
}
    `;

/**
 * __useRecruiterApplicationsByStatusQuery__
 *
 * To run a query within a React component, call `useRecruiterApplicationsByStatusQuery` and pass it any options that fit your needs.
 * When your component renders, `useRecruiterApplicationsByStatusQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRecruiterApplicationsByStatusQuery({
 *   variables: {
 *      status: // value for 'status'
 *   },
 * });
 */
export function useRecruiterApplicationsByStatusQuery(baseOptions: Apollo.QueryHookOptions<RecruiterApplicationsByStatusQuery, RecruiterApplicationsByStatusQueryVariables>) {
        return Apollo.useQuery<RecruiterApplicationsByStatusQuery, RecruiterApplicationsByStatusQueryVariables>(RecruiterApplicationsByStatusDocument, baseOptions);
      }
export function useRecruiterApplicationsByStatusLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RecruiterApplicationsByStatusQuery, RecruiterApplicationsByStatusQueryVariables>) {
          return Apollo.useLazyQuery<RecruiterApplicationsByStatusQuery, RecruiterApplicationsByStatusQueryVariables>(RecruiterApplicationsByStatusDocument, baseOptions);
        }
export type RecruiterApplicationsByStatusQueryHookResult = ReturnType<typeof useRecruiterApplicationsByStatusQuery>;
export type RecruiterApplicationsByStatusLazyQueryHookResult = ReturnType<typeof useRecruiterApplicationsByStatusLazyQuery>;
export type RecruiterApplicationsByStatusQueryResult = Apollo.QueryResult<RecruiterApplicationsByStatusQuery, RecruiterApplicationsByStatusQueryVariables>;
export const SendApplicationDocument = gql`
    mutation SendApplication($id: ID!) {
  sendApplication(id: $id) {
    _id
    status
  }
}
    `;
export type SendApplicationMutationFn = Apollo.MutationFunction<SendApplicationMutation, SendApplicationMutationVariables>;

/**
 * __useSendApplicationMutation__
 *
 * To run a mutation, you first call `useSendApplicationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSendApplicationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [sendApplicationMutation, { data, loading, error }] = useSendApplicationMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSendApplicationMutation(baseOptions?: Apollo.MutationHookOptions<SendApplicationMutation, SendApplicationMutationVariables>) {
        return Apollo.useMutation<SendApplicationMutation, SendApplicationMutationVariables>(SendApplicationDocument, baseOptions);
      }
export type SendApplicationMutationHookResult = ReturnType<typeof useSendApplicationMutation>;
export type SendApplicationMutationResult = Apollo.MutationResult<SendApplicationMutation>;
export type SendApplicationMutationOptions = Apollo.BaseMutationOptions<SendApplicationMutation, SendApplicationMutationVariables>;
export const RemoveApplicationDocument = gql`
    mutation RemoveApplication($id: ID!) {
  removeApplication(id: $id) {
    _id
  }
}
    `;
export type RemoveApplicationMutationFn = Apollo.MutationFunction<RemoveApplicationMutation, RemoveApplicationMutationVariables>;

/**
 * __useRemoveApplicationMutation__
 *
 * To run a mutation, you first call `useRemoveApplicationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveApplicationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeApplicationMutation, { data, loading, error }] = useRemoveApplicationMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRemoveApplicationMutation(baseOptions?: Apollo.MutationHookOptions<RemoveApplicationMutation, RemoveApplicationMutationVariables>) {
        return Apollo.useMutation<RemoveApplicationMutation, RemoveApplicationMutationVariables>(RemoveApplicationDocument, baseOptions);
      }
export type RemoveApplicationMutationHookResult = ReturnType<typeof useRemoveApplicationMutation>;
export type RemoveApplicationMutationResult = Apollo.MutationResult<RemoveApplicationMutation>;
export type RemoveApplicationMutationOptions = Apollo.BaseMutationOptions<RemoveApplicationMutation, RemoveApplicationMutationVariables>;
export const UpdateApplicationStatusDocument = gql`
    mutation UpdateApplicationStatus($id: ID!, $status: ApplicationStatus!) {
  updateApplicationStatus(id: $id, status: $status) {
    _id
  }
}
    `;
export type UpdateApplicationStatusMutationFn = Apollo.MutationFunction<UpdateApplicationStatusMutation, UpdateApplicationStatusMutationVariables>;

/**
 * __useUpdateApplicationStatusMutation__
 *
 * To run a mutation, you first call `useUpdateApplicationStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateApplicationStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateApplicationStatusMutation, { data, loading, error }] = useUpdateApplicationStatusMutation({
 *   variables: {
 *      id: // value for 'id'
 *      status: // value for 'status'
 *   },
 * });
 */
export function useUpdateApplicationStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateApplicationStatusMutation, UpdateApplicationStatusMutationVariables>) {
        return Apollo.useMutation<UpdateApplicationStatusMutation, UpdateApplicationStatusMutationVariables>(UpdateApplicationStatusDocument, baseOptions);
      }
export type UpdateApplicationStatusMutationHookResult = ReturnType<typeof useUpdateApplicationStatusMutation>;
export type UpdateApplicationStatusMutationResult = Apollo.MutationResult<UpdateApplicationStatusMutation>;
export type UpdateApplicationStatusMutationOptions = Apollo.BaseMutationOptions<UpdateApplicationStatusMutation, UpdateApplicationStatusMutationVariables>;
export const SelectForInterviewDocument = gql`
    mutation SelectForInterview($id: ID!) {
  updateApplicationStatus(id: $id, status: SELECTED_FOR_INTERVIEW) {
    _id
  }
}
    `;
export type SelectForInterviewMutationFn = Apollo.MutationFunction<SelectForInterviewMutation, SelectForInterviewMutationVariables>;

/**
 * __useSelectForInterviewMutation__
 *
 * To run a mutation, you first call `useSelectForInterviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSelectForInterviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [selectForInterviewMutation, { data, loading, error }] = useSelectForInterviewMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSelectForInterviewMutation(baseOptions?: Apollo.MutationHookOptions<SelectForInterviewMutation, SelectForInterviewMutationVariables>) {
        return Apollo.useMutation<SelectForInterviewMutation, SelectForInterviewMutationVariables>(SelectForInterviewDocument, baseOptions);
      }
export type SelectForInterviewMutationHookResult = ReturnType<typeof useSelectForInterviewMutation>;
export type SelectForInterviewMutationResult = Apollo.MutationResult<SelectForInterviewMutation>;
export type SelectForInterviewMutationOptions = Apollo.BaseMutationOptions<SelectForInterviewMutation, SelectForInterviewMutationVariables>;
export const HireApplicantDocument = gql`
    mutation HireApplicant($id: ID!) {
  updateApplicationStatus(id: $id, status: HIRED) {
    _id
  }
}
    `;
export type HireApplicantMutationFn = Apollo.MutationFunction<HireApplicantMutation, HireApplicantMutationVariables>;

/**
 * __useHireApplicantMutation__
 *
 * To run a mutation, you first call `useHireApplicantMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useHireApplicantMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [hireApplicantMutation, { data, loading, error }] = useHireApplicantMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useHireApplicantMutation(baseOptions?: Apollo.MutationHookOptions<HireApplicantMutation, HireApplicantMutationVariables>) {
        return Apollo.useMutation<HireApplicantMutation, HireApplicantMutationVariables>(HireApplicantDocument, baseOptions);
      }
export type HireApplicantMutationHookResult = ReturnType<typeof useHireApplicantMutation>;
export type HireApplicantMutationResult = Apollo.MutationResult<HireApplicantMutation>;
export type HireApplicantMutationOptions = Apollo.BaseMutationOptions<HireApplicantMutation, HireApplicantMutationVariables>;
export const CompanyDocument = gql`
    query Company($id: ID!) {
  company(id: $id) {
    ...CompanyFields
  }
}
    ${CompanyFieldsFragmentDoc}`;

/**
 * __useCompanyQuery__
 *
 * To run a query within a React component, call `useCompanyQuery` and pass it any options that fit your needs.
 * When your component renders, `useCompanyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCompanyQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useCompanyQuery(baseOptions: Apollo.QueryHookOptions<CompanyQuery, CompanyQueryVariables>) {
        return Apollo.useQuery<CompanyQuery, CompanyQueryVariables>(CompanyDocument, baseOptions);
      }
export function useCompanyLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CompanyQuery, CompanyQueryVariables>) {
          return Apollo.useLazyQuery<CompanyQuery, CompanyQueryVariables>(CompanyDocument, baseOptions);
        }
export type CompanyQueryHookResult = ReturnType<typeof useCompanyQuery>;
export type CompanyLazyQueryHookResult = ReturnType<typeof useCompanyLazyQuery>;
export type CompanyQueryResult = Apollo.QueryResult<CompanyQuery, CompanyQueryVariables>;
export const UpdateCompanyDocument = gql`
    mutation UpdateCompany($id: ID!, $avatarFile: Upload, $backgroundFile: Upload, $basicInfo: CompanyBasicInfoInput) {
  updateCompany(id: $id, avatarFile: $avatarFile, backgroundFile: $backgroundFile, basicInfo: $basicInfo) {
    ...CompanyFields
  }
}
    ${CompanyFieldsFragmentDoc}`;
export type UpdateCompanyMutationFn = Apollo.MutationFunction<UpdateCompanyMutation, UpdateCompanyMutationVariables>;

/**
 * __useUpdateCompanyMutation__
 *
 * To run a mutation, you first call `useUpdateCompanyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCompanyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCompanyMutation, { data, loading, error }] = useUpdateCompanyMutation({
 *   variables: {
 *      id: // value for 'id'
 *      avatarFile: // value for 'avatarFile'
 *      backgroundFile: // value for 'backgroundFile'
 *      basicInfo: // value for 'basicInfo'
 *   },
 * });
 */
export function useUpdateCompanyMutation(baseOptions?: Apollo.MutationHookOptions<UpdateCompanyMutation, UpdateCompanyMutationVariables>) {
        return Apollo.useMutation<UpdateCompanyMutation, UpdateCompanyMutationVariables>(UpdateCompanyDocument, baseOptions);
      }
export type UpdateCompanyMutationHookResult = ReturnType<typeof useUpdateCompanyMutation>;
export type UpdateCompanyMutationResult = Apollo.MutationResult<UpdateCompanyMutation>;
export type UpdateCompanyMutationOptions = Apollo.BaseMutationOptions<UpdateCompanyMutation, UpdateCompanyMutationVariables>;
export const LastFeedbackDocument = gql`
    query LastFeedback {
  lastFeedback {
    createdAt
  }
}
    `;

/**
 * __useLastFeedbackQuery__
 *
 * To run a query within a React component, call `useLastFeedbackQuery` and pass it any options that fit your needs.
 * When your component renders, `useLastFeedbackQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLastFeedbackQuery({
 *   variables: {
 *   },
 * });
 */
export function useLastFeedbackQuery(baseOptions?: Apollo.QueryHookOptions<LastFeedbackQuery, LastFeedbackQueryVariables>) {
        return Apollo.useQuery<LastFeedbackQuery, LastFeedbackQueryVariables>(LastFeedbackDocument, baseOptions);
      }
export function useLastFeedbackLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<LastFeedbackQuery, LastFeedbackQueryVariables>) {
          return Apollo.useLazyQuery<LastFeedbackQuery, LastFeedbackQueryVariables>(LastFeedbackDocument, baseOptions);
        }
export type LastFeedbackQueryHookResult = ReturnType<typeof useLastFeedbackQuery>;
export type LastFeedbackLazyQueryHookResult = ReturnType<typeof useLastFeedbackLazyQuery>;
export type LastFeedbackQueryResult = Apollo.QueryResult<LastFeedbackQuery, LastFeedbackQueryVariables>;
export const CreateFeedbackDocument = gql`
    mutation CreateFeedback($message: String!, $rating: PositiveInt!) {
  createFeedback(message: $message, rating: $rating) {
    ...FeedbackFields
  }
}
    ${FeedbackFieldsFragmentDoc}`;
export type CreateFeedbackMutationFn = Apollo.MutationFunction<CreateFeedbackMutation, CreateFeedbackMutationVariables>;

/**
 * __useCreateFeedbackMutation__
 *
 * To run a mutation, you first call `useCreateFeedbackMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateFeedbackMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createFeedbackMutation, { data, loading, error }] = useCreateFeedbackMutation({
 *   variables: {
 *      message: // value for 'message'
 *      rating: // value for 'rating'
 *   },
 * });
 */
export function useCreateFeedbackMutation(baseOptions?: Apollo.MutationHookOptions<CreateFeedbackMutation, CreateFeedbackMutationVariables>) {
        return Apollo.useMutation<CreateFeedbackMutation, CreateFeedbackMutationVariables>(CreateFeedbackDocument, baseOptions);
      }
export type CreateFeedbackMutationHookResult = ReturnType<typeof useCreateFeedbackMutation>;
export type CreateFeedbackMutationResult = Apollo.MutationResult<CreateFeedbackMutation>;
export type CreateFeedbackMutationOptions = Apollo.BaseMutationOptions<CreateFeedbackMutation, CreateFeedbackMutationVariables>;
export const CreateIssueDocument = gql`
    mutation CreateIssue($message: String!) {
  createIssue(message: $message) {
    ...IssueFileds
  }
}
    ${IssueFiledsFragmentDoc}`;
export type CreateIssueMutationFn = Apollo.MutationFunction<CreateIssueMutation, CreateIssueMutationVariables>;

/**
 * __useCreateIssueMutation__
 *
 * To run a mutation, you first call `useCreateIssueMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateIssueMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createIssueMutation, { data, loading, error }] = useCreateIssueMutation({
 *   variables: {
 *      message: // value for 'message'
 *   },
 * });
 */
export function useCreateIssueMutation(baseOptions?: Apollo.MutationHookOptions<CreateIssueMutation, CreateIssueMutationVariables>) {
        return Apollo.useMutation<CreateIssueMutation, CreateIssueMutationVariables>(CreateIssueDocument, baseOptions);
      }
export type CreateIssueMutationHookResult = ReturnType<typeof useCreateIssueMutation>;
export type CreateIssueMutationResult = Apollo.MutationResult<CreateIssueMutation>;
export type CreateIssueMutationOptions = Apollo.BaseMutationOptions<CreateIssueMutation, CreateIssueMutationVariables>;
export const JobBasicDocument = gql`
    query JobBasic($id: ID!) {
  job(id: $id) {
    _id
    position
    location
  }
}
    `;

/**
 * __useJobBasicQuery__
 *
 * To run a query within a React component, call `useJobBasicQuery` and pass it any options that fit your needs.
 * When your component renders, `useJobBasicQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useJobBasicQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useJobBasicQuery(baseOptions: Apollo.QueryHookOptions<JobBasicQuery, JobBasicQueryVariables>) {
        return Apollo.useQuery<JobBasicQuery, JobBasicQueryVariables>(JobBasicDocument, baseOptions);
      }
export function useJobBasicLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<JobBasicQuery, JobBasicQueryVariables>) {
          return Apollo.useLazyQuery<JobBasicQuery, JobBasicQueryVariables>(JobBasicDocument, baseOptions);
        }
export type JobBasicQueryHookResult = ReturnType<typeof useJobBasicQuery>;
export type JobBasicLazyQueryHookResult = ReturnType<typeof useJobBasicLazyQuery>;
export type JobBasicQueryResult = Apollo.QueryResult<JobBasicQuery, JobBasicQueryVariables>;
export const JobWithCompanyDocument = gql`
    query JobWithCompany($id: ID!) {
  job(id: $id) {
    ...JobFields
    company {
      _id
      avatarURL
      backgroundURL
      name
    }
    recruiterId
  }
}
    ${JobFieldsFragmentDoc}`;

/**
 * __useJobWithCompanyQuery__
 *
 * To run a query within a React component, call `useJobWithCompanyQuery` and pass it any options that fit your needs.
 * When your component renders, `useJobWithCompanyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useJobWithCompanyQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useJobWithCompanyQuery(baseOptions: Apollo.QueryHookOptions<JobWithCompanyQuery, JobWithCompanyQueryVariables>) {
        return Apollo.useQuery<JobWithCompanyQuery, JobWithCompanyQueryVariables>(JobWithCompanyDocument, baseOptions);
      }
export function useJobWithCompanyLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<JobWithCompanyQuery, JobWithCompanyQueryVariables>) {
          return Apollo.useLazyQuery<JobWithCompanyQuery, JobWithCompanyQueryVariables>(JobWithCompanyDocument, baseOptions);
        }
export type JobWithCompanyQueryHookResult = ReturnType<typeof useJobWithCompanyQuery>;
export type JobWithCompanyLazyQueryHookResult = ReturnType<typeof useJobWithCompanyLazyQuery>;
export type JobWithCompanyQueryResult = Apollo.QueryResult<JobWithCompanyQuery, JobWithCompanyQueryVariables>;
export const CreateJobDocument = gql`
    mutation CreateJob($jobFields: JobFieldsInput!) {
  createJob(jobFields: $jobFields) {
    ...JobFields
  }
}
    ${JobFieldsFragmentDoc}`;
export type CreateJobMutationFn = Apollo.MutationFunction<CreateJobMutation, CreateJobMutationVariables>;

/**
 * __useCreateJobMutation__
 *
 * To run a mutation, you first call `useCreateJobMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateJobMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createJobMutation, { data, loading, error }] = useCreateJobMutation({
 *   variables: {
 *      jobFields: // value for 'jobFields'
 *   },
 * });
 */
export function useCreateJobMutation(baseOptions?: Apollo.MutationHookOptions<CreateJobMutation, CreateJobMutationVariables>) {
        return Apollo.useMutation<CreateJobMutation, CreateJobMutationVariables>(CreateJobDocument, baseOptions);
      }
export type CreateJobMutationHookResult = ReturnType<typeof useCreateJobMutation>;
export type CreateJobMutationResult = Apollo.MutationResult<CreateJobMutation>;
export type CreateJobMutationOptions = Apollo.BaseMutationOptions<CreateJobMutation, CreateJobMutationVariables>;
export const RecruiterJobsDocument = gql`
    query RecruiterJobs {
  recruiterJobs {
    ...JobFields
  }
}
    ${JobFieldsFragmentDoc}`;

/**
 * __useRecruiterJobsQuery__
 *
 * To run a query within a React component, call `useRecruiterJobsQuery` and pass it any options that fit your needs.
 * When your component renders, `useRecruiterJobsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRecruiterJobsQuery({
 *   variables: {
 *   },
 * });
 */
export function useRecruiterJobsQuery(baseOptions?: Apollo.QueryHookOptions<RecruiterJobsQuery, RecruiterJobsQueryVariables>) {
        return Apollo.useQuery<RecruiterJobsQuery, RecruiterJobsQueryVariables>(RecruiterJobsDocument, baseOptions);
      }
export function useRecruiterJobsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RecruiterJobsQuery, RecruiterJobsQueryVariables>) {
          return Apollo.useLazyQuery<RecruiterJobsQuery, RecruiterJobsQueryVariables>(RecruiterJobsDocument, baseOptions);
        }
export type RecruiterJobsQueryHookResult = ReturnType<typeof useRecruiterJobsQuery>;
export type RecruiterJobsLazyQueryHookResult = ReturnType<typeof useRecruiterJobsLazyQuery>;
export type RecruiterJobsQueryResult = Apollo.QueryResult<RecruiterJobsQuery, RecruiterJobsQueryVariables>;
export const NotificationsDocument = gql`
    query Notifications($receiver: ID!) {
  notifications(receiver: $receiver) {
    ...NotificationFields
  }
}
    ${NotificationFieldsFragmentDoc}`;

/**
 * __useNotificationsQuery__
 *
 * To run a query within a React component, call `useNotificationsQuery` and pass it any options that fit your needs.
 * When your component renders, `useNotificationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useNotificationsQuery({
 *   variables: {
 *      receiver: // value for 'receiver'
 *   },
 * });
 */
export function useNotificationsQuery(baseOptions: Apollo.QueryHookOptions<NotificationsQuery, NotificationsQueryVariables>) {
        return Apollo.useQuery<NotificationsQuery, NotificationsQueryVariables>(NotificationsDocument, baseOptions);
      }
export function useNotificationsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<NotificationsQuery, NotificationsQueryVariables>) {
          return Apollo.useLazyQuery<NotificationsQuery, NotificationsQueryVariables>(NotificationsDocument, baseOptions);
        }
export type NotificationsQueryHookResult = ReturnType<typeof useNotificationsQuery>;
export type NotificationsLazyQueryHookResult = ReturnType<typeof useNotificationsLazyQuery>;
export type NotificationsQueryResult = Apollo.QueryResult<NotificationsQuery, NotificationsQueryVariables>;
export const ReadNotificationsDocument = gql`
    mutation ReadNotifications($id: ID!) {
  readNotification(id: $id) {
    _id
    read
  }
}
    `;
export type ReadNotificationsMutationFn = Apollo.MutationFunction<ReadNotificationsMutation, ReadNotificationsMutationVariables>;

/**
 * __useReadNotificationsMutation__
 *
 * To run a mutation, you first call `useReadNotificationsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReadNotificationsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [readNotificationsMutation, { data, loading, error }] = useReadNotificationsMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useReadNotificationsMutation(baseOptions?: Apollo.MutationHookOptions<ReadNotificationsMutation, ReadNotificationsMutationVariables>) {
        return Apollo.useMutation<ReadNotificationsMutation, ReadNotificationsMutationVariables>(ReadNotificationsDocument, baseOptions);
      }
export type ReadNotificationsMutationHookResult = ReturnType<typeof useReadNotificationsMutation>;
export type ReadNotificationsMutationResult = Apollo.MutationResult<ReadNotificationsMutation>;
export type ReadNotificationsMutationOptions = Apollo.BaseMutationOptions<ReadNotificationsMutation, ReadNotificationsMutationVariables>;
export const SubscribeNotificationsDocument = gql`
    subscription SubscribeNotifications($receiver: ID!) {
  notificationAdded(receiver: $receiver) {
    ...NotificationFields
  }
}
    ${NotificationFieldsFragmentDoc}`;

/**
 * __useSubscribeNotificationsSubscription__
 *
 * To run a query within a React component, call `useSubscribeNotificationsSubscription` and pass it any options that fit your needs.
 * When your component renders, `useSubscribeNotificationsSubscription` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the subscription, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSubscribeNotificationsSubscription({
 *   variables: {
 *      receiver: // value for 'receiver'
 *   },
 * });
 */
export function useSubscribeNotificationsSubscription(baseOptions: Apollo.SubscriptionHookOptions<SubscribeNotificationsSubscription, SubscribeNotificationsSubscriptionVariables>) {
        return Apollo.useSubscription<SubscribeNotificationsSubscription, SubscribeNotificationsSubscriptionVariables>(SubscribeNotificationsDocument, baseOptions);
      }
export type SubscribeNotificationsSubscriptionHookResult = ReturnType<typeof useSubscribeNotificationsSubscription>;
export type SubscribeNotificationsSubscriptionResult = Apollo.SubscriptionResult<SubscribeNotificationsSubscription>;
export const CreatePaymentCheckoutSessionDocument = gql`
    mutation CreatePaymentCheckoutSession($quantity: PositiveInt) {
  createPaymentCheckoutSession(quantity: $quantity)
}
    `;
export type CreatePaymentCheckoutSessionMutationFn = Apollo.MutationFunction<CreatePaymentCheckoutSessionMutation, CreatePaymentCheckoutSessionMutationVariables>;

/**
 * __useCreatePaymentCheckoutSessionMutation__
 *
 * To run a mutation, you first call `useCreatePaymentCheckoutSessionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatePaymentCheckoutSessionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createPaymentCheckoutSessionMutation, { data, loading, error }] = useCreatePaymentCheckoutSessionMutation({
 *   variables: {
 *      quantity: // value for 'quantity'
 *   },
 * });
 */
export function useCreatePaymentCheckoutSessionMutation(baseOptions?: Apollo.MutationHookOptions<CreatePaymentCheckoutSessionMutation, CreatePaymentCheckoutSessionMutationVariables>) {
        return Apollo.useMutation<CreatePaymentCheckoutSessionMutation, CreatePaymentCheckoutSessionMutationVariables>(CreatePaymentCheckoutSessionDocument, baseOptions);
      }
export type CreatePaymentCheckoutSessionMutationHookResult = ReturnType<typeof useCreatePaymentCheckoutSessionMutation>;
export type CreatePaymentCheckoutSessionMutationResult = Apollo.MutationResult<CreatePaymentCheckoutSessionMutation>;
export type CreatePaymentCheckoutSessionMutationOptions = Apollo.BaseMutationOptions<CreatePaymentCheckoutSessionMutation, CreatePaymentCheckoutSessionMutationVariables>;
export const CreateSubscriptionCheckoutSessionDocument = gql`
    mutation CreateSubscriptionCheckoutSession($plan: SubscriptionPlan!) {
  createSubscriptionCheckoutSession(plan: $plan)
}
    `;
export type CreateSubscriptionCheckoutSessionMutationFn = Apollo.MutationFunction<CreateSubscriptionCheckoutSessionMutation, CreateSubscriptionCheckoutSessionMutationVariables>;

/**
 * __useCreateSubscriptionCheckoutSessionMutation__
 *
 * To run a mutation, you first call `useCreateSubscriptionCheckoutSessionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSubscriptionCheckoutSessionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSubscriptionCheckoutSessionMutation, { data, loading, error }] = useCreateSubscriptionCheckoutSessionMutation({
 *   variables: {
 *      plan: // value for 'plan'
 *   },
 * });
 */
export function useCreateSubscriptionCheckoutSessionMutation(baseOptions?: Apollo.MutationHookOptions<CreateSubscriptionCheckoutSessionMutation, CreateSubscriptionCheckoutSessionMutationVariables>) {
        return Apollo.useMutation<CreateSubscriptionCheckoutSessionMutation, CreateSubscriptionCheckoutSessionMutationVariables>(CreateSubscriptionCheckoutSessionDocument, baseOptions);
      }
export type CreateSubscriptionCheckoutSessionMutationHookResult = ReturnType<typeof useCreateSubscriptionCheckoutSessionMutation>;
export type CreateSubscriptionCheckoutSessionMutationResult = Apollo.MutationResult<CreateSubscriptionCheckoutSessionMutation>;
export type CreateSubscriptionCheckoutSessionMutationOptions = Apollo.BaseMutationOptions<CreateSubscriptionCheckoutSessionMutation, CreateSubscriptionCheckoutSessionMutationVariables>;
export const ProcessSuccessfulCheckoutSessionDocument = gql`
    mutation ProcessSuccessfulCheckoutSession($sessionId: ID!) {
  processSuccessfulCheckoutSession(sessionId: $sessionId)
}
    `;
export type ProcessSuccessfulCheckoutSessionMutationFn = Apollo.MutationFunction<ProcessSuccessfulCheckoutSessionMutation, ProcessSuccessfulCheckoutSessionMutationVariables>;

/**
 * __useProcessSuccessfulCheckoutSessionMutation__
 *
 * To run a mutation, you first call `useProcessSuccessfulCheckoutSessionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useProcessSuccessfulCheckoutSessionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [processSuccessfulCheckoutSessionMutation, { data, loading, error }] = useProcessSuccessfulCheckoutSessionMutation({
 *   variables: {
 *      sessionId: // value for 'sessionId'
 *   },
 * });
 */
export function useProcessSuccessfulCheckoutSessionMutation(baseOptions?: Apollo.MutationHookOptions<ProcessSuccessfulCheckoutSessionMutation, ProcessSuccessfulCheckoutSessionMutationVariables>) {
        return Apollo.useMutation<ProcessSuccessfulCheckoutSessionMutation, ProcessSuccessfulCheckoutSessionMutationVariables>(ProcessSuccessfulCheckoutSessionDocument, baseOptions);
      }
export type ProcessSuccessfulCheckoutSessionMutationHookResult = ReturnType<typeof useProcessSuccessfulCheckoutSessionMutation>;
export type ProcessSuccessfulCheckoutSessionMutationResult = Apollo.MutationResult<ProcessSuccessfulCheckoutSessionMutation>;
export type ProcessSuccessfulCheckoutSessionMutationOptions = Apollo.BaseMutationOptions<ProcessSuccessfulCheckoutSessionMutation, ProcessSuccessfulCheckoutSessionMutationVariables>;
export const CreateBillingPortalSessionDocument = gql`
    mutation CreateBillingPortalSession {
  createBillingPortalSession
}
    `;
export type CreateBillingPortalSessionMutationFn = Apollo.MutationFunction<CreateBillingPortalSessionMutation, CreateBillingPortalSessionMutationVariables>;

/**
 * __useCreateBillingPortalSessionMutation__
 *
 * To run a mutation, you first call `useCreateBillingPortalSessionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateBillingPortalSessionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createBillingPortalSessionMutation, { data, loading, error }] = useCreateBillingPortalSessionMutation({
 *   variables: {
 *   },
 * });
 */
export function useCreateBillingPortalSessionMutation(baseOptions?: Apollo.MutationHookOptions<CreateBillingPortalSessionMutation, CreateBillingPortalSessionMutationVariables>) {
        return Apollo.useMutation<CreateBillingPortalSessionMutation, CreateBillingPortalSessionMutationVariables>(CreateBillingPortalSessionDocument, baseOptions);
      }
export type CreateBillingPortalSessionMutationHookResult = ReturnType<typeof useCreateBillingPortalSessionMutation>;
export type CreateBillingPortalSessionMutationResult = Apollo.MutationResult<CreateBillingPortalSessionMutation>;
export type CreateBillingPortalSessionMutationOptions = Apollo.BaseMutationOptions<CreateBillingPortalSessionMutation, CreateBillingPortalSessionMutationVariables>;
export const RecruiterWithCompanyDocument = gql`
    query RecruiterWithCompany($id: ID!) {
  recruiter(id: $id) {
    ...RecruiterFields
    company {
      ...CompanyFields
    }
  }
}
    ${RecruiterFieldsFragmentDoc}
${CompanyFieldsFragmentDoc}`;

/**
 * __useRecruiterWithCompanyQuery__
 *
 * To run a query within a React component, call `useRecruiterWithCompanyQuery` and pass it any options that fit your needs.
 * When your component renders, `useRecruiterWithCompanyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRecruiterWithCompanyQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRecruiterWithCompanyQuery(baseOptions: Apollo.QueryHookOptions<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>) {
        return Apollo.useQuery<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>(RecruiterWithCompanyDocument, baseOptions);
      }
export function useRecruiterWithCompanyLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>) {
          return Apollo.useLazyQuery<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>(RecruiterWithCompanyDocument, baseOptions);
        }
export type RecruiterWithCompanyQueryHookResult = ReturnType<typeof useRecruiterWithCompanyQuery>;
export type RecruiterWithCompanyLazyQueryHookResult = ReturnType<typeof useRecruiterWithCompanyLazyQuery>;
export type RecruiterWithCompanyQueryResult = Apollo.QueryResult<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>;
export const RecruiterWithoutCompanyDocument = gql`
    query RecruiterWithoutCompany($id: ID!) {
  recruiter(id: $id) {
    ...RecruiterFields
  }
}
    ${RecruiterFieldsFragmentDoc}`;

/**
 * __useRecruiterWithoutCompanyQuery__
 *
 * To run a query within a React component, call `useRecruiterWithoutCompanyQuery` and pass it any options that fit your needs.
 * When your component renders, `useRecruiterWithoutCompanyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRecruiterWithoutCompanyQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRecruiterWithoutCompanyQuery(baseOptions: Apollo.QueryHookOptions<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>) {
        return Apollo.useQuery<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>(RecruiterWithoutCompanyDocument, baseOptions);
      }
export function useRecruiterWithoutCompanyLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>) {
          return Apollo.useLazyQuery<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>(RecruiterWithoutCompanyDocument, baseOptions);
        }
export type RecruiterWithoutCompanyQueryHookResult = ReturnType<typeof useRecruiterWithoutCompanyQuery>;
export type RecruiterWithoutCompanyLazyQueryHookResult = ReturnType<typeof useRecruiterWithoutCompanyLazyQuery>;
export type RecruiterWithoutCompanyQueryResult = Apollo.QueryResult<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>;
export const SignUpRecruiterDocument = gql`
    mutation SignUpRecruiter($userInput: UserSignUpInput!, $companyInput: CompanySignUpInput!) {
  signUpRecruiter(userInput: $userInput, companyInput: $companyInput) {
    ...RecruiterFields
  }
}
    ${RecruiterFieldsFragmentDoc}`;
export type SignUpRecruiterMutationFn = Apollo.MutationFunction<SignUpRecruiterMutation, SignUpRecruiterMutationVariables>;

/**
 * __useSignUpRecruiterMutation__
 *
 * To run a mutation, you first call `useSignUpRecruiterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignUpRecruiterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signUpRecruiterMutation, { data, loading, error }] = useSignUpRecruiterMutation({
 *   variables: {
 *      userInput: // value for 'userInput'
 *      companyInput: // value for 'companyInput'
 *   },
 * });
 */
export function useSignUpRecruiterMutation(baseOptions?: Apollo.MutationHookOptions<SignUpRecruiterMutation, SignUpRecruiterMutationVariables>) {
        return Apollo.useMutation<SignUpRecruiterMutation, SignUpRecruiterMutationVariables>(SignUpRecruiterDocument, baseOptions);
      }
export type SignUpRecruiterMutationHookResult = ReturnType<typeof useSignUpRecruiterMutation>;
export type SignUpRecruiterMutationResult = Apollo.MutationResult<SignUpRecruiterMutation>;
export type SignUpRecruiterMutationOptions = Apollo.BaseMutationOptions<SignUpRecruiterMutation, SignUpRecruiterMutationVariables>;
export const UpdateRecruiterDocument = gql`
    mutation UpdateRecruiter($applicantRecruiterIntroInput: ApplicantRecruiterIntroInput!) {
  updateRecruiter(applicantRecruiterIntroInput: $applicantRecruiterIntroInput) {
    ...RecruiterFields
  }
}
    ${RecruiterFieldsFragmentDoc}`;
export type UpdateRecruiterMutationFn = Apollo.MutationFunction<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>;

/**
 * __useUpdateRecruiterMutation__
 *
 * To run a mutation, you first call `useUpdateRecruiterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateRecruiterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateRecruiterMutation, { data, loading, error }] = useUpdateRecruiterMutation({
 *   variables: {
 *      applicantRecruiterIntroInput: // value for 'applicantRecruiterIntroInput'
 *   },
 * });
 */
export function useUpdateRecruiterMutation(baseOptions?: Apollo.MutationHookOptions<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>) {
        return Apollo.useMutation<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>(UpdateRecruiterDocument, baseOptions);
      }
export type UpdateRecruiterMutationHookResult = ReturnType<typeof useUpdateRecruiterMutation>;
export type UpdateRecruiterMutationResult = Apollo.MutationResult<UpdateRecruiterMutation>;
export type UpdateRecruiterMutationOptions = Apollo.BaseMutationOptions<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>;