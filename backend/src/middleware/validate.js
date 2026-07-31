import { HttpStatus } from "../shared/constants/httpStatus.js";
import AppError from "../shared/errors/AppError.js";

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new AppError(result.error.issues[0].message, HttpStatus.BAD_REQUEST),
      );
    }

    req.body = result.data;

    next();
  };
}

export default validate;
