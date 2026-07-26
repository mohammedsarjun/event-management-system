import { INTERNAL_SERVER_ERROR_MESSAGE } from "../shared/constants/errorMessages.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";

const errorMiddleware = (err, req, res, next) => {


  const statusCode = err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;

  res.status(statusCode).json({
    success: false,
    message: err.message || INTERNAL_SERVER_ERROR_MESSAGE,
  });
};

export default errorMiddleware;