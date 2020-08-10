require("dotenv").config();
import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors, { CorsOptions } from "cors";
import boom from "express-boom";
import authRouter from "./routes/auth";
import schema from "./schema";
import { graphqlUploadExpress } from "graphql-upload";
import { verifyToken } from "./services/user-service";
import { createServer } from "http";
import { ApolloServer, ApolloError } from "apollo-server-express";
import { requireHTTPS } from "./middleware/auth-middleware";

const { PORT, ATLAS_URI, FRONT_END_ORIGIN, ADMIN_ORIGIN } = process.env;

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
      return { user: await verifyToken(authToken) };
    } catch (err) {
      return {};
    }
  },
  subscriptions: {
    onConnect: (connectionParams) => connectionParams
  },
  uploads: false,
  formatError: (err) => {
    if (!(err.originalError instanceof ApolloError)) {
      console.error(err);
      return new Error("Internal Server Error");
    }
    return err;
  }
});

// connect to MongoDB Atlas
mongoose
  .connect(ATLAS_URI, {
    useUnifiedTopology: true,
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false
  })
  .then(() => console.log("MongoDB connection established"))
  .catch((err) => console.error(err));

// create express app, use middleware
const app = express();

// setting cors configuration
const corsOptions: CorsOptions = {
  origin: [FRONT_END_ORIGIN, ADMIN_ORIGIN],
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
  console.log(`Matchii backend listening at http://localhost:${port}`);
});
