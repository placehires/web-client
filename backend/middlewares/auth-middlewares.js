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
