require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const boom = require("express-boom");
const authRouter = require("./routes/auth");
const schema = require("./schema");
const { graphqlUploadExpress } = require("graphql-upload");
const { auth } = require("./services/firebase-service");
const { createServer } = require("http");
const { ApolloServer, AuthenticationError, ApolloError } = require("apollo-server-express");
const { requireHTTPS } = require("./middlewares/auth-middlewares");

const { PORT, ATLAS_URI, FRONT_END_ORIGIN } = process.env;

// create Apollo server
const apolloServer = new ApolloServer({
  schema,
  context: async ({ req, connection }) => {
    let authToken;
    if (connection) {
      authToken = connection.context.authToken;
    } else {
      const { authorization } = req.headers;
      if (authorization) authToken = authorization.split("Bearer ")[1];
    }
    try {
      const { uid, email, role, email_verified } = await auth.verifyIdToken(authToken);
      return { user: { uid, role, email, email_verified } };
    } catch (err) {
      throw new AuthenticationError("No valid token provided");
    }
  },
  subscriptions: {
    onConnect: ({ authToken }) => ({ authToken })
  },
  uploads: false,
  formatError: err => {
    if (!(err.originalError instanceof ApolloError)) {
      console.error(err);
      return new Error("Internal Server Error");
    }
    return err;
  }
});

// connect to MongoDB Atlas
mongoose.connect(ATLAS_URI, { useUnifiedTopology: true, useNewUrlParser: true, useCreateIndex: true, useFindAndModify: false })
  .then(() => console.log("MongoDB connection established"))
  .catch(err => console.error(err));

// create express app, use middlewares
const app = express();

// setting cors configuration
const corsOptions = {
  origin: FRONT_END_ORIGIN,
  credentials: true
};
app.use(cors(corsOptions));

app.use(requireHTTPS);
app.use(boom());
app.use(bodyParser.json());

// route with sign ups
app.use("/auth", authRouter);

// set up graphql, disable apollo uploads (using graphqlUploadExpress instead due to bugs)
// set maxFileSize inside google cloud storage instead due to bug
app.use(graphqlUploadExpress({ maxFiles: 10 }));
apolloServer.applyMiddleware({ app, cors: corsOptions });

// create listener server by wrapping express app
const httpServer = createServer(app);
apolloServer.installSubscriptionHandlers(httpServer);

const port = PORT || 5000;
httpServer.listen(port, () => {
  console.log(`Fishmarket backend listening at http://localhost:${port}`);
});
