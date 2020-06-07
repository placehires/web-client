import { auth } from "./firebase-service";
import { sendEmail } from "./email-service";
import { emailVerification, passwordReset } from "../templates/email";
import { getFirstName } from "../utils/utils";
import { User } from "user";

const VERIFICATION_REDIRECT_URL = `${process.env.FRONT_END_ORIGIN}/app`;
const PASSWORD_REDIRECT_URL = `${process.env.FRONT_END_ORIGIN}/login`;

// verity token
export const verifyToken = async (token): Promise<User> => {
  const { uid, email, role, email_verified, name } = await auth.verifyIdToken(token);
  const firstName = getFirstName(name);
  return { uid, role, email, emailVerified: email_verified, firstName };
};

// set user role
export const setRole = (uid, role) => {
  return auth.setCustomUserClaims(uid, { role });
};

// create a user with a role
export const createUser = async (email, password, displayName, role) => {
  const user = await auth.createUser({ email, password, displayName });
  await setRole(user.uid, { role });
  return user;
};

// get user by uid
export const getUser = uid => {
  return auth.getUser(uid);
};

// get user by email
export const getUserByEmail = email => {
  return auth.getUserByEmail(email);
};

// update user's basic information
export const updateUser = (uid, updateOptions) => {
  return auth.updateUser(uid, updateOptions);
};

// delete a user
export const deleteUser = uid => {
  return auth.deleteUser(uid);
};

// send user a normal email notification
export const sendEmailNotification = async (uid, subject, text, html) => {
  const user = await auth.getUser(uid);
  return sendEmail(user.email, subject, text, html);
};

// send email verification to given user
export const sendEmailVerification = async (email, name) => {
  const verificationLink = await auth.generateEmailVerificationLink(email, { url: VERIFICATION_REDIRECT_URL });
  return sendEmail(email, "Email Verification", null, emailVerification(name, verificationLink));
};

// send a password reset email
export const sendPasswordResetEmail = async (email, name) => {
  const resetLink = await auth.generatePasswordResetLink(email, { url: PASSWORD_REDIRECT_URL });
  return sendEmail(email, "Password Reset", null, passwordReset(name, resetLink));
};

// sends an email without providing name
export const sendEmailWithoutName = async (uid, subject, template, link) => {
  const user = await auth.getUser(uid);
  return sendEmail(user.email, subject, null, template(user.displayName, link));
};
