import validator from "validator";

// checks if body contains parameters in given list
export const bodyCheck = checkList => {
  return (req, res, next) => {
    const { body } = req;
    for (const param of checkList) {
      if (!(param in body)) return res.boom.badRequest(`Body is missing ${param} parameter`);
    }
    next();
  };
};

// checks if body contains parameters in both lists, sanitizing the second one
export const sanitizedCheck = (checkList, sanitizedCheckList) => {
  return (req, res, next) => {
    const { body } = req;
    for (const param of checkList) {
      if (!(param in body)) return res.boom.badRequest(`Body is missing ${param} parameter`);
    }
    for (const param of sanitizedCheckList) {
      if (!(param in body)) return res.boom.badRequest(`Body is missing ${param} parameter`);
      req.body[param] = validator.escape(validator.trim((body[param])));
    }
    next();
  };
};
