const { auth } = require("../services/firebase-service");
const { getFirstName } = require("../utils/utils");

// force https, and force all traffic to go through custom domain as opposed to
// one hosted on heroku
exports.requireHTTPS = (req, res, next) => {
  if (process.env.NODE_ENV !== "production") return next();
  if (req.headers.host !== process.env.CUSTOM_DOMAIN_HOST ||
      (!req.secure && req.headers["x-forwarded-proto"] !== "https")) {
    return res.redirect(`https://${process.env.CUSTOM_DOMAIN_HOST}${req.url}`);
  }
  next();
};

// check if user is authenticated, attach user info to request
exports.isAuthenticated = async (req, res, next) => {
  const { authorization } = req.headers;
  let authToken;
  if (authorization) authToken = authorization.split("Bearer ")[1];
  try {
    const { uid, email, role, email_verified, name } = await auth.verifyIdToken(authToken);
    const firstName = getFirstName(name);
    req.user = { uid, role, email, email_verified, firstName };
    next();
  } catch (_) {
    res.boom.unauthorized();
  }
};
