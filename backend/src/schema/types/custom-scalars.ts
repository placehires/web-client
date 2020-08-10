import { GraphQLScalarType } from "graphql";
import { Kind } from "graphql/language";
import validator from "validator";

export const SanitizedStringInput = new GraphQLScalarType({
  name: "StringType",
  description: "A normal String type",
  serialize: (value) => value,
  parseValue: (value) => validator.escape(validator.trim(value)),
  parseLiteral: (ast) => {
    if (ast.kind === Kind.STRING) {
      return validator.escape(validator.trim(ast.value));
    }
  }
});
