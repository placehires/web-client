const { GraphQLScalarType } = require("graphql");
const { Kind } = require("graphql/language");
const { trim, escape, isURL } = require("validator");

exports.DateType = new GraphQLScalarType({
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

exports.SanitizedStringInput = new GraphQLScalarType({
  name: "StringType",
  description: "A normal String type",
  serialize: value => value,
  parseValue: value => escape(trim(value)),
  parseLiteral: ast => {
    if (ast.kind === Kind.STRING) {
      return escape(trim(ast.value));
    }
  }
});

exports.URLType = new GraphQLScalarType({
  name: "URL",
  description: "Valid URL",
  serialize: value => value,
  parseValue: value => {
    if (value && !isURL(value)) throw new Error("URL format is invalid");
    return value;
  },
  parseLiteral: ast => {
    if (ast.kind === Kind.STRING) {
      if (ast.value && !isURL(ast.value)) throw new Error("URL format is invalid");
      return ast.value;
    }
  }
});
