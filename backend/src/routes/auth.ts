import { AsyncRouter } from "express-async-router";
import * as userService from "../services/user-service";
import Applicant from "../models/applicant";
import Recruiter from "../models/recruiter";
import Company from "../models/company";
import { isAuthenticated, checkHasOneOfRoles } from "../middleware/auth-middleware";
import { bodyCheck } from "../middleware/validation-middleware";
import { FIREBASE_ERROR_DIC, APPLICANT_ROLE, RECRUITER_ROLE, ADMIN_ROLE } from "../utils/constants";
import { getFirstName, getLastName } from "../utils/utils";

const router = AsyncRouter();

// applicant sign up
router.post(
  "/applicants/signup",
  bodyCheck(["email", "password", "firstName", "lastName"]),
  async (req, res) => {
    const { email, password, firstName, lastName } = req.body;
    try {
      const newUser = await userService.createUser(
        email,
        password,
        `${firstName} ${lastName}`,
        APPLICANT_ROLE
      );
      await new Applicant({ _id: newUser.uid, firstName, lastName }).save();
      res.send(newUser);
      userService.sendEmailVerification(email, firstName);
    } catch (err) {
      if (err.code in FIREBASE_ERROR_DIC) res.status(FIREBASE_ERROR_DIC[err.code]).send(err);
      else {
        res.boom.internal();
        // rollback
        const createdUser = await userService.getUserByEmail(email);
        userService.deleteUser(createdUser.uid);
      }
    }
  }
);

// create profile for applicant (used with third party sign up)
router.post("/applicants/profile", bodyCheck(["uid"]), async (req, res) => {
  const { uid } = req.body;
  try {
    const { email, displayName, emailVerified } = await userService.getUser(uid);
    const firstName = getFirstName(displayName);
    const [, profile] = await Promise.all([
      userService.setRole(uid, APPLICANT_ROLE),
      new Applicant({
        _id: uid,
        firstName,
        lastName: getLastName(displayName)
      }).save()
    ]);
    if (!emailVerified) userService.sendEmailVerification(email, firstName);
    res.send(profile);
  } catch (err) {
    if (err.code in FIREBASE_ERROR_DIC) res.status(FIREBASE_ERROR_DIC[err.code]).send(err);
    else if (err.code === 11000) res.boom.conflict();
    else res.boom.internal();
  }
});

// recruiter sign up
router.post(
  "/recruiters/signup",
  bodyCheck(["email", "password", "companySize", "firstName", "lastName", "companyName"]),
  async (req, res) => {
    const { email, password, firstName, lastName, companyName, companySize } = req.body;
    try {
      const newUser = await userService.createUser(
        email,
        password,
        `${firstName} ${lastName}`,
        RECRUITER_ROLE
      );
      const newCompany = await new Company({
        name: companyName,
        companySize
      }).save();
      await new Recruiter({
        _id: newUser.uid,
        firstName,
        lastName,
        companyId: newCompany._id
      }).save();
      res.send(newUser);
      userService.sendEmailVerification(email, firstName);
    } catch (err) {
      if (err.code in FIREBASE_ERROR_DIC) res.status(FIREBASE_ERROR_DIC[err.code]).send(err);
      else {
        if (err.name === "ValidationError") res.boom.badRequest(err.message);
        else res.boom.internal();
        // rollback
        const createdUser = await userService.getUserByEmail(email);
        userService.deleteUser(createdUser.uid);
      }
    }
  }
);

// password reset
router.post("/sendResetPassword", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await userService.getUserByEmail(email);
    await userService.sendPasswordResetEmail(email, getFirstName(user.displayName));
    res.end();
  } catch (err) {
    if (err.code in FIREBASE_ERROR_DIC) res.status(FIREBASE_ERROR_DIC[err.code]).send(err);
    else res.boom.internal();
  }
});

router.use(isAuthenticated);

// email verification
router.post("/sendEmailVerification", (req, res) => {
  const { email, firstName } = req.user;
  userService.sendEmailVerification(email, firstName).then(res.end);
});

// admin signup
router.post(
  "/admins/signup",
  bodyCheck(["email", "password", "displayName"]),
  checkHasOneOfRoles([ADMIN_ROLE]),
  async (req, res) => {
    const { email, password, displayName } = req.body;
    try {
      const newUser = await userService.createUser(email, password, displayName, ADMIN_ROLE);
      res.send(newUser);
      userService.sendEmailVerification(email, displayName);
    } catch (err) {
      if (err.code in FIREBASE_ERROR_DIC) res.status(FIREBASE_ERROR_DIC[err.code]).send(err);
      else if (err.name === "ValidationError") res.boom.badRequest(err.message);
      else res.boom.internal();
    }
  }
);

export default router;
