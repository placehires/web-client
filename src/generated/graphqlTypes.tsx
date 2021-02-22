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
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  DateTime: Date;
  /** A field whose value conforms to the standard URL format as specified in RFC3986: https://www.ietf.org/rfc/rfc3986.txt. */
  URL: any;
  /** Integers that will have a value greater than 0. */
  PositiveInt: any;
  /** The `Upload` scalar type represents a file upload. */
  Upload: File;
};


/** An applicant user on the platform */
export type Applicant = {
  __typename?: 'Applicant';
  id: Scalars['ID'];
  avatarURL?: Maybe<Scalars['String']>;
  backgroundURL?: Maybe<Scalars['String']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  seeking?: Maybe<Scalars['Boolean']>;
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  resumeURL?: Maybe<Scalars['String']>;
  experience?: Maybe<Array<Maybe<Experience>>>;
  projects?: Maybe<Array<Maybe<Project>>>;
  education?: Maybe<Array<Maybe<Education>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
  jobCategories?: Maybe<Array<Maybe<Scalars['String']>>>;
};

/** A job application sent on the platform */
export type Application = {
  __typename?: 'Application';
  id: Scalars['ID'];
  status?: Maybe<Scalars['String']>;
  applicant?: Maybe<Applicant>;
  job?: Maybe<Job>;
};

/** A company on the platform */
export type Company = {
  __typename?: 'Company';
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  avatarURL?: Maybe<Scalars['String']>;
  backgroundURL?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  headquarters?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  industry?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['URL']>;
  companySize?: Maybe<Scalars['Int']>;
  images?: Maybe<Array<Maybe<Scalars['String']>>>;
};


/** Education details */
export type Education = {
  __typename?: 'Education';
  id: Scalars['ID'];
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

/** Work experience details */
export type Experience = {
  __typename?: 'Experience';
  id: Scalars['ID'];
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
  id: Scalars['ID'];
  sender?: Maybe<Scalars['String']>;
  message?: Maybe<Scalars['String']>;
  rating?: Maybe<Scalars['Int']>;
  createdAt?: Maybe<Scalars['DateTime']>;
};

/** Issues reported by users */
export type Issue = {
  __typename?: 'Issue';
  id: Scalars['ID'];
  sender?: Maybe<Scalars['String']>;
  message?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  resolved?: Maybe<Scalars['Boolean']>;
};

/** A job posting on the platform */
export type Job = {
  __typename?: 'Job';
  id: Scalars['ID'];
  recruiterId: Scalars['ID'];
  companyId: Scalars['ID'];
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

export type Mutation = {
  __typename?: 'Mutation';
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
  /** Update a company's profile details */
  updateCompany?: Maybe<Company>;
  /** Update the profile details of a specific recruiter user */
  updateRecruiter?: Maybe<Recruiter>;
  /** Update verified status, only allowed by admins */
  verifyRecruiter?: Maybe<Recruiter>;
  /** Create a new job */
  createJob?: Maybe<Job>;
  /** Update the details of a specific job posting */
  updateJob?: Maybe<Job>;
  /** Update the read status of a notification to true */
  readNotification?: Maybe<Notification>;
  /** Send application, change application status to under review */
  sendApplication?: Maybe<Application>;
  /** Remove application, used when applicant decides not to send the application */
  removeApplication?: Maybe<Application>;
  /** Update application status accordingly */
  updateApplicationStatus?: Maybe<Application>;
  /** Update application status to selectedForInterview */
  selectForInterview?: Maybe<Application>;
  /** Update application status to selectedForInterview */
  hireApplicant?: Maybe<Application>;
  /** Create a new feedback */
  createFeedback?: Maybe<Feedback>;
  /** Create (report) a new issue */
  createIssue?: Maybe<Issue>;
  /** Mark issue as resolved */
  resolveIssue?: Maybe<Issue>;
  /** Mark issue as unresolved */
  unresolveIssue?: Maybe<Issue>;
  /** Create Stripe direct payment checkout session. Returns a Stripe session id */
  createPaymentCheckoutSession: Scalars['ID'];
  /** Create Stripe subscription checkout session. Returns a Stripe session id */
  createSubscriptionCheckoutSession: Scalars['ID'];
  /**
   * Post-process successful checkout . Returns the customer stripe id of the session.
   *       Note: this may update user's custom claims, so refresh firebase token!
   */
  processSuccessfulCheckoutSession: Scalars['ID'];
};


export type MutationUpdateApplicantArgs = {
  id: Scalars['ID'];
  backgroundFile?: Maybe<Scalars['Upload']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  resumeFile?: Maybe<Scalars['Upload']>;
  experience?: Maybe<Array<Maybe<ExperienceInput>>>;
  projects?: Maybe<Array<Maybe<ProjectInput>>>;
  education?: Maybe<Array<Maybe<EducationInput>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
  jobCategories?: Maybe<Array<Maybe<Scalars['String']>>>;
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


export type MutationUpdateCompanyArgs = {
  id: Scalars['ID'];
  avatarFile?: Maybe<Scalars['Upload']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
  name?: Maybe<Scalars['String']>;
  overview?: Maybe<Scalars['String']>;
  headquarters?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>>>;
  industry?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['URL']>;
  companySize?: Maybe<Scalars['Int']>;
};


export type MutationUpdateRecruiterArgs = {
  id: Scalars['ID'];
  backgroundFile?: Maybe<Scalars['Upload']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
};


export type MutationVerifyRecruiterArgs = {
  id: Scalars['ID'];
};


export type MutationCreateJobArgs = {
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


export type MutationUpdateJobArgs = {
  id: Scalars['ID'];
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


export type MutationReadNotificationArgs = {
  id: Scalars['ID'];
};


export type MutationSendApplicationArgs = {
  id: Scalars['ID'];
};


export type MutationRemoveApplicationArgs = {
  id: Scalars['ID'];
};


export type MutationUpdateApplicationStatusArgs = {
  id: Scalars['ID'];
  status?: Maybe<Scalars['String']>;
};


export type MutationSelectForInterviewArgs = {
  id: Scalars['ID'];
};


export type MutationHireApplicantArgs = {
  id: Scalars['ID'];
};


export type MutationCreateFeedbackArgs = {
  message: Scalars['String'];
  rating: Scalars['Int'];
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


export type MutationCreatePaymentCheckoutSessionArgs = {
  quantity?: Maybe<Scalars['PositiveInt']>;
};


export type MutationCreateSubscriptionCheckoutSessionArgs = {
  priceId: Scalars['String'];
};


export type MutationProcessSuccessfulCheckoutSessionArgs = {
  sessionId?: Maybe<Scalars['ID']>;
};

/** A notification sent on the platform */
export type Notification = {
  __typename?: 'Notification';
  id: Scalars['ID'];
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
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  link?: Maybe<Scalars['URL']>;
};

/** User's project details */
export type ProjectInput = {
  name?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  link?: Maybe<Scalars['URL']>;
};

export type Query = {
  __typename?: 'Query';
  /** Get a specific applicant user of the platform */
  applicant?: Maybe<Applicant>;
  /** Get seeking applicants who pass "must have" requirements for a job (for admins) */
  qualifiedJobApplicants?: Maybe<Array<Maybe<Applicant>>>;
  /** Get a specific company on the platform */
  company?: Maybe<Company>;
  /** Get a specific recruiter user on the platform */
  recruiter?: Maybe<Recruiter>;
  /** Get unverified recruiters on the platform. Admin users allowed only. */
  unverifiedRecruiters?: Maybe<Array<Maybe<Recruiter>>>;
  /** Get a specific job posting */
  job?: Maybe<Job>;
  recruiterJobs?: Maybe<Array<Maybe<Job>>>;
  /** Get all active jobs. Only admin users can do this. */
  activeJobs?: Maybe<Array<Maybe<Job>>>;
  /** Get all notifications of the current user (limited at 20) */
  notifications?: Maybe<Array<Maybe<Notification>>>;
  /** Get a specific job application */
  application?: Maybe<Application>;
  /** Get applications of the applicant */
  applicantApplications?: Maybe<Array<Maybe<Application>>>;
  /** Get all job applications of a job posted by this current recruiter user */
  recruiterApplications?: Maybe<Array<Maybe<Application>>>;
  /** Get all job applications of all jobs of the given status posted by this current recruiter user */
  recruiterApplicationsByStatus?: Maybe<Array<Maybe<Application>>>;
  /** Get user feedback (paginated) */
  feedback?: Maybe<Array<Maybe<Feedback>>>;
  /** Get last user feedback */
  lastFeedback?: Maybe<Array<Maybe<Feedback>>>;
  /** Get reported issues (paginated) */
  issues?: Maybe<Array<Maybe<Issue>>>;
  /** Get unresolved issues on the platform. Admin users allowed only. */
  unresolvedIssues?: Maybe<Array<Maybe<Issue>>>;
  /** Get resolved issues on the platform. Admin users allowed only. */
  resolvedIssues?: Maybe<Array<Maybe<Issue>>>;
};


export type QueryApplicantArgs = {
  id: Scalars['ID'];
};


export type QueryQualifiedJobApplicantsArgs = {
  jobId: Scalars['ID'];
};


export type QueryCompanyArgs = {
  id: Scalars['ID'];
};


export type QueryRecruiterArgs = {
  id: Scalars['ID'];
};


export type QueryJobArgs = {
  id: Scalars['ID'];
};


export type QueryNotificationsArgs = {
  receiver: Scalars['ID'];
};


export type QueryApplicationArgs = {
  id: Scalars['ID'];
};


export type QueryRecruiterApplicationsArgs = {
  jobId: Scalars['ID'];
};


export type QueryRecruiterApplicationsByStatusArgs = {
  status: Scalars['String'];
};


export type QueryFeedbackArgs = {
  itemsPerPage: Scalars['PositiveInt'];
  page: Scalars['PositiveInt'];
};


export type QueryIssuesArgs = {
  itemsPerPage: Scalars['PositiveInt'];
  page: Scalars['PositiveInt'];
  resolved?: Maybe<Scalars['Boolean']>;
};

/** Recruiter user of the platform */
export type Recruiter = {
  __typename?: 'Recruiter';
  id: Scalars['ID'];
  verified?: Maybe<Scalars['Boolean']>;
  avatarURL?: Maybe<Scalars['String']>;
  backgroundURL?: Maybe<Scalars['String']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  companyId?: Maybe<Scalars['String']>;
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



export type ApplicantIntroFieldsFragment = (
  { __typename?: 'Applicant' }
  & Pick<Applicant, 'id' | 'firstName' | 'lastName' | 'summary' | 'avatarURL' | 'headline' | 'backgroundURL'>
);

export type EducationFieldsFragment = (
  { __typename?: 'Education' }
  & Pick<Education, 'id' | 'institution' | 'degree' | 'startYear' | 'endYear' | 'field' | 'grade'>
);

export type ExperienceFieldsFragment = (
  { __typename?: 'Experience' }
  & Pick<Experience, 'id' | 'companyName' | 'description' | 'startDate' | 'endDate'>
);

export type ApplicantFieldsFragment = (
  { __typename?: 'Applicant' }
  & Pick<Applicant, 'resumeURL' | 'seeking' | 'skills' | 'jobCategories'>
  & { education?: Maybe<Array<Maybe<(
    { __typename?: 'Education' }
    & EducationFieldsFragment
  )>>>, experience?: Maybe<Array<Maybe<(
    { __typename?: 'Experience' }
    & ExperienceFieldsFragment
  )>>> }
  & ApplicantIntroFieldsFragment
);

export type CompanyFieldsFragment = (
  { __typename?: 'Company' }
  & Pick<Company, 'id' | 'avatarURL' | 'backgroundURL' | 'name' | 'overview' | 'headquarters' | 'locations' | 'industry' | 'website' | 'companySize'>
);

export type RecruiterFieldsFragment = (
  { __typename?: 'Recruiter' }
  & Pick<Recruiter, 'id' | 'avatarURL' | 'backgroundURL' | 'firstName' | 'lastName' | 'summary' | 'headline' | 'companyId'>
);

export type NotificationFieldsFragment = (
  { __typename?: 'Notification' }
  & Pick<Notification, 'id' | 'message' | 'read' | 'sender' | 'createdAt' | 'redirectLink'>
);

export type JobFieldsFragment = (
  { __typename?: 'Job' }
  & Pick<Job, 'id' | 'position' | 'description' | 'location' | 'qualifications' | 'skills' | 'positionType' | 'duration' | 'yearsOfExperience' | 'companyId'>
);

export type FeedbackFieldsFragment = (
  { __typename?: 'Feedback' }
  & Pick<Feedback, 'id' | 'sender' | 'message' | 'rating'>
);

export type IssueFiledsFragment = (
  { __typename?: 'Issue' }
  & Pick<Issue, 'id' | 'sender' | 'message'>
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

export type UpdateApplicantIntroMutationVariables = Exact<{
  id: Scalars['ID'];
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
}>;


export type UpdateApplicantIntroMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & ApplicantIntroFieldsFragment
  )> }
);

export type UpdateApplicantResumeMutationVariables = Exact<{
  id: Scalars['ID'];
  resumeFile: Scalars['Upload'];
}>;


export type UpdateApplicantResumeMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, 'id' | 'resumeURL'>
  )> }
);

export type UpdateApplicantSkillsMutationVariables = Exact<{
  id: Scalars['ID'];
  skills?: Maybe<Array<Maybe<Scalars['String']>> | Maybe<Scalars['String']>>;
}>;


export type UpdateApplicantSkillsMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, 'id' | 'skills'>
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
    & Pick<Applicant, 'id' | 'seeking'>
  )> }
);

export type UpdateApplicantProjectsMutationVariables = Exact<{
  id: Scalars['ID'];
  projects?: Maybe<Array<Maybe<ProjectInput>> | Maybe<ProjectInput>>;
}>;


export type UpdateApplicantProjectsMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicant?: Maybe<(
    { __typename?: 'Applicant' }
    & Pick<Applicant, 'id'>
    & { projects?: Maybe<Array<Maybe<(
      { __typename?: 'Project' }
      & Pick<Project, 'name' | 'link' | 'description'>
    )>>> }
  )> }
);

export type ApplicantApplicationsQueryVariables = Exact<{ [key: string]: never; }>;


export type ApplicantApplicationsQuery = (
  { __typename?: 'Query' }
  & { applicantApplications?: Maybe<Array<Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id' | 'status'>
    & { job?: Maybe<(
      { __typename?: 'Job' }
      & Pick<Job, 'id' | 'recruiterId' | 'position' | 'companyId'>
      & { company?: Maybe<(
        { __typename?: 'Company' }
        & Pick<Company, 'id' | 'name' | 'avatarURL'>
      )> }
    )> }
  )>>> }
);

export type RecruiterApplicationsQueryVariables = Exact<{
  jobId: Scalars['ID'];
}>;


export type RecruiterApplicationsQuery = (
  { __typename?: 'Query' }
  & { recruiterApplications?: Maybe<Array<Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id' | 'status'>
    & { applicant?: Maybe<(
      { __typename?: 'Applicant' }
      & Pick<Applicant, 'id' | 'avatarURL' | 'firstName' | 'lastName'>
    )> }
  )>>> }
);

export type RecruiterApplicationsByStatusQueryVariables = Exact<{
  status: Scalars['String'];
}>;


export type RecruiterApplicationsByStatusQuery = (
  { __typename?: 'Query' }
  & { recruiterApplicationsByStatus?: Maybe<Array<Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id' | 'status'>
    & { applicant?: Maybe<(
      { __typename?: 'Applicant' }
      & Pick<Applicant, 'id' | 'avatarURL' | 'firstName' | 'lastName'>
    )>, job?: Maybe<(
      { __typename?: 'Job' }
      & Pick<Job, 'id' | 'position' | 'location' | 'recruiterId' | 'companyId'>
    )> }
  )>>> }
);

export type SendApplicationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type SendApplicationMutation = (
  { __typename?: 'Mutation' }
  & { sendApplication?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id' | 'status'>
  )> }
);

export type RemoveApplicationMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RemoveApplicationMutation = (
  { __typename?: 'Mutation' }
  & { removeApplication?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id'>
  )> }
);

export type UpdateApplicationStatusMutationVariables = Exact<{
  id: Scalars['ID'];
  status: Scalars['String'];
}>;


export type UpdateApplicationStatusMutation = (
  { __typename?: 'Mutation' }
  & { updateApplicationStatus?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id'>
  )> }
);

export type SelectForInterviewMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type SelectForInterviewMutation = (
  { __typename?: 'Mutation' }
  & { selectForInterview?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id'>
  )> }
);

export type HireApplicantMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type HireApplicantMutation = (
  { __typename?: 'Mutation' }
  & { hireApplicant?: Maybe<(
    { __typename?: 'Application' }
    & Pick<Application, 'id'>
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
  name?: Maybe<Scalars['String']>;
  avatarFile?: Maybe<Scalars['Upload']>;
  backgroundFile?: Maybe<Scalars['Upload']>;
  overview?: Maybe<Scalars['String']>;
  headquarters?: Maybe<Scalars['String']>;
  locations?: Maybe<Array<Maybe<Scalars['String']>> | Maybe<Scalars['String']>>;
  industry?: Maybe<Scalars['String']>;
  companySize?: Maybe<Scalars['Int']>;
  website?: Maybe<Scalars['URL']>;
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
  & { lastFeedback?: Maybe<Array<Maybe<(
    { __typename?: 'Feedback' }
    & Pick<Feedback, 'createdAt'>
  )>>> }
);

export type CreateFeedbackMutationVariables = Exact<{
  message: Scalars['String'];
  rating: Scalars['Int'];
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
  & { createIssue?: Maybe<(
    { __typename?: 'Issue' }
    & IssueFiledsFragment
  )> }
);

export type JobBasicQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type JobBasicQuery = (
  { __typename?: 'Query' }
  & { job?: Maybe<(
    { __typename?: 'Job' }
    & Pick<Job, 'id' | 'position' | 'location'>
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
      & Pick<Company, 'id' | 'avatarURL' | 'backgroundURL' | 'name'>
    )> }
    & JobFieldsFragment
  )> }
);

export type CreateJobMutationVariables = Exact<{
  position?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  location?: Maybe<Scalars['String']>;
  qualifications?: Maybe<Array<Maybe<Scalars['String']>> | Maybe<Scalars['String']>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>> | Maybe<Scalars['String']>>;
  positionType?: Maybe<Scalars['String']>;
  duration?: Maybe<Scalars['Int']>;
  yearsOfExperience?: Maybe<Scalars['Int']>;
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
  & { recruiterJobs?: Maybe<Array<Maybe<(
    { __typename?: 'Job' }
    & JobFieldsFragment
  )>>> }
);

export type NotificationsQueryVariables = Exact<{
  receiver: Scalars['ID'];
}>;


export type NotificationsQuery = (
  { __typename?: 'Query' }
  & { notifications?: Maybe<Array<Maybe<(
    { __typename?: 'Notification' }
    & NotificationFieldsFragment
  )>>> }
);

export type ReadNotificationsMutationVariables = Exact<{
  id: Scalars['ID'];
}>;


export type ReadNotificationsMutation = (
  { __typename?: 'Mutation' }
  & { readNotification?: Maybe<(
    { __typename?: 'Notification' }
    & Pick<Notification, 'id' | 'read'>
  )> }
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
  priceId: Scalars['String'];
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

export type UpdateRecruiterMutationVariables = Exact<{
  id: Scalars['ID'];
  backgroundFile?: Maybe<Scalars['Upload']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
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
  id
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
  id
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
  id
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
  id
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
  id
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
  id
  message
  read
  sender
  createdAt
  redirectLink
}
    `;
export const JobFieldsFragmentDoc = gql`
    fragment JobFields on Job {
  id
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
  id
  sender
  message
  rating
}
    `;
export const IssueFiledsFragmentDoc = gql`
    fragment IssueFileds on Issue {
  id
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
export const UpdateApplicantIntroDocument = gql`
    mutation UpdateApplicantIntro($id: ID!, $firstName: String, $lastName: String, $summary: String, $headline: String, $backgroundFile: Upload) {
  updateApplicant(id: $id, firstName: $firstName, lastName: $lastName, summary: $summary, headline: $headline, backgroundFile: $backgroundFile) {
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
 *      id: // value for 'id'
 *      firstName: // value for 'firstName'
 *      lastName: // value for 'lastName'
 *      summary: // value for 'summary'
 *      headline: // value for 'headline'
 *      backgroundFile: // value for 'backgroundFile'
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
    mutation UpdateApplicantResume($id: ID!, $resumeFile: Upload!) {
  updateApplicant(id: $id, resumeFile: $resumeFile) {
    id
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
 *      id: // value for 'id'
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
    mutation UpdateApplicantSkills($id: ID!, $skills: [String]) {
  updateApplicant(id: $id, skills: $skills) {
    id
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
 *      id: // value for 'id'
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
    id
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
export const UpdateApplicantProjectsDocument = gql`
    mutation UpdateApplicantProjects($id: ID!, $projects: [ProjectInput]) {
  updateApplicant(id: $id, projects: $projects) {
    id
    projects {
      name
      link
      description
    }
  }
}
    `;
export type UpdateApplicantProjectsMutationFn = Apollo.MutationFunction<UpdateApplicantProjectsMutation, UpdateApplicantProjectsMutationVariables>;

/**
 * __useUpdateApplicantProjectsMutation__
 *
 * To run a mutation, you first call `useUpdateApplicantProjectsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateApplicantProjectsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateApplicantProjectsMutation, { data, loading, error }] = useUpdateApplicantProjectsMutation({
 *   variables: {
 *      id: // value for 'id'
 *      projects: // value for 'projects'
 *   },
 * });
 */
export function useUpdateApplicantProjectsMutation(baseOptions?: Apollo.MutationHookOptions<UpdateApplicantProjectsMutation, UpdateApplicantProjectsMutationVariables>) {
        return Apollo.useMutation<UpdateApplicantProjectsMutation, UpdateApplicantProjectsMutationVariables>(UpdateApplicantProjectsDocument, baseOptions);
      }
export type UpdateApplicantProjectsMutationHookResult = ReturnType<typeof useUpdateApplicantProjectsMutation>;
export type UpdateApplicantProjectsMutationResult = Apollo.MutationResult<UpdateApplicantProjectsMutation>;
export type UpdateApplicantProjectsMutationOptions = Apollo.BaseMutationOptions<UpdateApplicantProjectsMutation, UpdateApplicantProjectsMutationVariables>;
export const ApplicantApplicationsDocument = gql`
    query ApplicantApplications {
  applicantApplications {
    id
    status
    job {
      id
      recruiterId
      position
      companyId
      company {
        id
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
    id
    status
    applicant {
      id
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
    query RecruiterApplicationsByStatus($status: String!) {
  recruiterApplicationsByStatus(status: $status) {
    id
    status
    applicant {
      id
      avatarURL
      firstName
      lastName
    }
    job {
      id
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
    id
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
    id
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
    mutation UpdateApplicationStatus($id: ID!, $status: String!) {
  updateApplicationStatus(id: $id, status: $status) {
    id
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
  selectForInterview(id: $id) {
    id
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
  hireApplicant(id: $id) {
    id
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
    mutation UpdateCompany($id: ID!, $name: String, $avatarFile: Upload, $backgroundFile: Upload, $overview: String, $headquarters: String, $locations: [String], $industry: String, $companySize: Int, $website: URL) {
  updateCompany(id: $id, name: $name, avatarFile: $avatarFile, backgroundFile: $backgroundFile, overview: $overview, headquarters: $headquarters, locations: $locations, industry: $industry, website: $website, companySize: $companySize) {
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
 *      name: // value for 'name'
 *      avatarFile: // value for 'avatarFile'
 *      backgroundFile: // value for 'backgroundFile'
 *      overview: // value for 'overview'
 *      headquarters: // value for 'headquarters'
 *      locations: // value for 'locations'
 *      industry: // value for 'industry'
 *      companySize: // value for 'companySize'
 *      website: // value for 'website'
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
    mutation CreateFeedback($message: String!, $rating: Int!) {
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
    id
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
      id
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
    mutation CreateJob($position: String, $description: String, $location: String, $qualifications: [String], $skills: [String], $positionType: String, $duration: Int, $yearsOfExperience: Int) {
  createJob(position: $position, description: $description, location: $location, qualifications: $qualifications, skills: $skills, positionType: $positionType, duration: $duration, yearsOfExperience: $yearsOfExperience) {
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
 *      position: // value for 'position'
 *      description: // value for 'description'
 *      location: // value for 'location'
 *      qualifications: // value for 'qualifications'
 *      skills: // value for 'skills'
 *      positionType: // value for 'positionType'
 *      duration: // value for 'duration'
 *      yearsOfExperience: // value for 'yearsOfExperience'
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
    id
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
    mutation CreateSubscriptionCheckoutSession($priceId: String!) {
  createSubscriptionCheckoutSession(priceId: $priceId)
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
 *      priceId: // value for 'priceId'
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
export const UpdateRecruiterDocument = gql`
    mutation UpdateRecruiter($id: ID!, $backgroundFile: Upload, $firstName: String, $lastName: String, $headline: String, $summary: String) {
  updateRecruiter(id: $id, backgroundFile: $backgroundFile, firstName: $firstName, lastName: $lastName, headline: $headline, summary: $summary) {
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
 *      id: // value for 'id'
 *      backgroundFile: // value for 'backgroundFile'
 *      firstName: // value for 'firstName'
 *      lastName: // value for 'lastName'
 *      headline: // value for 'headline'
 *      summary: // value for 'summary'
 *   },
 * });
 */
export function useUpdateRecruiterMutation(baseOptions?: Apollo.MutationHookOptions<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>) {
        return Apollo.useMutation<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>(UpdateRecruiterDocument, baseOptions);
      }
export type UpdateRecruiterMutationHookResult = ReturnType<typeof useUpdateRecruiterMutation>;
export type UpdateRecruiterMutationResult = Apollo.MutationResult<UpdateRecruiterMutation>;
export type UpdateRecruiterMutationOptions = Apollo.BaseMutationOptions<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>;