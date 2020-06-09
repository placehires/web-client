import validator from "validator";
import { NextFunction, Request, Response } from "express";

// checks if body contains parameters in given list
export const bodyCheck = (checkList: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { body } = req;
    checkList.forEach((param) => {
      if (!(param in body)) return res.boom.badRequest(`Body is missing ${param} parameter`);
    });
    next();
  };
};

// checks if body contains parameters in both lists, sanitizing the second one
export const sanitizedCheck = (checkList: string[], sanitizedCheckList: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { body } = req;
    checkList.forEach((param) => {
      if (!(param in body)) return res.boom.badRequest(`Body is missing ${param} parameter`);
    });
    sanitizedCheckList.forEach((param) => {
      if (!(param in body)) return res.boom.badRequest(`Body is missing ${param} parameter`);
      req.body[param] = validator.escape(validator.trim(body[param]));
    });
    next();
  };
};
