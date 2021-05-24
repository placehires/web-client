import { ApolloError, DataProxy, isApolloError } from "@apollo/client";
import { DocumentNode } from "graphql";
import { ErrorCode } from "../generated/graphqlTypes";

/** Checks if error is Apollo Error, and checks if error codes match */
export const isApolloErrorWithCode = (err: any, code: ErrorCode): err is ApolloError => {
  if (isApolloError(err)) {
    return err.graphQLErrors.length && err.graphQLErrors[0].extensions.code === code;
  }
  return false;
};

/**
 * Updates cache of a query by adding `createdObject` to the query.
 * Used after mutation that creates/adds a new object.
 * @param apolloCache Can be found in mutation *update* method parameter
 * @param query The query result cache which needs to be updated. This query
 *  should return a List of objects or if `toUpdateListName` is specified,
 *  query should return with object with `toUpdateListName` that has array value
 * @param createdObject Created object to add to query result
 * @param options Optional config options
 * @param options.queryVariables Query variables used on the query
 * @param options.toUpdateListName If the cache array we want to update
 *  is nested inside query data
 * @param options.unshift Moves createdObject to the begging of the query result
 *  instead of the end
 *
 */
export const updateCacheAfterAdd = (
  apolloCache: DataProxy,
  query: DocumentNode,
  createdObject: unknown,
  options?: {
    queryVariables?: Record<string, unknown>;
    toUpdateListName?: string;
    unshift?: boolean;
  }
) => {
  const { queryVariables, toUpdateListName, unshift } = options || {};
  const current = apolloCache.readQuery<any>({ query, variables: queryVariables });
  const updatedData = Object.keys(current).reduce((acc, queryName) => {
    let queryData = current[queryName];
    if (Array.isArray(queryData))
      queryData = unshift ? [createdObject, ...queryData] : [...queryData, createdObject];
    else if (toUpdateListName && Array.isArray(queryData[toUpdateListName]))
      queryData = {
        ...queryData,
        [toUpdateListName]: unshift
          ? [createdObject, ...queryData[toUpdateListName]]
          : [...queryData[toUpdateListName], createdObject]
      };
    acc[queryName] = queryData;
    return acc;
  }, {} as any);
  apolloCache.writeQuery({
    query,
    variables: queryVariables,
    data: updatedData
  });
};

/**
 * Updates cache of a query by deleting object with deleteId from the query.
 * Used after mutation that deletes/removes an object.
 * @param apolloCache Can be found in mutation *update* method parameter
 * @param query The query result cache which needs to be updated. This query
 *  should return a List of objects or if `toUpdateListName` is specified,
 *  query should return with object with `toUpdateListName` that has array value
 * @param deleteId Id of deleted object to remove from query result
 * @param options Optional config options
 * @param options.queryVariables Query variables used on the query
 * @param options.toUpdateListName If the cache array we want to update
 *  is nested inside query data
 *
 */
export const updateCacheAfterRemove = (
  apolloCache: DataProxy,
  query: DocumentNode,
  deleteId: string,
  options?: {
    queryVariables?: Record<string, unknown>;
    toUpdateListName?: string;
  }
) => {
  const { queryVariables, toUpdateListName } = options || {};
  const current = apolloCache.readQuery<any>({ query, variables: queryVariables });
  const updatedData = Object.keys(current).reduce((acc, queryName) => {
    let queryData = current[queryName];
    if (Array.isArray(queryData)) queryData = queryData.filter((a: any) => a._id !== deleteId);
    else if (Array.isArray(queryData[toUpdateListName]))
      queryData = {
        ...queryData,
        [toUpdateListName]: queryData[toUpdateListName].filter((a: any) => a._id !== deleteId)
      };
    acc[queryName] = queryData;
    return acc;
  }, {} as any);
  apolloCache.writeQuery({
    query,
    variables: queryVariables,
    data: updatedData
  });
};
