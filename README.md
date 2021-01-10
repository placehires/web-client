# Matchii Web Client

#### Build status

###### Production

[![Netlify Status](https://api.netlify.com/api/v1/badges/d951aaed-b6dc-42ad-81cb-20408845ecd2/deploy-status)](https://app.netlify.com/sites/matchii/deploys)

###### Staging

[![Netlify Status](https://api.netlify.com/api/v1/badges/f1a338c1-feff-4422-9de0-0635597383b9/deploy-status)](https://app.netlify.com/sites/matchii-staging/deploys)

## Developing

### Prerequisites

- Environmental Variables: you'll need correct variables defined in `.env.development` file
- Server: navigate to backend repository

### Starting development

```bash
$ npm install
$ npm start
```

To view GraphQL schema and docs, go to http://localhost:3999/graphq

## Developing Components

Isolate reusable components, and develop them using StoryBook. To run StoryBook, use the following command:

```bash
$ npm run storybook
```

You can read the guide in the introduction.

## CMS

We're using Netlify CMS as our CMS: https://www.netlifycms.org/docs/intro/. Directories for CMS are:

- `static/admin`
- `src/cms`
- `src/templates`
- `src/markdown-pages`
