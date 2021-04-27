import { ApolloError, isApolloError } from "@apollo/client";
import { ErrorCode } from "../generated/graphqlTypes";

/** Checks if error is Apollo Error, and checks if error codes match */
export const isApolloErrorWithCode = (err: any, code: ErrorCode): err is ApolloError => {
  if (isApolloError(err)) {
    return err.graphQLErrors.length && err.graphQLErrors[0].extensions.code === code;
  }
  return false;
};
