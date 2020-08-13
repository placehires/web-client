import { NextFunction, Request, Response } from "express";
import { User } from "user";
import { ForbiddenError } from "apollo-server-express";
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

// check if user has one of the given roles
export const checkHasOneOfRoles = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return res.boom.unauthorized();
    const { role } = req.user;
    if (!role || !roles.includes(role)) res.boom.forbidden();
    else next();
  };
};
