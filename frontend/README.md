# Matchii Frontend

## Developing

### Prerequisites

- Environmental Variables: you'll need correct variables defined in `.env.development` file
- Server: navigate to backend folder 

### Starting development
```bash
$ npm install
$ npm start
```

To view GraphQL schema and docs, comment out line `throw new AuthenticationError("No valid token provided");` in `app.ts` in the backend folder and go to http://localhost:3999/graphql. Please don't commit the uncommented line.   
 