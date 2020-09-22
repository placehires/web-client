# Matchii Admin Client

## Developing

We're using [Yarn](https://yarnpkg.com/) instead of Npm here due to some issues

### Prerequisites

- Environmental Variables: you'll need correct variables defined in `.env.development` file
- Server: navigate to backend folder

### Starting development

```bash
$ yarn
$ yarn start
```
To view GraphQL schema and docs, go to http://localhost:3999/graphq

## Developing Components

Isolate reusable components, and develop them using StoryBook. To run StoryBook, use the following command:

```bash
$ yarn run storybook
```

You can read the guide in the introduction.

## Styling
We use Prettier to style:

```bash
$ yarn run format
```