import axios from "axios";
import firebase, { auth, storageRef } from "./firebaseService";
import { getProfileImageURL } from "../utils/constants";
import { closeWebsocket } from "../apollo/client";

const AUTH_URL = process.env.GATSBY_BACKEND_URL + "auth/";

// sign up an applicant
export const applicantSignUp = (email, password, firstName, lastName) => {
  return axios.post(`${AUTH_URL}applicants/signup`, {
    email,
    password,
    firstName,
    lastName
  });
};

// sign up a recruiter
export const recruiterSignUp = (email, password, firstName, lastName, companyName, companySize) => {
  return axios.post(`${AUTH_URL}recruiters/signup`, {
    email,
    password,
    firstName,
    lastName,
    companyName,
    companySize
  });
};

// login to app
export const login = (email, password) => {
  return auth.signInWithEmailAndPassword(email, password);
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
    const unsubscribe = auth.onAuthStateChanged(user => {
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
      .then(snapshot => snapshot.ref.getDownloadURL())
      .then(url => auth.currentUser.updateProfile({ photoURL: url }))
      .then(() => resolve(auth.updateCurrentUser(user)))
      .catch(reject);
  });
};

// send email verification
export const sendEmailVerification = async () => {
  const token = await getUserToken();
  return axios.post(
    `${AUTH_URL}/sendEmailVerification`,
    {},
    {
      headers: {
        authorization: token ? `Bearer ${token}` : ""
      }
    }
  );
};

// send password reset email
export const sendPasswordResetLink = email => {
  return axios.post(`${AUTH_URL}/sendResetPassword`, { email });
};

// create applicant profile (used with third-party signup/login)
// only if it hasn't been created before
export const createApplicantProfile = async (user: firebase.User) => {
  const { claims } = await user.getIdTokenResult();
  if (claims.role) return;
  await axios.post(`${AUTH_URL}/applicants/profile`, { uid: user.uid });
  await user.getIdToken(true);
};

export const loginWithFacebook = () => {
  var provider = new firebase.auth.FacebookAuthProvider();
  provider.addScope('email');
  auth.signInWithRedirect().then(function(result) {
    // This gives you a Facebook Access Token. You can use it to access the Facebook API.
    var token = result.credential.accessToken;
    // The signed-in user info.
    var user = result.user;
    // ...
  }).catch(function(error) {
    // Handle Errors here.
    var errorCode = error.code;
    var errorMessage = error.message;
    // The email of the user's account used.
    var email = error.email;
    // The firebase.auth.AuthCredential type that was used.
    var credential = error.credential;
    // ...
  });

}
