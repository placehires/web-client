// parses graphql error to object with statusCode and message (can be unidentified)
export const parseError = err => {
  const { graphQLErrors, networkError } = err;
  if (graphQLErrors && graphQLErrors.length) {
    const { message, statusCode } = graphQLErrors[0];
    return { message, statusCode };
  }
  if (networkError) {
    return { statusCode: networkError.statusCode };
  }
};
