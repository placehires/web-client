/* This file was generated based on "codegen.yml". Do not edit manually. */
/* eslint-disable */
import gql from 'graphql-tag';
import * as ApolloReactCommon from '@apollo/react-common';
import * as ApolloReactHooks from '@apollo/react-hooks';
export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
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

export type Query = {
  __typename?: 'Query';
  /** Get a specific applicant user of the platform */
  applicant?: Maybe<Applicant>;
  /** Get a specific company on the platform */
  company?: Maybe<Company>;
  /** Get a specific recruiter user on the platform */
  recruiter?: Maybe<Recruiter>;
  /** Get a specific job posting */
  job?: Maybe<Job>;
  recruiterJobs?: Maybe<Array<Maybe<Job>>>;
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
  /** Get reported issues (paginated) */
  issues?: Maybe<Array<Maybe<Issue>>>;
};


export type QueryApplicantArgs = {
  id: Scalars['ID'];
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
  experience?: Maybe<Array<Maybe<Experience>>>;
  projects?: Maybe<Array<Maybe<Project>>>;
  education?: Maybe<Array<Maybe<Education>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
  jobCategories?: Maybe<Array<Maybe<Scalars['String']>>>;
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


/** Project details */
export type Project = {
  __typename?: 'Project';
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  link?: Maybe<Scalars['URL']>;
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

/** Recruiter user of the platform */
export type Recruiter = {
  __typename?: 'Recruiter';
  id: Scalars['ID'];
  avatarURL?: Maybe<Scalars['String']>;
  backgroundURL?: Maybe<Scalars['String']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  companyId?: Maybe<Scalars['String']>;
  company?: Maybe<Company>;
};

/** A job posting on the platform */
export type Job = {
  __typename?: 'Job';
  id: Scalars['ID'];
  company?: Maybe<Company>;
  position?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  location?: Maybe<Scalars['String']>;
  qualifications?: Maybe<Array<Maybe<Scalars['String']>>>;
  skills?: Maybe<Array<Maybe<Scalars['String']>>>;
  positionType?: Maybe<Scalars['String']>;
  duration?: Maybe<Scalars['Int']>;
  yearsOfExperience?: Maybe<Scalars['Int']>;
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

/** A job application sent on the platform */
export type Application = {
  __typename?: 'Application';
  id: Scalars['ID'];
  status?: Maybe<Scalars['String']>;
  applicant?: Maybe<Applicant>;
  job?: Maybe<Job>;
};


/** User feedback */
export type Feedback = {
  __typename?: 'Feedback';
  id: Scalars['ID'];
  sender?: Maybe<Scalars['String']>;
  message?: Maybe<Scalars['String']>;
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
  /** Create a new feedback */
  createFeedback?: Maybe<Feedback>;
  /** Create (report) a new issue */
  createIssue?: Maybe<Issue>;
  /** Mark issue as resolved */
  resolveIssue?: Maybe<Issue>;
};


export type MutationUpdateApplicantArgs = {
  id: Scalars['ID'];
  backgroundFile?: Maybe<Scalars['Upload']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  headline?: Maybe<Scalars['String']>;
  summary?: Maybe<Scalars['String']>;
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


export type MutationCreateJobArgs = {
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


export type MutationCreateFeedbackArgs = {
  message: Scalars['String'];
};


export type MutationCreateIssueArgs = {
  message: Scalars['String'];
};


export type MutationResolveIssueArgs = {
  id: Scalars['ID'];
};


/** User's work experience details */
export type ExperienceInput = {
  companyName: Scalars['String'];
  description: Scalars['String'];
  startDate: Scalars['DateTime'];
  endDate?: Maybe<Scalars['DateTime']>;
};

/** User's project details */
export type ProjectInput = {
  name?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  link?: Maybe<Scalars['URL']>;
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
  & Pick<Applicant, 'seeking' | 'skills' | 'jobCategories'>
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
  & Pick<Job, 'id' | 'position' | 'description' | 'location' | 'qualifications' | 'skills' | 'positionType' | 'duration' | 'yearsOfExperience'>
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
    fragment applicantIntroFields on Applicant {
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
    fragment educationFields on Education {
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
    fragment experienceFields on Experience {
  id
  companyName
  description
  startDate
  endDate
}
    `;
export const ApplicantFieldsFragmentDoc = gql`
    fragment applicantFields on Applicant {
  ...applicantIntroFields
  seeking
  skills
  jobCategories
  education {
    ...educationFields
  }
  experience {
    ...experienceFields
  }
}
    ${ApplicantIntroFieldsFragmentDoc}
${EducationFieldsFragmentDoc}
${ExperienceFieldsFragmentDoc}`;
export const CompanyFieldsFragmentDoc = gql`
    fragment companyFields on Company {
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
    fragment recruiterFields on Recruiter {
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
    fragment notificationFields on Notification {
  id
  message
  read
  sender
  createdAt
  redirectLink
}
    `;
export const JobFieldsFragmentDoc = gql`
    fragment jobFields on Job {
  id
  position
  description
  location
  qualifications
  skills
  positionType
  duration
  yearsOfExperience
}
    `;
export const RecruiterWithCompanyDocument = gql`
    query RecruiterWithCompany($id: ID!) {
  recruiter(id: $id) {
    ...recruiterFields
    company {
      ...companyFields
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
export function useRecruiterWithCompanyQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>) {
        return ApolloReactHooks.useQuery<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>(RecruiterWithCompanyDocument, baseOptions);
      }
export function useRecruiterWithCompanyLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>) {
          return ApolloReactHooks.useLazyQuery<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>(RecruiterWithCompanyDocument, baseOptions);
        }
export type RecruiterWithCompanyQueryHookResult = ReturnType<typeof useRecruiterWithCompanyQuery>;
export type RecruiterWithCompanyLazyQueryHookResult = ReturnType<typeof useRecruiterWithCompanyLazyQuery>;
export type RecruiterWithCompanyQueryResult = ApolloReactCommon.QueryResult<RecruiterWithCompanyQuery, RecruiterWithCompanyQueryVariables>;
export const RecruiterWithoutCompanyDocument = gql`
    query RecruiterWithoutCompany($id: ID!) {
  recruiter(id: $id) {
    ...recruiterFields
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
export function useRecruiterWithoutCompanyQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>) {
        return ApolloReactHooks.useQuery<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>(RecruiterWithoutCompanyDocument, baseOptions);
      }
export function useRecruiterWithoutCompanyLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>) {
          return ApolloReactHooks.useLazyQuery<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>(RecruiterWithoutCompanyDocument, baseOptions);
        }
export type RecruiterWithoutCompanyQueryHookResult = ReturnType<typeof useRecruiterWithoutCompanyQuery>;
export type RecruiterWithoutCompanyLazyQueryHookResult = ReturnType<typeof useRecruiterWithoutCompanyLazyQuery>;
export type RecruiterWithoutCompanyQueryResult = ApolloReactCommon.QueryResult<RecruiterWithoutCompanyQuery, RecruiterWithoutCompanyQueryVariables>;
export const UpdateRecruiterDocument = gql`
    mutation UpdateRecruiter($id: ID!, $backgroundFile: Upload, $firstName: String, $lastName: String, $headline: String, $summary: String) {
  updateRecruiter(id: $id, backgroundFile: $backgroundFile, firstName: $firstName, lastName: $lastName, headline: $headline, summary: $summary) {
    ...recruiterFields
  }
}
    ${RecruiterFieldsFragmentDoc}`;
export type UpdateRecruiterMutationFn = ApolloReactCommon.MutationFunction<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>;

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
export function useUpdateRecruiterMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>) {
        return ApolloReactHooks.useMutation<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>(UpdateRecruiterDocument, baseOptions);
      }
export type UpdateRecruiterMutationHookResult = ReturnType<typeof useUpdateRecruiterMutation>;
export type UpdateRecruiterMutationResult = ApolloReactCommon.MutationResult<UpdateRecruiterMutation>;
export type UpdateRecruiterMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateRecruiterMutation, UpdateRecruiterMutationVariables>;