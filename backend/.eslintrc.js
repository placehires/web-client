module.exports = {
    parser: "@typescript-eslint/parser",
    parserOptions: {
        project: "./tsconfig.json",
        ecmaVersion: 2020,
        sourceType: "module"
    },
    env: {
        node: true,
        es6: true
    },
    extends: [
        "airbnb-typescript/base",
        "plugin:@typescript-eslint/recommended",
        "prettier/@typescript-eslint",
        "plugin:prettier/recommended",
    ],
    plugins: ["@typescript-eslint"],
    globals: {
        "Atomics": "readonly",
        "SharedArrayBuffer": "readonly"
    },
    ignorePatterns: [],
    rules: {
        "consistent-return": [1, { "treatUndefinedAsUnspecified": true }],
        "prefer-destructuring": [1, {"object": true, "array": false}],
        "no-underscore-dangle": [1, { "allow": ["_id"] }],
        "import/prefer-default-export": "off",
    }
};