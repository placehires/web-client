import { GraphQLScalarType } from "graphql";
import { Kind } from "graphql/language";
import validator from "validator";

export const DateType = new GraphQLScalarType({
  name: "Date",
  description: "Date custom scalar type",
  serialize: value => value,
  parseValue: value => new Date(value),
  parseLiteral: ast => {
    if (ast.kind === Kind.INT) {
      return new Date(ast.value);
    }
  }
});

export const SanitizedStringInput = new GraphQLScalarType({
  name: "StringType",
  description: "A normal String type",
  serialize: value => value,
  parseValue: value => validator.escape(validator.trim(value)),
  parseLiteral: ast => {
    if (ast.kind === Kind.STRING) {
      return validator.escape(validator.trim(ast.value));
    }
  }
});

export const URLType = new GraphQLScalarType({
  name: "URL",
  description: "Valid URL",
  serialize: value => value,
  parseValue: value => {
    if (value && !validator.isURL(value)) throw new Error("URL format is invalid");
    return value;
  },
  parseLiteral: ast => {
    if (ast.kind === Kind.STRING) {
      if (ast.value && !validator.isURL(ast.value)) throw new Error("URL format is invalid");
      return ast.value;
    }
  }
});
