const AsyncRouter = require("express-async-router").AsyncRouter;
const userService = require("../services/user-service");
const Applicant = require("../models/applicant");
const Recruiter = require("../models/recruiter");
const Company = require("../models/company");
const { isAuthenticated } = require("../middlewares/auth-middlewares");
const { sanitizedCheck } = require("../middlewares/validation-middlewares");
const { FIREBASE_ERROR_DIC, APPLICANT_ROLE, RECRUITER_ROLE } = require("../utils/constants");
const { getFirstName } = require("../utils/utils");

const router = AsyncRouter();

// applicant sign up
router.post("/applicants/signup",
  sanitizedCheck(["email", "password"], ["firstName", "lastName"]),
  async (req, res) => {
    const { email, password, firstName, lastName } = req.body;
    try {
      const newUser = await userService.createUser(email, password, `${firstName} ${lastName}`, APPLICANT_ROLE);
      await Applicant.create({ _id: newUser.uid, firstName, lastName });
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

// recruiter sign up
router.post("/recruiters/signup",
  sanitizedCheck(["email", "password", "companySize"], ["firstName", "lastName", "companyName"]),
  async (req, res) => {
    const { email, password, firstName, lastName, companyName, companySize } = req.body;
    try {
      const newUser = await userService.createUser(email, password, `${firstName} ${lastName}`, RECRUITER_ROLE);
      const newCompany = await Company.create({ name: companyName, companySize });
      await Recruiter.create({ _id: newUser.uid, firstName, lastName, companyId: newCompany._id });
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

router.post("/sendEmailVerification", (req, res) => {
  const { email, firstName } = req.user;
  userService.sendEmailVerification(email, firstName).then(() => res.end());
});

module.exports = router;
