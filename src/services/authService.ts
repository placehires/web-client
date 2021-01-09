import axios from "axios";

import { closeWebsocket } from "../apollo/client";
import { getProfileImageURL } from "../constants/general";
import firebase, { analytics, auth, storageRef } from "./firebaseService";

const EventName = firebase.analytics?.EventName;

const AUTH_URL = `${process.env.GATSBY_BACKEND_URL}auth/`;

// sign up an applicant
export const applicantSignUp = (
  email: string,
  password: string,
  firstName: string,
  lastName: string
) => {
  return signupWithLog(
    axios.post(`${AUTH_URL}applicants/signup`, {
      email: email.trim(),
      password,
      firstName,
      lastName
    })
  );
};

// sign up a recruiter
export const recruiterSignUp = (
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  companyName: string,
  companySize: string | number
) => {
  return signupWithLog(
    axios.post(`${AUTH_URL}recruiters/signup`, {
      email: email.trim(),
      password,
      firstName,
      lastName,
      companyName,
      companySize
    })
  );
};

const signupWithLog = <T>(signupRequest: Promise<T>) => {
  return signupRequest.then((res) => {
    analytics.logEvent(EventName.SIGN_UP, { method: "email/password" });
    return res;
  });
};

// login to app
export const login = (email: string, password: string) => {
  return auth.signInWithEmailAndPassword(email.trim(), password).then((userCred) => {
    analytics.logEvent(EventName.LOGIN, { method: "email/password" });
    return userCred;
  });
};

// logout, closing websocket connection and clearing cache
export const logout = () => {
  auth.signOut().then(() => {
    closeWebsocket();
  });
};

// get the token of current user as a promise
export const getUserToken = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe();
      if (user) resolve(user.getIdToken());
      else resolve(null);
    }, reject);
  });
};

// updates profile image (user must be signed in)
export const updateProfileImage = (profileImage: File): Promise<void> => {
  return new Promise((resolve, reject) => {
    const user = auth.currentUser;
    storageRef
      .child(getProfileImageURL(user.uid))
      .put(profileImage)
      .then((snapshot) => snapshot.ref.getDownloadURL())
      .then((url) => auth.currentUser.updateProfile({ photoURL: url }))
      .then(() => resolve(auth.updateCurrentUser(user)))
      .catch(reject);
  });
};

// send email verification
export const sendEmailVerification = async () => {
  const token = await getUserToken();
  return axios.post(
    `${AUTH_URL}sendEmailVerification`,
    {},
    {
      headers: {
        authorization: token ? `Bearer ${token}` : ""
      }
    }
  );
};

// send password reset email
export const sendPasswordResetLink = (email: string) => {
  return axios.post(`${AUTH_URL}sendResetPassword`, { email });
};

export const loginWithGoogle = () => {
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.addScope("email");
  return loginWithProvider(provider);
};

export const loginWithFacebook = () => {
  const provider = new firebase.auth.FacebookAuthProvider();
  provider.addScope("email");
  return loginWithProvider(provider);
};

const loginWithProvider = async (provider: firebase.auth.AuthProvider) => {
  const { user, additionalUserInfo } = await auth.signInWithPopup(provider);
  await createApplicantProfile(user);
  if (additionalUserInfo.isNewUser) {
    analytics.logEvent(EventName.SIGN_UP, { method: additionalUserInfo.providerId });
  } else {
    analytics.logEvent(EventName.LOGIN, { method: additionalUserInfo.providerId });
  }
};

// create applicant profile (used with third-party signup/login)
// only if it hasn't been created before
export const createApplicantProfile = async (user: firebase.User) => {
  const { claims } = await user.getIdTokenResult();
  if (claims.role) return;
  await axios.post(`${AUTH_URL}applicants/profile`, { uid: user.uid });
  await user.getIdToken(true);
};
