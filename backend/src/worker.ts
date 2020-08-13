require("dotenv").config();
import throng from "throng";
import mongoose from "mongoose";
import Queue from "bull";
import { matchApplicants, notifyRecruiter } from "./services/application-service";
import { BACKGROUND_WORK, MATCH_APPLICANTS, NOTIFY_RECRUITER } from "./utils/triggers";

const { REDIS_URL, NUM_WORKERS, ATLAS_URI } = process.env;

const start = () => {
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
  // set up job queue for background jobs, includes match applicants, notify recruiter
  const jobQueue = new Queue(BACKGROUND_WORK, REDIS_URL);
  jobQueue.process(MATCH_APPLICANTS, async (job, done) => {
    await matchApplicants(job.data);
    done();
  });
  jobQueue.process(NOTIFY_RECRUITER, async (job, done) => {
    await notifyRecruiter(job.data);
    done();
  });
};

throng({
  start,
  workers: NUM_WORKERS || 1,
  lifetime: Infinity
});
