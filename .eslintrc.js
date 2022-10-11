module.exports = {
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: "./tsconfig.json",
    ecmaVersion: 2020,
    sourceType: "module",
    ecmaFeatures: {
      jsx: true
    }
  },
  env: {
    browser: true,
    node: true,
    es6: true
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ],
  plugins: ["@typescript-eslint", "react", "tss-unused-classes"],
  settings: {
    react: {
      version: "detect"
    }
  },
  ignorePatterns: [],
  rules: {
    "react/prop-types": "off",
    "react/no-unescaped-entities": "off",
    "consistent-return": "off",
    "prefer-destructuring": [
      "warn",
      {
        VariableDeclarator: {
          array: false,
          object: true
        },
        AssignmentExpression: {
          array: false,
          object: false
        }
      }
    ],
    "no-underscore-dangle": [1, { allow: ["_id"] }],
    "import/prefer-default-export": "off",
    "@typescript-eslint/no-use-before-define": "off",
    "react/display-name": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-explicit-any": "off",
    "tss-unused-classes/unused-classes": "warn"
  }
};
