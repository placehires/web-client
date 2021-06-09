import { ApolloError, DataProxy, isApolloError, TypedDocumentNode } from "@apollo/client";
import { ErrorCode } from "../generated/graphqlTypes";

/** Checks if error is Apollo Error, and checks if error codes match */
export const isApolloErrorWithOneOfCodes = (
  err: any,
  ...codes: ErrorCode[]
): err is ApolloError => {
  if (isApolloError(err)) {
    if (!!err.graphQLErrors.length) {
      const errorCode = err.graphQLErrors[0]?.extensions?.code;
      return !!errorCode && codes.includes(errorCode);
    }
  }
  return false;
};

type CacheResultValues<ObjKey extends string, V> = {
  __typename?: string;
} & {
  [k in string]:
    | string
    | V[]
    | {
        [k in ObjKey]?: V[];
      };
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
export const updateCacheAfterAdd = <
  ObjKey extends string,
  V,
  Result extends CacheResultValues<ObjKey, V>,
  Variables
>(
  apolloCache: DataProxy,
  query: TypedDocumentNode<Result, Variables>,
  createdObject: V,
  options?: {
    queryVariables?: Variables;
    toUpdateListName?: ObjKey;
    unshift?: boolean;
  }
) => {
  const { queryVariables, toUpdateListName, unshift } = options || {};
  const current = apolloCache.readQuery({ query, variables: queryVariables });
  if (!current) return;
  const updatedData = {} as any;
  Object.keys(current).forEach((queryName) => {
    let queryData = current[queryName];
    if (isArrayResult(queryData))
      queryData = unshift ? [createdObject, ...queryData] : [...queryData, createdObject];
    else if (
      typeof queryData !== "string" &&
      toUpdateListName &&
      isArrayResult(queryData[toUpdateListName])
    )
      queryData = {
        ...queryData,
        [toUpdateListName]: unshift
          ? [createdObject, ...queryData[toUpdateListName]]
          : [...queryData[toUpdateListName], createdObject]
      };
    updatedData[queryName] = queryData;
  });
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
 */
export const updateCacheAfterRemove = <
  ObjKey extends string,
  V extends {
    _id: string;
  },
  Result extends CacheResultValues<ObjKey, V>,
  Variables
>(
  apolloCache: DataProxy,
  query: TypedDocumentNode<Result, Variables>, // query result cache which needs to be updated
  deleteId: string,
  options?: {
    queryVariables?: Variables;
    toUpdateListName?: ObjKey;
  }
) => {
  const { queryVariables, toUpdateListName } = options || {};
  const current = apolloCache.readQuery({ query, variables: queryVariables });
  if (!current) return;
  const updatedData = {} as any;
  Object.keys(current).forEach((queryName) => {
    let queryData = current[queryName];
    if (isArrayResult(queryData)) queryData = queryData.filter((a) => a._id !== deleteId);
    else if (
      typeof queryData !== "string" &&
      toUpdateListName &&
      isArrayResult(queryData[toUpdateListName])
    )
      queryData = {
        ...queryData,
        [toUpdateListName!]: queryData[toUpdateListName!].filter((a) => a._id !== deleteId)
      };
    updatedData[queryName] = queryData;
  });
  apolloCache.writeQuery({
    query,
    variables: queryVariables,
    data: updatedData
  });
};

const isArrayResult = <ObjKey extends string, V>(
  data: CacheResultValues<ObjKey, V>[string]
): data is V[] => {
  return Array.isArray(data);
};
