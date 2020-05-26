const { auth } = require("./firebase-service");
const { sendEmail } = require("./email-service");
const emailTemplate = require("../templates/email");
const { getFirstName } = require("../utils/utils");

const VERIFICATION_REDIRECT_URL = `${process.env.FRONT_END_ORIGIN}/app`;
const PASSWORD_REDIRECT_URL = `${process.env.FRONT_END_ORIGIN}/login`;

// verity token
exports.verifyToken = async token => {
  const { uid, email, role, email_verified, name } = await auth.verifyIdToken(token);
  const firstName = getFirstName(name);
  return { uid, role, email, email_verified, firstName };
};

// set user role
exports.setRole = (uid, role) => {
  return auth.setCustomUserClaims(uid, { role });
};

// create a user with a role
exports.createUser = async (email, password, displayName, role) => {
  const user = await auth.createUser({ email, password, displayName });
  await exports.setRole(user.uid, { role });
  return user;
};

// get user by uid
exports.getUser = uid => {
  return auth.getUser(uid);
};

// get user by email
exports.getUserByEmail = email => {
  return auth.getUserByEmail(email);
};

// update user's basic information
exports.updateUser = (uid, updateOptions) => {
  return auth.updateUser(uid, updateOptions);
};

// delete a user
exports.deleteUser = uid => {
  return auth.deleteUser(uid);
};

// send user a normal email notification
exports.sendEmailNotification = async (uid, subject, text, html) => {
  const user = await auth.getUser(uid);
  return sendEmail(user.email, subject, text, html);
};

// send email verification to given user
exports.sendEmailVerification = async (email, name) => {
  const verificationLink = await auth.generateEmailVerificationLink(email, { url: VERIFICATION_REDIRECT_URL });
  return sendEmail(email, "Email Verification", null, emailTemplate.emailVerification(name, verificationLink));
};

// send a password reset email
exports.sendPasswordResetEmail = async (email, name) => {
  const resetLink = await auth.generatePasswordResetLink(email, { url: PASSWORD_REDIRECT_URL });
  return sendEmail(email, "Password Reset", null, emailTemplate.passwordReset(name, resetLink));
};

// sends an email without providing name
exports.sendEmailWithoutName = async (uid, subject, template, link) => {
  const user = await auth.getUser(uid);
  return sendEmail(user.email, subject, null, template(user.displayName, link));
};
