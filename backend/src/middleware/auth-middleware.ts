import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../services/user-service";

// force https, and force all traffic to go through custom domain as opposed to
// one hosted on heroku
export const requireHTTPS = (req: Request, res: Response, next: NextFunction) => {
  if (process.env.NODE_ENV !== "production") return next();
  if (
    req.headers.host !== process.env.CUSTOM_DOMAIN_HOST ||
    (!req.secure && req.headers["x-forwarded-proto"] !== "https")
  ) {
    return res.redirect(`https://${process.env.CUSTOM_DOMAIN_HOST}${req.url}`);
  }
  next();
};

// check if user is authenticated, attach user info to request
export const isAuthenticated = async (req: Request, res: Response, next: NextFunction) => {
  const { authorization } = req.headers;
  let authToken;
  if (authorization) authToken = authorization.split("Bearer ")[1];
  try {
    req.user = await verifyToken(authToken);
    next();
  } catch (_) {
    res.boom.unauthorized();
  }
};
